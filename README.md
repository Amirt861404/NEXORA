# NEXORA

**A family of powerful, independent, offline-first applications.**

NEXORA is a long-term software ecosystem focused on useful desktop applications with distinct product identities, shared foundations, local-first data, and optional AI assistance.

> Project status: **Early planning and repository foundation.** No production-ready application is claimed yet.

## Principles

- **Offline-first:** core workflows must work without an internet connection.
- **Independent products:** each application has its own purpose, interface, and specialized engine.
- **Shared foundations:** common capabilities are provided by reusable NEXORA components and services.
- **Privacy by design:** local data stays local unless the user explicitly chooses an online feature.
- **Cross-platform ambition:** Windows, macOS, and Linux are targets; support must be verified through real builds and tests.
- **Persian from the beginning:** RTL, Persian typography, localization, and mixed Persian/English content are first-class engineering requirements.
- **Distinct visual identities:** products should feel related without sharing a generic, repetitive interface.
- **AI with user control:** local AI is the default direction; sensitive actions require clear permission.

## Initial development focus

1. **NEXORA ONE** — the local command center and application launcher.
2. **NEXORA CORE** — shared services, settings, permissions, file integration, and application communication.
3. **NEXORA INTELLIGENCE** — the architecture for optional local AI capabilities.

The first milestone is a small, reliable desktop foundation—not an attempt to build every product at once.

## Planned technology direction

The current proposal is:

- Tauri 2 for the desktop shell
- React and TypeScript for the interface
- Rust for native services and core functionality
- SQLite for local structured data

These choices are provisional until a working technical spike is built and tested on the target operating systems.

## Repository layout

The repository will begin as a monorepo:

- `apps/` — user-facing applications
- `crates/` — reusable Rust crates and core services
- `packages/` — shared frontend packages
- `docs/` — architecture, decisions, and development guides
- `tests/` — integration and end-to-end test assets

## Development status

See [the roadmap](docs/ROADMAP.md) and [architecture notes](docs/ARCHITECTURE.md).

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md) before proposing changes. Do not commit credentials, private user data, copyrighted assets without permission, or unreviewed third-party code.

## License

No license has been selected yet. Until a license is added, all rights are reserved by the respective copyright holder.