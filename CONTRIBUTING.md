# Contributing to NEXORA

NEXORA is at an early stage. Clear, small, reviewable changes are preferred.

## Before changing code

1. Read the README and relevant architecture notes.
2. Check existing issues and pull requests to avoid duplicate work.
3. For significant design or architecture changes, propose an issue or an ADR first.
4. Keep changes focused and explain the user problem they solve.

## Engineering expectations

- Prefer readable, maintainable code over clever shortcuts.
- Do not add dependencies without checking maintenance, security, license, and platform support.
- Keep product-specific logic out of shared CORE packages unless reuse is demonstrated.
- Preserve offline operation for core workflows.
- Do not introduce telemetry or network calls without explicit product and privacy review.
- Test Persian RTL, English LTR, and mixed-direction text where UI changes are involved.
- Never commit API keys, tokens, passwords, private user data, or local database files.

## Commit messages

Use concise messages such as:

- `feat(one): add local application search`
- `fix(core): handle missing settings file`
- `docs: clarify offline-first requirements`
- `test(one): cover launcher filtering`

## Pull requests

Include the motivation, summary, test evidence, screenshots for visual changes, platform limitations, and any security or privacy implications. Do not claim a platform is supported unless it has been tested.
