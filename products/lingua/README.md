# LINGUA

LINGUA is an independent, offline-first English-learning product in the NEXORA ecosystem. Its shared React/TypeScript learning experience is responsive for Windows desktop and Android-sized touch screens; native Android packaging is a separate build target.

## Learning experience

- Persian-first RTL instruction for a beginner starting near zero.
- A1 starter curriculum with 12 structured lessons, vocabulary, phrases, grammar explanations and quizzes.
- Illustrated lesson scenes for first conversations, the alphabet and sentence patterns.
- Listen-and-repeat controls using the device's installed English speech-synthesis voice when available.
- Responsive touch-friendly layouts for phone and desktop.
- Local progress stored in browser web storage; no account or cloud dependency.
- Independent Tauri 2 desktop application and Windows installer pipeline.

## Build — Windows

```bash
npm install
npm run build
npm run tauri build
```

## Android target

The frontend is responsive and designed for phone interaction. A native Android package still requires initializing the Tauri Android project and building/signing it with the Android SDK, NDK, Java and Rust Android target. That APK/AAB pipeline is not yet verified or published.

## Multimedia learning format

Each lesson is being developed as a coordinated sequence: illustrated concept, video demonstration, listen-and-repeat audio, Persian/English text, and an applied exercise. The first lesson includes an embedded BBC Learning English introduction video (online playback; not bundled for offline use). External video playback requires an internet connection and availability of the provider. The remaining lessons still need individually reviewed, licensed video selections or original lesson footage.

## Multimedia status and limitations

- **Visual:** lesson-specific vector illustrations are included in the app.
- **Text:** lesson content, Persian explanations, vocabulary, examples and quizzes are included.
- **Audio:** current playback uses the operating system/browser speech-synthesis engine. Available voices, quality and offline operation depend on the installed device voice package. These are not studio-recorded lesson audio files.
- Listening comprehension exercises with recorded dialogues, learner microphone recording, speech recognition and pronunciation scoring are not implemented yet.
- Only the first 12 A1 lessons currently have full lesson content; A2–C2 are roadmap stages, not completed courses.
- Progress currently uses localStorage, not native SQLite synchronization.

LINGUA is built and packaged independently from NEXORA ONE and NOTIVA.
