# LINGUA Offline Bilingual AI Tutor

## Product requirement

The tutor must speak and understand both Persian (fa-IR) and English (en-US initially). The learner may switch languages explicitly or speak naturally; the tutor should answer aloud in the selected/detected language and explain English-learning mistakes in Persian when requested.

**Offline means no inference, transcription, or speech synthesis request leaves the device.** Model downloads may happen once with the learner's consent; after installation, airplane-mode use must work. No cloud API fallback is permitted.

## Runtime architecture

1. **Conversation brain:** a compact multilingual instruction model in GGUF, executed locally through llama.cpp. Keep the model/runtime behind a Rust Tauri command boundary. Benchmark quantized candidates on real Windows x64 and Android arm64 devices before selecting a default; do not promise a universal minimum RAM until measurements exist.
2. **Speech input:** local ASR, with Persian and English model coverage verified independently. sherpa-onnx is a candidate runtime because its project documents local/offline ASR and Windows/Android support. A model's actual fa-IR accuracy, streaming latency, package size and license still require testing.
3. **Speech output:** local TTS with separate Persian and English voices. A Persian Piper/ONNX voice such as Mana Persian Piper is a candidate, not yet bundled or approved; select an English voice with compatible runtime and redistribution terms.
4. **Conversation policy:** explicit language mode (فارسی / English / خودکار), short-turn A1-friendly answers, bilingual correction format, lesson context, and local-only conversation history with a clear erase control.
5. **Model manager:** show download size, storage required, language coverage, license, and device compatibility before installation. Keep models out of the base installer/APK where practical; allow optional on-device downloads and checksums.

## Delivery sequence

### Phase 0 — bilingual playback foundation (in progress)
- Detect Persian-script versus Latin-script lesson text.
- Request the matching fa-IR or en-US device voice.
- Expose Persian playback on vocabulary meanings and phrase translations.
- Clearly state that device/browser voices vary and may require an installed offline voice. This is not yet a guaranteed offline TTS engine.

### Phase 1 — real local voice engines
- Integrate a bundled or user-downloaded local TTS runtime and verified fa-IR + en voice models.
- Add microphone permission, recording lifecycle, audio level, cancel/retry and clear privacy indicators.
- Integrate local ASR and test Persian, English, code-switching, accents and noisy environments.
- Do not mark voice mode as offline-ready until airplane-mode tests pass on both platforms.

### Phase 2 — local AI conversation
- Integrate llama.cpp through a Tauri-compatible native layer/sidecar for Windows and Android arm64.
- Add model download/import, memory limits, context limits, cancellation and graceful low-memory handling.
- Implement tutor prompts and structured correction output; never silently switch to a remote service.
- Evaluate answer quality with a fixed Persian/English test set and measure first-token latency, tokens/sec, peak RAM, storage and battery use.

### Phase 3 — learning integration
- Use the learner's current A1 lesson, vocabulary and mistakes as local context.
- Add role-play scenarios, adaptive follow-up questions, vocabulary review and optional pronunciation feedback.
- Pronunciation scoring must be separately validated; ASR transcription alone is not a pronunciation score.

## Current truth

- LINGUA currently has no local LLM, microphone capture, speech recognition, or pronunciation scoring.
- The current lesson playback uses the platform Web Speech speechSynthesis API. The new language selection requests fa-IR for Persian-script text and en-US for English text, choosing a matching installed voice when available.
- Platform speech voices are not guaranteed to be installed or offline. Therefore the current playback improvement is a bilingual device-voice foundation, **not** the finished offline voice tutor.
- No AI tutor screen should claim to be functional until a local model is integrated and tested.

## Acceptance checks

- Persian input -> Persian spoken answer, fully offline.
- English input -> English spoken answer, fully offline.
- Mixed-language input -> correct language handling or a clear language-mode choice.
- Airplane-mode test passes after model installation on Windows and Android.
- No audio, transcript, prompt or conversation history is transmitted.
- Model license, voice license, attribution and redistribution obligations are documented.
- Low-memory devices fail gracefully without crashing the learning app.

## Technical references

- sherpa-onnx local speech stack and supported platforms: https://github.com/k2-fsa/sherpa-onnx
- llama.cpp Android inference notes: https://github.com/ggml-org/llama.cpp/blob/master/docs/android.md
- Candidate Persian Piper voice (license and model card must be rechecked before distribution): https://huggingface.co/MahtaFetrat/Mana-Persian-Piper
