#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

use serde::{Deserialize, Serialize};
use std::{fs, path::PathBuf};
use tauri::{AppHandle, Manager};

const PRODUCT_CATALOG: &str = include_str!("../../catalog/products.json");

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
struct ProductEntry {
    product_id: String,
    display_name: String,
    description: String,
    category: String,
    status: String,
    latest_version: Option<String>,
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

fn read_or_initialize_registry(path: &PathBuf) -> Result<InstalledRegistry, String> {
    if !path.exists() {
        if let Some(parent) = path.parent() {
            fs::create_dir_all(parent).map_err(|error| error.to_string())?;
        }
        let initial = InstalledRegistry {
            schema_version: 1,
            installed_products: Vec::new(),
        };
        let serialized = serde_json::to_vec_pretty(&initial).map_err(|error| error.to_string())?;
        fs::write(path, serialized).map_err(|error| error.to_string())?;
        return Ok(initial);
    }

    let contents = fs::read_to_string(path).map_err(|error| error.to_string())?;
    serde_json::from_str(&contents).map_err(|error| format!("Local product registry is invalid: {error}"))
}

#[tauri::command]
fn get_app_center_data(app: AppHandle) -> Result<AppCenterData, String> {
    #[derive(Deserialize)]
    struct CatalogFile {
        catalog_version: u32,
        products: Vec<ProductEntry>,
    }

    let catalog: CatalogFile = serde_json::from_str(PRODUCT_CATALOG)
        .map_err(|error| format!("Bundled product catalog is invalid: {error}"))?;
    let registry = read_or_initialize_registry(&registry_path(&app)?)?;

    Ok(AppCenterData {
        catalog_version: catalog.catalog_version,
        products: catalog.products,
        installed_product_ids: registry.installed_products.into_iter().map(|item| item.product_id).collect(),
    })
}

fn main() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![get_app_center_data])
        .run(tauri::generate_context!())
        .expect("error while running NEXORA ONE");
}
