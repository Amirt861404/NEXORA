# NEXORA — Initial Roadmap

This roadmap is intentionally milestone-based. Dates and delivery promises will be added only after estimating work from tested prototypes.

## Phase 0 — Repository foundation

- [x] Create the NEXORA repository.
- [x] Add initial project principles and architecture notes.
- [ ] Confirm repository visibility and access policy.
- [ ] Add contribution, security, and code ownership policies.
- [ ] Record initial architecture decisions.

## Phase 1 — Technical proof of concept

- [ ] Verify the supported Rust and Node.js toolchains.
- [ ] Build a minimal Tauri 2 + React + TypeScript desktop shell.
- [ ] Verify offline startup.
- [ ] Verify Persian RTL and mixed Persian/English rendering.
- [ ] Run a first build on the primary development operating system.
- [ ] Document reproducible setup and build commands.

## Phase 2 — NEXORA CORE foundations

- [ ] Local settings and configuration.
- [ ] SQLite database and migration strategy.
- [ ] Application manifest and product registry.
- [ ] Logging, diagnostics, and crash-safe error handling.
- [ ] Permission model and secure inter-product contracts.

## Phase 3 — NEXORA ONE MVP

- [ ] Application launcher and search.
- [ ] Product cards, categories, and launch management.
- [ ] Theme and accessibility preferences.
- [ ] Import/register external applications with clear trust indicators.
- [ ] Offline-first acceptance tests.
- [ ] Complete and Modular Edition packaging profiles.
- [x] NEXORA APP CENTER catalog UI with truthful install availability states.
- [x] Add all 55 approved NEXORA products, including UXORA, ANIMORA, CADORA, ARTORA, and SCULPTA, to the bundled catalog and launcher product directory (planned status; no packages published yet).
- [x] Local installed-product registry and initial install/uninstall package lifecycle (ZIP + SHA-256; release signing and rollback remain open).

## Phase 3A — Product distribution foundation

- [x] Define a versioned product package manifest and bundled release catalog schema.
- [ ] Build and publish one independently installable product package as a pilot.
- [ ] Verify package digest and publisher signature before installation.
- [ ] Add install, update, uninstall, cancellation, and rollback handling.
- [ ] Generate Complete Edition only from a tested compatibility manifest.
- [ ] Test offline launch after installation and recovery from interrupted downloads.

## Phase 4 — First integrated product

Select one small, useful product workflow and integrate it end-to-end. Keep it independently launchable and independently testable.

## Phase 5 — Expand carefully

Add products, specialized engines, local AI capabilities, packaging, update mechanisms, and optional online services only when the foundations are reliable.

## Definition of done

A feature is not complete merely because it appears in the UI. It needs appropriate tests, error handling, accessibility, documentation, privacy review, and verification on the platforms it claims to support.
