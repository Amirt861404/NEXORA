# ADR 0002: NEXORA ONE editions and product distribution

- **Status:** Accepted for implementation planning
- **Date:** 2026-12-18

## Context

NEXORA ONE must serve two installation preferences:
1. Users who want the complete NEXORA product suite installed together.
2. Users who want a small command center and choose individual products later.

The project currently has a Windows installer workflow for NEXORA ONE only. Independent product installers, a package manager, a signed release catalog, and product binaries do not exist yet. The public repository must not contain credentials or signing secrets.

## Decision

### Editions

- **NEXORA ONE Complete Edition** is a distribution profile that installs NEXORA ONE, NEXORA CORE prerequisites, and all compatible official NEXORA products selected for the release.
- **NEXORA ONE Modular Edition** installs NEXORA ONE and its required shared components only. Users can later install or remove individual products through NEXORA APP CENTER.
- Both editions use the same NEXORA ONE application and local product registry. Edition is an installer/package selection, not a separate codebase.
- Users should be able to add products to Modular and remove optional products from Complete without reinstalling NEXORA ONE.

### Distribution, initial stage

- Use GitHub Releases as the initial artifact host; no self-managed physical server is required.
- Publish each independently installable product as a separately versioned release asset.
- Publish a machine-readable release catalog containing product ID, version, supported OS/architecture, download URL, file size, SHA-256 digest, minimum NEXORA CORE version, and release channel.
- NEXORA APP CENTER must verify the catalog and package digest before offering installation. A digest detects corruption but does not prove publisher identity; production packages must also be signed and signature-verified.
- Do not hardcode temporary artifact URLs or pretend a product is installable before a real package is published.
- Network access is required only to browse the online catalog, download, and update. Installed products and the launcher must continue to work offline.

### Future distribution

Evaluate object storage and a CDN when release volume, bandwidth, availability, or download performance justifies the cost. Keep the catalog format and package manager independent of the hosting provider so GitHub Releases can later be replaced without redesigning the client.

## Consequences

- Product applications need independent build and packaging workflows.
- A shared dependency/runtime strategy and version compatibility policy are required.
- Complete Edition must be generated from a tested compatibility manifest, not by blindly bundling every repository folder.
- Installer signing, update rollback, interrupted-download recovery, and package verification are release requirements.
- Until product artifacts and a verified catalog exist, APP CENTER must label products as planned or unavailable rather than showing a working Install action.
