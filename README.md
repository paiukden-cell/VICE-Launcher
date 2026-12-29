# VICE Launcher — Windows, Linux & macOS

**Windows 2.1.0 (stable) · Linux / macOS 2.0.6 (preview)**

[Windows installer](https://github.com/paiukden-cell/VICE-Launcher/raw/refs/heads/main/VICE-Setup-v2.1.0.exe) · [Portable EXE](https://github.com/paiukden-cell/VICE-Launcher/raw/refs/heads/main/VICE-Launcher-v2.1.0.exe) · [Source ZIP](https://github.com/paiukden-cell/VICE-Launcher/raw/refs/heads/main/VICE-Launcher-Source-v2.1.0.zip) · [Official project website](https://sites.google.com/view/vicelauncher) · [Support](https://github.com/paiukden-cell/VICE-Launcher/issues)

## What's new in Windows 2.1.0

- More than 20 graphics and performance preferences, including DLSS, FSR, XeSS, ray tracing and frame generation where compatible. These are advisory/local profile settings, not a renderer injection or an FPS guarantee.
- Hardware-aware availability checks; unsupported features disabled. The application was tested on a GTX 1060.
- Local game finder searches selected/common game install locations for `GameScarlett.exe` or `GamesScarlett.exe`; manually select an installed executable if not found.
- Profile persistence, export, and EN/UA/RU interface.
- PC Check on the website now suggests GPU variants and VRAM; Support includes a local multilingual FAQ assistant.

[Release notes](RELEASE-NOTES-2.1.0.md) · [Windows checksums](VICE-Launcher-v2.1.0-SHA256SUMS.txt)

## Cross-platform preview downloads

| Platform | Download | Notes |
|---|---|---|
| Linux | [x86-64](VICE-Launcher-v2.0.6-Linux-x86_64.tar.gz) · [ARM64](VICE-Launcher-v2.0.6-Linux-ARM64.tar.gz) | Native local companion; modern desktop browser required. |
| macOS 13+ | [Intel](VICE-Launcher-v2.0.6-macOS-Intel.zip) · [Apple Silicon](VICE-Launcher-v2.0.6-macOS-AppleSilicon.zip) | Browser-interface preview; unsigned/not notarized. Runtime not verified on a physical Mac. |
| Source | [Cross-platform source](VICE-Launcher-v2.0.6-CrossPlatform-Source.zip) | Separate Go implementation. |

[Cross-platform checksums (SHA-256)](VICE-Launcher-v2.0.6-SHA256SUMS.txt) · [Build manifest](crossplatform.json)

![VICE Linux preview](VICE-crossplatform-preview.png)

The cross-platform preview uses a local browser-rendered interface, not the Windows WPF binary. It launches explicitly selected local games and handles local music and settings; it does not install or emulate GTA VI, include its music, or guarantee Windows-only features. Linux x64 was tested; ARM64 and macOS runtime require further testing.

![VICE Launcher preview](VICE-Preview-2.1.0.png)

![Subtitles beta](VICE-Subtitles-2.0.4.png)

## English

VICE is an independent Windows launcher and hardware companion for legally installed Windows game executables. It includes original adaptive optical glass, six pages, English, Ukrainian and Russian interface languages, GPU/CPU/RAM diagnostics, advisory graphics profiles, gamepad and keyboard/mouse navigation, and experimental external Ukrainian subtitles.

**Updates:** Use Version / Update / What's new on the Home page. VICE checks its hosted release manifest; if a newer version is available, confirm download and restart. The update verifies SHA-256 and launcher version before replacing the executable. The installer's first launch remains manual.

**Widescreen:** The launcher adapts to the actual window aspect ratio, including maximized widescreen windows, without stretching the UI.

**Music:** Use the compact GTA VI Music panel. Add your own legally obtained album files once; then play, pause and skip tracks inside VICE. The playlist and volume are saved locally. No soundtrack music is bundled or downloaded. The [official GTA VI music page](https://www.rockstargames.com/VI/music) identifies the albums.

**Mods:** Import locally obtained `.zip`, `.7z`, `.rar`, `.pak`, `.rpf` and `.asi` packages into a separate library. The online catalog is loaded from [mods.json](mods.json), and currently lists reputable sources rather than claiming GTA VI PC mod compatibility. No package is extracted or installed into game files automatically.

**Install:** Run the setup executable. It downloads the versioned VICE binary, checks its SHA-256, installs in your local application directory and optionally creates a desktop shortcut. Administrator access is not required. The portable EXE is also available.

**Requirements:** Windows 10 or 11 x64 and .NET Framework 4.8. Separate Linux and macOS preview packages are available above; the Windows edition requires Windows. Select an installed Windows game EXE. Graphics profiles do not change game files; configure graphics and gameplay input in the game. The subtitle beta imports the user's own SRT/VTT, with manual timing and a separate caption window.

No game files, automatic translation or FPS guarantees. Rockstar has not published official GTA VI PC requirements; the website PC check is a launcher compatibility and hardware review tool, not a GTA VI benchmark.

## Українська

**2.1.0:** понад 20 параметрів графіки, перевірка сумісності DLSS/FSR/XeSS та RT, пошук локального EXE, експорт профілів і автодоповнення GPU на сайті. Реальна підтримка залежить від гри й обладнання.

VICE — незалежний лаунчер Windows для легально встановлених ігор. Оптичне скло із заломленням, шість вкладок, англійська, українська та російська мови, діагностика ПК, рекомендації графіки і бета імпорту українських субтитрів.

Інсталятор завантажує VICE, перевіряє SHA-256 та створює ярлик на робочому столі. Потрібна Windows 10/11 x64 і .NET Framework 4.8. Окремі попередні збірки Linux та macOS доступні вище: локальний застосунок з браузерним інтерфейсом. Гра не входить до комплекту; вибери EXE встановленої гри. Графічні рекомендації застосовуються в самій грі. Офіційних вимог GTA VI для ПК поки немає.

## Русский

**2.1.0:** более 20 графических настроек, проверка совместимости DLSS/FSR/XeSS и RT, поиск локального EXE, экспорт профилей и автоподбор GPU на сайте. Реальная поддержка зависит от игры и оборудования.

VICE — независимый лаунчер Windows для легально установленных игр. Оптическое стекло с преломлением, шесть вкладок, английский, украинский и русский интерфейс, диагностика, рекомендации графики и бета импорта украинских субтитров.

Установщик загружает VICE, проверяет SHA-256 и создаёт ярлык на рабочем столе. Windows 10/11 x64, .NET Framework 4.8. Отдельные предварительные сборки Linux и macOS доступны выше: локальное приложение с браузерным интерфейсом. Игра не входит в комплект; выбери EXE установленной игры. Настройки графики применяются в самой игре. Официальных требований GTA VI для ПК пока нет.

Independent fan project; not affiliated with Rockstar Games or Apple. Official location screenshots © Rockstar Games.


GTA wordmark is fixed outline artwork made with [Pricedown Black](https://typodermicfonts.com/pricedown/); font software is not distributed. VI palm artwork supplied by the project owner. 
