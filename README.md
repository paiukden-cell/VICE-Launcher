# VICE Launcher 2.0.1 — Optical Glass

[Download 2.0.1 EXE](https://github.com/paiukden-cell/VICE-Launcher/raw/refs/heads/main/VICE-Launcher-v2.0.1.exe) · [Source ZIP](https://github.com/paiukden-cell/VICE-Launcher/raw/refs/heads/main/VICE-Launcher-Source-v2.0.1.zip) · [Report an issue](https://github.com/paiukden-cell/VICE-Launcher/issues/new) · [All versions](https://github.com/paiukden-cell/VICE-Launcher/releases)

**VICE Launcher** is an independent Windows launcher and configuration companion with a cinematic Leonida Keys theme. It is a fan project, not an official Rockstar Games product. The game and third-party runtimes are not included.

![VICE Launcher 2.0 preview](VICE-Preview.png)

## Features

- Optical Glass: the interface samples the actual background, bends light at the panel edges and layers reflections, translucency and highlights. This is an original Windows implementation inspired by Liquid Glass, not Apple's framework.
- Location-specific adaptive colors, three selectable home scenes, smooth page transitions, six tabs and two interface languages (English / Ukrainian).
- Select and verify a locally installed Windows executable, or open official console remote-play services.
- Graphics profiles, resolution, frame pacing, frame-generation preferences and hardware diagnostics for supported runtimes. No universal FPS guarantee; changing a setting cannot create missing GPU capabilities.
- Input mode picker: keyboard + mouse, controller or both; keyboard shortcuts, local settings persistence and reduced animation options. Games must support their own gameplay input.
- **Ukrainian subtitles beta:** load your own UTF-8 SRT or WebVTT track. Preview it, scrub the timeline, play/pause and open a separate always-on-top window. Manual synchronization is required. It does not automatically translate game dialogue or change game files.

## Installation

1. Download **VICE-Launcher-v2.0.1.exe** from Releases.
2. Run on Windows 10/11 x64 with .NET Framework 4.8. Choose an executable you already legitimately own, or an official remote-play client. No game data is bundled.
3. Open Graphics and System to review compatibility, and Controls or Settings to choose Both, Keyboard + mouse, or Controller. Use the Subtitles tab for the independent caption beta.
4. Use Settings to select the display language, theme and optical-glass effect.

## Compatibility, limitations & support

VICE does not guarantee game compatibility, frame rate or access to any unsupported game platform. Actual performance depends on the game, drivers, hardware and the supported launch method. The caption window is designed for windowed/borderless use; exclusive fullscreen may cover it. Some GPUs lack required features. Report reproducible bugs with launcher version, Windows build, and non-sensitive diagnostic information. Do not post private file paths, credentials, or game files.

## Version history

- **2.0.1 — Clear & adaptive glass:** transparent native panels, matched colors, smoother scene transitions, mobile-friendly site and Glisse Clear-only refraction.
- **2.0.0 — Optical Glass (2026-12-29):** new Leonida Keys background, live optical edge sampling, glass panels, sixth tab, timed-caption beta and improved settings layout.
- **1.1 — legacy:** initial two-language launcher and graphics/system/controller settings.
- **Beta features:** the subtitle panel is experimental; automatic game-dialogue localization is not implemented. Future features and dates are not guaranteed.

## Українською

VICE Launcher 2.0 — незалежний лаунчер Windows із прозорим оптичним склом, новою панорамою Леоніда-Кіз та плавними переходами. Є профілі графіки, діагностика ПК, керування геймпадом і налаштування українською та англійською. Бета субтитрів приймає власні UTF-8 файли SRT/VTT, підтримує перегляд, перемотування і зовнішнє вікно з ручною синхронізацією. Це не автоматичний переклад гри.

Завантаж EXE з [Releases](https://github.com/paiukden-cell/VICE-Launcher/releases), відкрий на Windows 10/11 x64 з .NET Framework 4.8 і вибери легально встановлену програму. Гра й сторонні рушії не входять до комплекту. FPS не гарантується. [Підтримка та помилки](https://github.com/paiukden-cell/VICE-Launcher/issues).

## Русский

VICE Launcher 2.0 — независимый лаунчер для Windows с оптическим стеклом, панорамой Леонида-Киз и плавными переходами. Включены графические профили, диагностика ПК, управление геймпадом, английский и украинский интерфейс. Бета субтитров загружает собственные UTF-8 SRT/VTT, поддерживает просмотр, перемотку и внешнее окно с ручной синхронизацией. Это не автоматический перевод игры.

Скачай EXE в [Releases](https://github.com/paiukden-cell/VICE-Launcher/releases) и открой на Windows 10/11 x64 с .NET Framework 4.8. Выбирай только легально установленную программу. Игра и сторонние движки не включены. FPS не гарантирован. [Поддержка и проблемы](https://github.com/paiukden-cell/VICE-Launcher/issues).

Official location screenshots: [Rockstar Games media gallery](https://www.rockstargames.com/VI/media/screenshots). Artwork belongs to its respective rights holders.

## Build from source

Download the V2 source archive, extract it and open `Vice.csproj` in an environment with .NET Framework 4.8 Developer Pack. Run `build.ps1` from the source directory. This is an unsigned independent Windows application; review its source and publisher before running. No connection to Rockstar Games or Apple.

Website glass: [Glisse 1.0.2](https://github.com/0kzh/glisse) (MIT) with a CSS fallback when the browser cannot load the library. The native Windows launcher uses its own background-sampling optical glass implementation.
