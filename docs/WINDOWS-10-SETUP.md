# Windows 10 — NEXORA ONE Development Setup

## Requirements

- Windows 10 (64-bit; use a currently supported Windows 10 installation where possible).
- Node.js LTS and npm.
- Rust stable toolchain with the MSVC target.
- Microsoft C++ Build Tools with the MSVC C++ build tools and Windows 10/11 SDK.
- WebView2 Runtime.

Tauri's Windows development environment requires the Microsoft C++ toolchain. Install the prerequisites before attempting a desktop build.

## Install Rust

Install Rust using the official rustup installer, then open a new PowerShell window:

```powershell
rustup default stable
rustup target add x86_64-pc-windows-msvc
rustc --version
cargo --version
```

## Install JavaScript dependencies

From the repository root:

```powershell
npm install
```

## Run the desktop app in development

```powershell
npm run tauri dev
```

## Create a Windows installer

```powershell
npm run tauri build
```

The generated installer artifacts are placed under `src-tauri/target/release/bundle/`.

## Important notes

- This repository scaffold has not yet been built or tested on a Windows machine.
- The Google Fonts import in the current visual prototype is optional decoration and requires internet access. Replace it with a bundled, properly licensed font before claiming the interface is fully offline.
- Windows 10 compatibility must be verified on the exact Windows 10 version and hardware used for release.
