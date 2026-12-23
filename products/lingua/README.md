# LINGUA

LINGUA is an independent English-learning product in the NEXORA ecosystem. Its responsive React/TypeScript interface targets Windows desktop and Android touch screens.

## Four-part lesson standard

Every lesson follows one coordinated learning sequence:

1. **Image:** an illustrated concept, scene, diagram or visual vocabulary card.
2. **Video:** a lesson-specific demonstration or dialogue, with captions/transcript and a clear source/license record.
3. **Audio:** listen-and-repeat pronunciation and, as the course expands, recorded dialogues and listening comprehension.
4. **Text:** Persian-first explanations, English examples, vocabulary, translations, grammar and exercises.

The four modes are presented together in each lesson, not as unrelated tools. A lesson's media manifest must identify its image, video, audio and text resources. Missing media must be clearly labelled as in production; never fill a lesson with an unrelated or unreviewed video. Required learning media must be packaged locally; external streaming is not an acceptable substitute.

## Current implementation status

- A1 starter course: 12 structured lessons with vocabulary, phrases, grammar and quizzes.
- Illustrated lesson scenes and a four-stage media sequence are integrated in the lesson view.
- Remote video embeds have been removed from the lesson experience to preserve the offline-first requirement. No lesson-specific local video assets are currently bundled.
- Other lesson video slots are present in the interface but their individually reviewed videos are not yet supplied.
- Phrase playback currently uses the device/browser speech-synthesis engine; it is not studio-recorded teacher audio. Offline speech depends on an installed local English voice on the device.
- Lesson playback now selects a Persian (`fa-IR`) or English (`en-US`) device voice based on the text and adds Persian playback controls for vocabulary meanings and phrase translations. Available voices depend on the operating system/browser; offline availability is not guaranteed.
- The offline bilingual AI tutor is not implemented yet. Its staged architecture and acceptance requirements are documented in `docs/offline-bilingual-ai-tutor.md`.
- Recorded listening dialogues, microphone recording, speech recognition and pronunciation scoring are not implemented.
- Progress is stored in localStorage. Native SQLite synchronization is not implemented.
- A2–C2 are roadmap stages; only the 12 A1 starter lessons currently contain full lesson content.

## Platform targets

- Windows: Tauri 2 desktop application and independent installer workflow.
- Android: responsive touch interface and a separate Tauri Android APK workflow. A successful APK build and device QA must be confirmed before release.

## Build — Windows

```bash
npm install
npm run build
npm run tauri build
```

Android packaging requires the Android SDK, NDK, Java and Rust Android targets.

LINGUA is packaged independently from NEXORA ONE and NOTIVA.
