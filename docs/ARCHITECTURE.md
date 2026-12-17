# NEXORA — Initial Architecture

**Status:** Proposed; subject to implementation spikes and review.

## 1. Product model

NEXORA is an ecosystem, not one giant application. NEXORA ONE discovers and launches products. Each product remains independently executable and owns its specialized workflows and engine.

A failure or update in one product should not unnecessarily break other products.

## 2. High-level components

- **NEXORA ONE:** local command center, launcher, product discovery, and user preferences.
- **NEXORA CORE:** reusable local services such as settings, permissions, file integration, diagnostics, and inter-product contracts.
- **NEXORA INTELLIGENCE:** local model runtime integration, retrieval, product-specific assistants, and permission-gated tool execution.
- **Product applications:** independent user-facing applications with their own UI and domain logic.
- **Optional online services:** synchronization, public discovery, downloads, and collaboration. These must not be required for core offline workflows.

## 3. Offline-first requirements

- First launch must not require account creation or a remote server.
- Core launcher and product workflows must remain usable without network access.
- Local data storage and export/import must be supported.
- Network access must be explicit, visible, and limited to the feature that needs it.
- Online AI or cloud services, if ever added, must be optional and consent-based.

## 4. Proposed technical stack

| Area | Current proposal | Validation required |
|---|---|---|
| Desktop shell | Tauri 2 | Windows, macOS, Linux packaging |
| Frontend | React + TypeScript | Accessibility, RTL, performance |
| Native services | Rust | API boundaries and error handling |
| Local database | SQLite | Migrations, backup, recovery |
| UI text shaping | Platform/browser stack plus tested shaping support | Persian, Arabic, mixed RTL/LTR |
| AI runtime | Pluggable local runtimes | Hardware compatibility and model licensing |

Do not treat a proposed technology as a final dependency until a minimal proof of concept passes.

## 5. Application boundaries

- Product-specific business logic stays in the product or its specialized engine.
- Shared code belongs in CORE only when at least two real use cases justify the abstraction.
- Inter-process communication must use documented, versioned contracts.
- Plugins and external applications are untrusted by default and must receive explicit permissions.

## 6. Security and privacy

- Never store secrets in the repository.
- Validate imported packages and file paths.
- Use least-privilege permissions.
- Require confirmation for destructive, external, or sensitive AI-triggered actions.
- Keep audit-friendly diagnostics without collecting unnecessary personal data.

## 7. Internationalization

Persian and English are initial test languages. The UI must be tested for RTL/LTR mixing, Persian characters, half-space, numerals, dates, keyboard navigation, and accessible contrast. Localization must not assume every language behaves like English.

## 8. Architecture decision process

Significant choices should be recorded in `docs/decisions/` as short Architecture Decision Records (ADRs), including context, alternatives, decision, and consequences.
