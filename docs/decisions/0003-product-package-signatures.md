# ADR 0003 — Product package publisher signatures

- Status: Accepted for implementation planning
- Date: 2026-12-18
- Scope: NEXORA ONE product-package installation and future package distribution

## Context

The current installer validates package URLs, declared size, and SHA-256 against the bundled catalog. This detects accidental corruption and constrains download sources, but it does not authenticate the publisher: anyone able to change a catalog entry and its digest could substitute a different package. A public repository must never contain a release-signing private key.

## Decision

1. Require a detached Ed25519 publisher signature for every installable package before enabling public package distribution.
2. Pin one or more trusted Ed25519 public keys in the application. Each key has a stable key ID and an explicit validity/revocation policy.
3. Keep private signing keys outside the repository and outside build artifacts. The release workflow may access a protected signing secret only from a protected release environment, with restricted workflow permissions and reviewed release tags. Prefer a managed signing service/HSM when available.
4. Sign a versioned, deterministic package-metadata message, not an ambiguously serialized JSON object. The message must use domain separation (for example, NEXORA-PACKAGE-MANIFEST-V1) and unambiguous length-prefixed UTF-8 fields for product ID, version, platform, architecture, download URL, SHA-256, size, minimum CORE version, and archive format. The exact byte-level encoding must be implemented once, documented, and covered by cross-language test vectors before release.
5. The manifest carries the signature and key ID. Installation fails closed if the signature is absent, malformed, made by an unknown/revoked key, or does not verify. SHA-256 remains required after download to bind the downloaded bytes to the signed metadata.
6. Byte encoding v1 is the concatenation of ten fields, each encoded as an unsigned 64-bit big-endian byte length followed by its UTF-8 bytes, in this exact order: domain string `NEXORA-PACKAGE-MANIFEST-V1`, product ID, version, platform, architecture, download URL, lowercase/uppercase-as-published SHA-256 string, base-10 size in bytes, minimum CORE version, archive format. The size field is its canonical base-10 string. No JSON serialization or trailing delimiter is used. Implementations must share this encoding and add fixed cross-language test vectors before production release.
7. Verify the publisher signature before any package download. Continue validating HTTPS host/redirect policy, size limits, archive paths, symlinks, and expanded-size limits; a valid signature does not replace those defenses.
8. Key rotation must support a controlled overlap period with multiple pinned public keys. Revocation must be possible through a trusted application/catalog update path. Do not silently trust a new key delivered only by the same unsigned catalog it is meant to authenticate.
9. The release process must produce auditable provenance: source commit, workflow run, package digest, signer key ID, and release tag. Signing must not run for ordinary pull requests or untrusted fork workflows.

## Consequences

- Existing unsigned catalog entries remain non-installable. This is intentional and must be reflected clearly in APP CENTER.
- The implementation adds Ed25519 verification and negative-case tests using an ephemeral test-only key. The runtime trust store is intentionally empty until a production public key is provisioned; therefore all package installs fail closed for now. A fixed cross-language test vector is still required before release. Test private keys are never production keys.
- Before enabling a real product package, implement and test signature verification, key rotation/revocation behavior, and negative cases (missing signature, tampering, unknown key, revoked key, malformed encoding).
- The current SHA-256 check remains useful for integrity but must not be described as publisher authentication.
- No production signing key is provisioned by this decision. Provisioning and protected release-environment configuration are separate operational steps.

## Acceptance criteria

- A package with a valid signature from a pinned, non-revoked key passes metadata verification.
- Any changed signed field, missing signature, unknown key ID, revoked key, or invalid signature is rejected before network access.
- A validly signed package with mismatched downloaded bytes is rejected by the SHA-256 check.
- Existing URL allowlisting, redirect validation, ZIP extraction protections, and size limits remain enforced.
- No private signing key or secret appears in the public repository, build logs, or downloadable artifacts.
- Reproducible test vectors document the exact signed byte sequence and expected signature.
