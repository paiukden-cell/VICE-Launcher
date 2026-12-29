# VICE Launcher 2.1.0 — Advanced Graphics & Local Discovery

Windows 10/11 x64, .NET Framework 4.8. The macOS and Linux versions remain separate 2.0.6 previews.

## What's new
- More than 20 persisted graphics preferences: performance/balanced/quality/ultra/custom presets, automatic hardware recommendations, resolution, FPS cap, render scale, window mode, dynamic resolution, Native / FSR / DLSS / XeSS, upscaler quality, frame generation, ray tracing, textures, shadows, reflections, ambient occlusion, anti-aliasing, anisotropic filtering, geometry, vegetation, volumetric lighting, effects, VSync, latency, sharpening, motion blur, bloom and film grain.
- Conservative GPU capability checks. DLSS RTX 20/30/40/50, DLSS FG RTX 40/50, multi FG RTX 50; hardware DXR requires a recognized accelerated family and reported DXR feature tier. FSR and XeSS require compatible hardware, SDK, driver, game implementation; support is not guaranteed.
- Graphics profile export to local JSON and clipboard. Preferences only: configure compatible games yourself. VICE does not inject graphics SDKs, patch EXEs, modify game files or drivers, unlock hardware features or guarantee FPS.
- Find Installed Game: bounded local folder search by filename, cancellable, no junction traversal; user confirms the selected local EXE. No automatic execution or downloads, no console EXE support.
- English / Ukrainian / Russian interface, existing optical glass, music library, subtitle preview, mod package staging, safe update and fullscreen support.

## Verified
- Actual Windows x64 application built, version 2.1.0.0, entrypoint `--healthcheck` exit 0.
- Actual GTX 1060 detected, Shader Model 6.8, DXR driver tier 1.0. DLSS and frame generation disabled; hardware ray tracing disabled, FSR and XeSS labelled possible/game-dependent. RTX / AMD / Intel feature gates checked with synthetic rig data.
- Real WPF UI exercised, both scrollable Graphics panels, three locales, option persistence, migration from 2.0.5, JSON export, search cancellation, exact-name discovery, local native EXE confirmation and execution using a harmless fixture; subtitles parse verified.
- Installer accepted the exact release package and rejected an unrelated EXE; downloads version 2.1.0 from GitHub and validates exact size, assembly identity and SHA-256. No installation of user files or modification of the existing music playlist during QA.
- No game or commercial soundtrack included.

## Files
- [Windows installer](https://github.com/paiukden-cell/VICE-Launcher/raw/refs/heads/main/VICE-Setup-v2.1.0.exe)
- [Windows portable launcher](https://github.com/paiukden-cell/VICE-Launcher/raw/refs/heads/main/VICE-Launcher-v2.1.0.exe)
- [Source](https://github.com/paiukden-cell/VICE-Launcher/raw/refs/heads/main/VICE-Launcher-Source-v2.1.0.zip)
- [Checksums](https://github.com/paiukden-cell/VICE-Launcher/raw/refs/heads/main/VICE-Launcher-v2.1.0-SHA256SUMS.txt)

Official compatibility references: [NVIDIA DLSS](https://www.nvidia.com/en-us/geforce/technologies/dlss/), [AMD FidelityFX](https://www.amd.com/en/products/graphics/technologies/fidelityfx/supported-games.html), [Intel XeSS](https://www.intel.com/content/www/us/en/developer/topic-technology/gamedev/xess.html), [Rockstar GTA VI](https://www.rockstargames.com/VI). Official GTA VI PC requirements have not been published. Independent project, not affiliated with Rockstar Games.
