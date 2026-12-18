#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

use base64::{engine::general_purpose::STANDARD as BASE64, Engine as _};
use ed25519_dalek::{Signature, Verifier, VerifyingKey};
use serde::{Deserialize, Serialize};
use sha2::{Digest, Sha256};
use std::collections::HashMap;
use std::{fs, io::{Cursor, Read, Write}, path::{Path, PathBuf}};
use tauri::{AppHandle, Manager};
use tempfile::NamedTempFile;

const PRODUCT_CATALOG: &str = include_str!("../../catalog/products.json");
const MAX_PACKAGE_BYTES: u64 = 1_073_741_824;
const MAX_EXPANDED_BYTES: u64 = 2_147_483_648;
const MAX_ARCHIVE_FILES: usize = 20_000;

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
struct PackageRelease {
    version: String,
    platform: String,
    architecture: String,
    download_url: String,
    sha256: String,
    size_bytes: u64,
    min_core_version: String,
    archive_format: String,
    #[serde(default)]
    signature: Option<String>,
    #[serde(default)]
    signing_key_id: Option<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
struct ProductEntry {
    #[serde(alias = "product_id")]
    product_id: String,
    #[serde(alias = "display_name")]
    display_name: String,
    description: String,
    category: String,
    status: String,
    #[serde(alias = "latest_version")]
    latest_version: Option<String>,
    #[serde(default)]
    package: Option<PackageRelease>,
}

#[derive(Debug, Serialize)]
#[serde(rename_all = "camelCase")]
struct AppCenterData {
    catalog_version: u32,
    products: Vec<ProductEntry>,
    installed_product_ids: Vec<String>,
}

#[derive(Debug, Default, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
struct InstalledRegistry {
    schema_version: u32,
    installed_products: Vec<InstalledProduct>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
struct InstalledProduct {
    product_id: String,
    version: String,
    install_path: String,
}

fn registry_path(app: &AppHandle) -> Result<PathBuf, String> {
    let mut path = app.path().app_data_dir().map_err(|error| error.to_string())?;
    path.push("installed-products.json");
    Ok(path)
}

fn product_root(app: &AppHandle) -> Result<PathBuf, String> {
    let mut path = app.path().app_data_dir().map_err(|error| error.to_string())?;
    path.push("products");
    Ok(path)
}

fn read_registry(path: &Path) -> Result<InstalledRegistry, String> {
    if !path.exists() {
        if let Some(parent) = path.parent() {
            fs::create_dir_all(parent).map_err(|error| error.to_string())?;
        }
        let initial = InstalledRegistry { schema_version: 1, installed_products: Vec::new() };
        write_registry(path, &initial)?;
        return Ok(initial);
    }
    let contents = fs::read_to_string(path).map_err(|error| error.to_string())?;
    let registry: InstalledRegistry = serde_json::from_str(&contents)
        .map_err(|error| format!("Local product registry is invalid: {error}"))?;
    if registry.schema_version != 1 {
        return Err("Unsupported local registry version".into());
    }
    Ok(registry)
}

fn parent_dir(path: &Path) -> &Path { path.parent().unwrap_or_else(|| Path::new(".")) }

fn write_registry(path: &Path, registry: &InstalledRegistry) -> Result<(), String> {
    if let Some(parent) = path.parent() {
        fs::create_dir_all(parent).map_err(|error| error.to_string())?;
    }
    let bytes = serde_json::to_vec_pretty(registry).map_err(|error| error.to_string())?;
    let mut temp = NamedTempFile::new_in(parent_dir(path)).map_err(|error| error.to_string())?;
    temp.write_all(&bytes).map_err(|error| error.to_string())?;
    temp.persist(path).map_err(|error| error.to_string())?;
    Ok(())
}

fn valid_id(value: &str) -> bool {
    !value.is_empty() && value.len() <= 64 &&
        value.chars().all(|c| c.is_ascii_lowercase() || c.is_ascii_digit() || c == '-')
}

fn valid_version(value: &str) -> bool {
    !value.is_empty() && value.len() <= 64 &&
        value.chars().all(|c| c.is_ascii_alphanumeric() || c == '.' || c == '-' || c == '+')
}

fn catalog() -> Result<(u32, Vec<ProductEntry>), String> {
    #[derive(Deserialize)]
    struct CatalogFile { catalog_version: u32, products: Vec<ProductEntry> }
    let parsed: CatalogFile = serde_json::from_str(PRODUCT_CATALOG)
        .map_err(|error| format!("Bundled product catalog is invalid: {error}"))?;
    Ok((parsed.catalog_version, parsed.products))
}

#[tauri::command]
fn get_app_center_data(app: AppHandle) -> Result<AppCenterData, String> {
    let (catalog_version, products) = catalog()?;
    let registry = read_registry(&registry_path(&app)?)?;
    Ok(AppCenterData {
        catalog_version,
        products,
        installed_product_ids: registry.installed_products.into_iter().map(|item| item.product_id).collect(),
    })
}

fn current_platform() -> &'static str {
    if cfg!(target_os = "windows") { "windows" }
    else if cfg!(target_os = "macos") { "macos" }
    else { "linux" }
}

fn current_architecture() -> &'static str {
    if cfg!(target_arch = "x86_64") { "x86_64" }
    else if cfg!(target_arch = "aarch64") { "aarch64" }
    else { "unsupported" }
}

fn is_trusted_download_url(url: &reqwest::Url) -> bool {
    let trusted = ["github.com", "objects.githubusercontent.com", "release-assets.githubusercontent.com"];
    url.scheme() == "https"
        && url.port_or_known_default() == Some(443)
        && url.username().is_empty()
        && url.password().is_none()
        && trusted.iter().any(|allowed| url.host_str() == Some(*allowed))
}

fn verify_release(release: &PackageRelease) -> Result<reqwest::Url, String> {
    if release.archive_format != "zip" { return Err("Only ZIP packages are currently supported".into()); }
    if !valid_version(&release.version) { return Err("Invalid package version".into()); }
    if release.size_bytes == 0 || release.size_bytes > MAX_PACKAGE_BYTES {
        return Err("Package size is outside the permitted limit".into());
    }
    if release.sha256.len() != 64 || !release.sha256.chars().all(|c| c.is_ascii_hexdigit()) {
        return Err("Invalid SHA-256 value in catalog".into());
    }
    let url = reqwest::Url::parse(&release.download_url).map_err(|_| "Invalid package URL")?;
    if !is_trusted_download_url(&url) {
        return Err("Package URL is not on an approved HTTPS host and port".into());
    }
    Ok(url)
}


fn append_manifest_field(message: &mut Vec<u8>, value: &str) {
    let bytes = value.as_bytes();
    message.extend_from_slice(&(bytes.len() as u64).to_be_bytes());
    message.extend_from_slice(bytes);
}

fn package_manifest_message(product_id: &str, release: &PackageRelease) -> Vec<u8> {
    let mut message = Vec::new();
    let size_bytes = release.size_bytes.to_string();
    let fields = [
        "NEXORA-PACKAGE-MANIFEST-V1",
        product_id,
        release.version.as_str(),
        release.platform.as_str(),
        release.architecture.as_str(),
        release.download_url.as_str(),
        release.sha256.as_str(),
        size_bytes.as_str(),
        release.min_core_version.as_str(),
        release.archive_format.as_str(),
    ];
    for field in fields {
        append_manifest_field(&mut message, field);
    }
    message
}

// Production trust is intentionally empty until a public key has been provisioned
// through a reviewed key-lifecycle change. Never add a test key here.
fn trusted_signing_keys() -> HashMap<String, VerifyingKey> {
    HashMap::new()
}

fn verify_package_signature(
    product_id: &str,
    release: &PackageRelease,
    trusted_keys: &HashMap<String, VerifyingKey>,
) -> Result<(), String> {
    let key_id = release.signing_key_id.as_deref()
        .filter(|value| !value.trim().is_empty())
        .ok_or("Package publisher key ID is missing")?;
    let encoded = release.signature.as_deref()
        .filter(|value| !value.trim().is_empty())
        .ok_or("Package publisher signature is missing")?;
    let key = trusted_keys.get(key_id)
        .ok_or("Package publisher key is unknown or revoked")?;
    let signature_bytes = BASE64.decode(encoded)
        .map_err(|_| "Package publisher signature encoding is malformed")?;
    let signature = Signature::from_slice(&signature_bytes)
        .map_err(|_| "Package publisher signature has an invalid length")?;
    key.verify(&package_manifest_message(product_id, release), &signature)
        .map_err(|_| "Package publisher signature verification failed".into())
}

fn extract_zip_safely(bytes: &[u8], destination: &Path) -> Result<(), String> {
    let mut archive = zip::ZipArchive::new(Cursor::new(bytes))
        .map_err(|error| format!("Invalid ZIP package: {error}"))?;
    if archive.len() > MAX_ARCHIVE_FILES { return Err("Package contains too many files".into()); }
    let root = destination.canonicalize().map_err(|error| error.to_string())?;
    let mut expanded = 0u64;

    for index in 0..archive.len() {
        let mut file = archive.by_index(index).map_err(|error| error.to_string())?;
        let relative = file.enclosed_name().ok_or("Archive contains an unsafe path")?.to_path_buf();
        if file.unix_mode().map(|mode| mode & 0o170000 == 0o120000).unwrap_or(false) {
            return Err("Symbolic links are not allowed in packages".into());
        }
        expanded = expanded.saturating_add(file.size());
        if expanded > MAX_EXPANDED_BYTES { return Err("Expanded package exceeds the size limit".into()); }
        let output = destination.join(relative);
        if !output.starts_with(&root) { return Err("Archive path escaped the installation directory".into()); }
        if file.is_dir() {
            fs::create_dir_all(&output).map_err(|error| error.to_string())?;
        } else {
            if let Some(parent) = output.parent() { fs::create_dir_all(parent).map_err(|error| error.to_string())?; }
            let mut target = fs::File::create(&output).map_err(|error| error.to_string())?;
            // Read metadata before taking the mutable borrow of the ZIP entry.
            let declared_size = file.size();
            let mut limited = (&mut file).take(declared_size.saturating_add(1));
            std::io::copy(&mut limited, &mut target).map_err(|error| error.to_string())?;
        }
    }
    Ok(())
}

#[tauri::command]
async fn install_product(app: AppHandle, product_id: String) -> Result<String, String> {
    if !valid_id(&product_id) { return Err("Invalid product identifier".into()); }
    let (_, products) = catalog()?;
    let product = products.iter().find(|item| item.product_id == product_id)
        .ok_or("Product is not present in the trusted catalog")?;
    let release = product.package.as_ref().ok_or("No installable release has been published for this product yet")?;
    if release.platform != current_platform() || release.architecture != current_architecture() {
        return Err("This package is not compatible with the current operating system or architecture".into());
    }
    let url = verify_release(release)?;
    verify_package_signature(&product_id, release, &trusted_signing_keys())?;
    // Publisher authentication is checked before any network request.
    // Validate every redirect before following it; checking only the final URL is too late.
    let client = reqwest::Client::builder()
        .redirect(reqwest::redirect::Policy::custom(|attempt| {
            if attempt.previous().len() >= 5 || !is_trusted_download_url(attempt.url()) {
                attempt.stop()
            } else {
                attempt.follow()
            }
        }))
        .build()
        .map_err(|error| format!("Could not configure secure package downloader: {error}"))?;
    let response = client.get(url).send().await.map_err(|error| error.to_string())?;
    if !response.status().is_success() { return Err(format!("Package download failed: HTTP {}", response.status())); }
    if !is_trusted_download_url(response.url()) {
        return Err("Package redirect ended outside the approved HTTPS download hosts".into());
    }
    if response.content_length().map(|size| size > MAX_PACKAGE_BYTES).unwrap_or(false) {
        return Err("Downloaded package exceeds the size limit".into());
    }
    let bytes = response.bytes().await.map_err(|error| error.to_string())?;
    if bytes.len() as u64 != release.size_bytes { return Err("Downloaded package size does not match the catalog".into()); }
    let digest = format!("{:x}", Sha256::digest(&bytes));
    if !digest.eq_ignore_ascii_case(&release.sha256) { return Err("Package SHA-256 verification failed".into()); }

    let root = product_root(&app)?;
    fs::create_dir_all(&root).map_err(|error| error.to_string())?;
    let staging = root.join(format!(".staging-{}-{}", product_id, release.version));
    let destination = root.join(&product_id).join(&release.version);
    if staging.exists() { fs::remove_dir_all(&staging).map_err(|error| error.to_string())?; }
    if destination.exists() { return Err("This product version is already installed".into()); }
    fs::create_dir_all(&staging).map_err(|error| error.to_string())?;
    if let Err(error) = extract_zip_safely(&bytes, &staging) {
        let _ = fs::remove_dir_all(&staging);
        return Err(error);
    }
    if let Some(parent) = destination.parent() { fs::create_dir_all(parent).map_err(|error| error.to_string())?; }
    fs::rename(&staging, &destination).map_err(|error| error.to_string())?;

    let registry_file = registry_path(&app)?;
    let mut registry = read_registry(&registry_file)?;
    registry.installed_products.retain(|item| item.product_id != product_id);
    registry.installed_products.push(InstalledProduct {
        product_id: product_id.clone(),
        version: release.version.clone(),
        install_path: destination.to_string_lossy().to_string(),
    });
    if let Err(error) = write_registry(&registry_file, &registry) {
        let _ = fs::remove_dir_all(&destination);
        return Err(error);
    }
    Ok(format!("{} {} installed", product.display_name, release.version))
}

#[tauri::command]
fn uninstall_product(app: AppHandle, product_id: String) -> Result<String, String> {
    if !valid_id(&product_id) { return Err("Invalid product identifier".into()); }
    let registry_file = registry_path(&app)?;
    let mut registry = read_registry(&registry_file)?;
    let installed = registry.installed_products.iter().find(|item| item.product_id == product_id)
        .ok_or("Product is not registered as installed")?.clone();
    let root = product_root(&app)?.canonicalize().map_err(|error| error.to_string())?;
    let candidate = PathBuf::from(&installed.install_path).canonicalize().map_err(|error| error.to_string())?;
    if !candidate.starts_with(&root) || candidate == root {
        return Err("Registered installation path is outside the managed product directory".into());
    }
    fs::remove_dir_all(&candidate).map_err(|error| error.to_string())?;
    registry.installed_products.retain(|item| item.product_id != product_id);
    write_registry(&registry_file, &registry)?;
    Ok(format!("{} uninstalled", product_id))
}

fn main() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![get_app_center_data, install_product, uninstall_product])
        .run(tauri::generate_context!())
        .expect("error while running NEXORA ONE");
}


#[cfg(test)]
mod tests {
    use super::*;

    fn release() -> PackageRelease {
        PackageRelease {
            version: "1.0.0".into(),
            platform: "windows".into(),
            architecture: "x86_64".into(),
            download_url: "https://github.com/example/release.zip".into(),
            sha256: "a".repeat(64),
            size_bytes: 1024,
            min_core_version: "0.1.0".into(),
            archive_format: "zip".into(),
            signature: None,
            signing_key_id: None,
        }
    }


    #[test]
    fn publisher_signature_accepts_only_trusted_untampered_manifests() {
        use ed25519_dalek::{Signer, SigningKey};
        let signing_key = SigningKey::from_bytes(&[7u8; 32]);
        let verifying_key = signing_key.verifying_key();
        let mut trusted = HashMap::new();
        trusted.insert("test-key-1".to_string(), verifying_key);

        let mut signed = release();
        signed.signing_key_id = Some("test-key-1".into());
        let message = package_manifest_message("notiva", &signed);
        signed.signature = Some(BASE64.encode(signing_key.sign(&message).to_bytes()));
        assert!(verify_package_signature("notiva", &signed, &trusted).is_ok());

        let mut tampered = signed.clone();
        tampered.download_url.push_str("?changed=1");
        assert!(verify_package_signature("notiva", &tampered, &trusted).is_err());

        let mut unknown = signed.clone();
        unknown.signing_key_id = Some("unknown-key".into());
        assert!(verify_package_signature("notiva", &unknown, &trusted).is_err());

        let mut missing = signed.clone();
        missing.signature = None;
        assert!(verify_package_signature("notiva", &missing, &trusted).is_err());

        let mut malformed = signed;
        malformed.signature = Some("not-base64!".into());
        assert!(verify_package_signature("notiva", &malformed, &trusted).is_err());
    }

    #[test]
    fn product_ids_reject_paths_and_invalid_characters() {
        assert!(valid_id("nexora-notiva"));
        assert!(valid_id("product-2"));
        assert!(!valid_id(""));
        assert!(!valid_id("../notiva"));
        assert!(!valid_id("NEXORA"));
        assert!(!valid_id("two words"));
    }

    #[test]
    fn package_versions_accept_only_bounded_version_characters() {
        assert!(valid_version("1.2.3"));
        assert!(valid_version("1.2.3-beta.1"));
        assert!(!valid_version(""));
        assert!(!valid_version("1.0.0\\n"));
        assert!(!valid_version(&"1".repeat(65)));
    }

    #[test]
    fn download_allowlist_rejects_lookalikes_and_unsafe_urls() {
        assert!(is_trusted_download_url(&reqwest::Url::parse("https://github.com/owner/repo/releases/download/v1/app.zip").unwrap()));
        assert!(is_trusted_download_url(&reqwest::Url::parse("https://objects.githubusercontent.com/assets/app.zip").unwrap()));
        assert!(!is_trusted_download_url(&reqwest::Url::parse("https://github.com.attacker.example/app.zip").unwrap()));
        assert!(!is_trusted_download_url(&reqwest::Url::parse("http://github.com/app.zip").unwrap()));
        assert!(!is_trusted_download_url(&reqwest::Url::parse("https://github.com:8443/app.zip").unwrap()));
        assert!(!is_trusted_download_url(&reqwest::Url::parse("https://user:pass@github.com/app.zip").unwrap()));
    }

    #[test]
    fn release_manifest_validation_checks_format_digest_size_and_host() {
        let valid = release();
        assert!(verify_release(&valid).is_ok());

        let mut invalid = release();
        invalid.archive_format = "tar".into();
        assert!(verify_release(&invalid).is_err());

        let mut invalid = release();
        invalid.sha256 = "not-a-digest".into();
        assert!(verify_release(&invalid).is_err());

        let mut invalid = release();
        invalid.size_bytes = MAX_PACKAGE_BYTES + 1;
        assert!(verify_release(&invalid).is_err());

        let mut invalid = release();
        invalid.download_url = "https://github.com.attacker.example/package.zip".into();
        assert!(verify_release(&invalid).is_err());
    }

    #[test]
    fn bundled_catalog_has_unique_ids_and_complete_display_metadata() {
        let (_, products) = catalog().expect("bundled catalog must parse");
        assert!(products.len() >= 55, "the approved product catalog must include at least 55 entries");
        let mut ids = std::collections::HashSet::new();
        for product in products {
            assert!(valid_id(&product.product_id), "invalid product id: {}", product.product_id);
            assert!(ids.insert(product.product_id.clone()), "duplicate product id: {}", product.product_id);
            assert!(!product.display_name.trim().is_empty(), "missing display name");
            assert!(!product.description.trim().is_empty(), "missing description for {}", product.product_id);
            assert!(!product.category.trim().is_empty(), "missing category for {}", product.product_id);
            if let Some(package) = product.package.as_ref() {
                verify_release(package).expect("published packages must pass manifest validation");
            }
        }
    }
}
