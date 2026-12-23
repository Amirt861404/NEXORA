# LINGUA

LINGUA is an independent, offline-first language-learning desktop product in the NEXORA ecosystem.

## Current MVP

- Persian RTL interface with selectable target language and CEFR level.
- Local vocabulary notebook with meanings, example sentences and level tags.
- Flashcard recall session and known/needs-review state.
- Writing practice workspace.
- Local browser storage for the current MVP; no account or cloud dependency.
- Separate Tauri 2 desktop application identity and Windows installer pipeline.

## Build

```bash
npm install
npm run build
npm run tauri icon src-tauri/icons/icon.svg --output src-tauri/icons
npm run tauri build
```

## Current limitations

This is the first functional foundation, not a complete language course yet. Curriculum, grammar lessons, listening libraries, speech recognition, pronunciation scoring, spaced-repetition scheduling, import/export and native SQLite persistence are planned next. The current vocabulary store uses localStorage and should be migrated to a versioned local database before production release.

LINGUA is built and packaged independently from NEXORA ONE and NOTIVA.
