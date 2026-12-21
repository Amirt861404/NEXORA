# NEXORA Product Experience and Capability Standard

Status: Product direction approved; implementation is incremental.
Date: 2026-12-21

## Product quality principle

Every NEXORA product must be a complete, specialist application in its own domain. A polished dashboard, decorative controls, or a feature checklist is not a substitute for working domain workflows. Each capability must be implemented, tested, documented, and honestly represented in the product catalog. Planned features must never be presented as shipped.

Each product owns:
- A clear professional target workflow and domain-specific information architecture.
- A dedicated visual identity, logo, application icon, and coherent iconography.
- A purpose-built workspace with contextual tools, panels, canvases, timelines, inspectors, or editors appropriate to the domain.
- Useful beginner-to-advanced workflows, keyboard shortcuts, undo/redo where appropriate, autosave/recovery where appropriate, and accessible interaction.
- Import/export, format compatibility, localization, and robust error handling appropriate to its domain.
- Offline-first operation and a specialist local AI assistant where technically feasible; disclose hardware and model limitations.
- Automated tests plus manual usability, performance, accessibility, and real-device validation before release.

## Visual and interaction quality

The family shares NEXORA's Hybrid Signature principles, not identical layouts:
- Distinctive, expressive, high-craft visual design with strong hierarchy and purposeful color.
- Domain-specific workspace layouts; creative products should feel like creative studios, engineering tools like precision workbenches, and developer tools like professional IDEs.
- Rich but restrained motion, meaningful feedback, reduced-motion support, keyboard accessibility, and responsive layouts.
- Consistent design tokens and icon quality while preserving each product's independent identity.
- No placeholder glyphs, generic dashboard templates, inert controls, or claims of completeness without implementation evidence.

## NEXORA SOUND — cross-product music experience

NEXORA SOUND is a shared, optional music experience available across NEXORA ONE and participating products. NEXORA MUSIC remains the full standalone music player; SOUND is its compact cross-product control surface and shared playback service.

### Playback sources
1. Local music library and user-selected files/folders, fully offline.
2. User-authorized media sources and installed player integrations where supported by the operating system and their APIs.
3. Third-party streaming services only through their official, permitted integrations. Spotify is optional and subject to current Spotify developer terms, account eligibility, technical requirements, and any required written commercial approval. Do not promise embedded Spotify streaming until approval and implementation are verified.

### Shared experience
- Persistent compact player in NEXORA ONE and supported product workspaces.
- Expandable Now Playing view, optional floating mini-player, and full NEXORA MUSIC window.
- Play/pause, previous/next, seek when permitted by the source, volume, queue, playlists, shuffle, repeat, track and album metadata.
- Local library indexing under user-selected paths, with explicit permissions and no hidden file scanning.
- System media keys and OS media-session/lock-screen integration where supported.
- Optional visualizer and artwork-led presentation; visual effects must be efficient and respect reduced-motion and battery settings.
- Focus presets (for example deep work, study, design, and calm) are curated local playlists or user-defined queue presets, not claims that AI can infer protected streaming content.
- Per-product audio behavior and volume settings; never unexpectedly interrupt or mix protected third-party playback.
- Clear source attribution, connection status, offline status, and graceful failure when a service is unavailable.

### Architecture and privacy
- A shared playback service/API in NEXORA CORE, with a reusable SOUND UI component and a separate NEXORA MUSIC application.
- Platform-specific audio backends behind a stable interface; local playback first.
- Source adapters are isolated and permission-scoped. Credentials/tokens are stored in the OS credential vault where available, never in the public repository or plain-text settings.
- User controls which folders and sources are indexed or connected. Provide disconnect, revoke, and clear-library controls.
- No recording or capturing system output as a substitute for source integration.
- Do not merge, remix, crossfade, or synchronize protected third-party streams with other audio or visual media unless explicitly permitted by that provider.

### Spotify compliance gate
- Spotify Web Playback SDK streaming requires an eligible Premium account.
- Spotify's published developer documentation says commercial use of Web Playback SDK requires prior written approval and its policy restricts applications that replace Spotify's core experience.
- Spotify integration must remain disabled until legal/product review confirms the intended use is permitted and any necessary written approval is obtained.
- Prefer a clearly attributed, user-authorized companion/control integration if permitted, rather than recreating Spotify's service or branding.
- NEXORA SOUND must have independent value through local playback, cross-product controls, workspace integration, and accessibility; it must not imitate Spotify's UI or branding.

## Release gates

A product is not described as complete merely because it compiles. Release evidence must include:
- Build and automated test results.
- Real playback/editor/workflow tests for the advertised core use cases.
- Keyboard, RTL/Persian, localization, accessibility, and reduced-motion checks as applicable.
- Performance and resource checks on representative hardware.
- Clear known-limitations notes and a tested installer/update/uninstall path.
