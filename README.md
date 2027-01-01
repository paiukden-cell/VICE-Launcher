<p align="center"><img src="favicon.png" width="84" alt="VICE Launcher logo"></p>

<h1 align="center">VICE Launcher</h1>
<p align="center"><strong>More control. A cleaner launch.</strong></p>
<p align="center">VICE Launcher by G2VST — an independent PC game launcher and hardware companion for Grand Theft Auto VI</p>
<p align="center"><a href="https://sites.google.com/view/vicelauncher"><strong>Website &amp; PC Check</strong></a> · <a href="https://github.com/paiukden-cell/VICE-Launcher/releases"><strong>Releases</strong></a> · <a href="https://github.com/paiukden-cell/VICE-Launcher/issues"><strong>Support</strong></a></p>
<p align="center"><img alt="Windows in-app update 2.1.16" src="https://img.shields.io/badge/Windows-2.1.16-2ea44f?style=flat-square"> <img alt="Linux and macOS 2.0.6 preview" src="https://img.shields.io/badge/Linux%20%7C%20macOS-2.0.6%20preview-4b82c3?style=flat-square"> <img alt="English Ukrainian Russian" src="https://img.shields.io/badge/Languages-EN%20%7C%20UA%20%7C%20RU-556677?style=flat-square"></p>

![VICE Launcher 2.1.6 with optical glass](VICE-2.1.6-Home-Guest.png)

*Windows 2.1.16 is available using the in-app Update button. The base installer remains 2.1.2.*

This repository, <strong>paiukden-cell/VICE-Launcher</strong>, belongs to the VICE Launcher by G2VST project. Its project website is [sites.google.com/view/vicelauncher](https://sites.google.com/view/vicelauncher), with the [GitHub Pages edition](https://paiukden-cell.github.io/VICE-Launcher/).

VICE lets you select your own installed game executable, check GPU/CPU/RAM, save graphics preferences, and manage local music and mod packages from a cinematic optical-glass interface. Built for PC gaming enthusiasts and GTA VI fans. **No game, emulator, or game soundtrack is included.** This project is not an official Rockstar Games product.

If VICE helps you, consider starring the repo to follow updates and sharing the [project website](https://sites.google.com/view/vicelauncher) with people who might find it useful.

**Windows 2.1.16 (in-app update) · Windows 2.1.2 (base installer) · Linux / macOS 2.0.6 (preview)**

[Windows installer](https://github.com/paiukden-cell/VICE-Launcher/releases/download/v2.1.2/VICE-Setup-v2.1.2.exe) · [Portable EXE (2.1.16)](https://github.com/paiukden-cell/VICE-Launcher/raw/refs/heads/main/VICE-Launcher-v2.1.16.exe) · [Source ZIP](https://github.com/paiukden-cell/VICE-Launcher/releases/download/v2.1.2/VICE-Launcher-Source-v2.1.2.zip) · [Official project website](https://sites.google.com/view/vicelauncher) · [Support](https://github.com/paiukden-cell/VICE-Launcher/issues)

## What's new in Windows 2.1.16 (in-app update)

- Select an installed game folder, find eligible native Windows executables, confirm a file, and choose the keyboard and mouse navigation profile. Local launch journal records process start, errors and exit codes. Input in the game itself depends on its native support; no Xbox runner, game files or emulation included.
- Roll back to 2.1.14 from the Version menu.
- [Release notes](RELEASE-NOTES-2.1.16.md) and [SHA-256](VICE-Launcher-v2.1.16-SHA256SUMS.txt).

## Previous update: Windows 2.1.14

- Old PC: classic Grand Theft Auto: Vice City logo, CRT photo and pink retro interface.
- Potato Graphics gives a 720p output preference, 50% render scale and minimum texture, shadow, lighting and effects preferences. Turn it off in Settings to restore your previous profile.
- The profile is advisory: apply supported settings inside the game. VICE does not modify game files, inject graphics SDKs, or guarantee FPS. GTA VI for Windows is not officially released.
- Roll back to the previous public Windows 2.1.12 build from Version → Roll back version.

## Previous update: Windows 2.1.6

- Google account linking through the browser; device sessions are protected with Windows DPAPI and revalidated against Firebase.
- Real system telemetry and F10 performance panel. Member features include extra graphics preferences, measured frame rate with an available RTSS provider, and reversible game-process priority. No guaranteed FPS gain; game graphics settings still depend on the game.
- Keyboard and mouse navigation improvements and a streamlined five-tab interface. Three interface languages remain available.
- Use Update to install from the existing launcher. Roll back to 2.1.3 from Version → Roll back version. No new installer or tagged release is required.

## Previous release: Windows 2.1.2

- Original 2.1.0 appearance restored. Click or drag the music progress slider to seek local tracks.
- Choose **Version → Roll back version** to return to the previous stable release (2.1.0), with settings and local playlists preserved.
- Version 2.1.1 was withdrawn.

## Previous release: Windows 2.1.0

- More than 20 graphics and performance preferences, including DLSS, FSR, XeSS, ray tracing and frame generation where compatible. These are advisory/local profile settings, not a renderer injection or an FPS guarantee.
- Hardware-aware availability checks; unsupported features disabled. The application was tested on a GTX 1060.
- Local game finder searches selected/common game install locations for `GameScarlett.exe` or `GamesScarlett.exe`; manually select an installed executable if not found.
- Profile persistence, export, and EN/UA/RU interface.
- PC Check on the website now suggests GPU variants and VRAM; Support includes a local multilingual FAQ assistant.

[Release notes](RELEASE-NOTES-2.1.2.md) · [Windows checksums](VICE-Launcher-v2.1.2-SHA256SUMS.txt)

## Quick start

1. Download the Windows 2.1.2 installer or portable EXE above; confirm the [SHA-256 checksums](VICE-Launcher-v2.1.2-SHA256SUMS.txt).
2. Open VICE and choose an installed game executable, or use **Find Installed Game**. Never download untrusted game files.
3. Check your hardware under System, choose a recommended graphics profile and export preferences. Apply compatible settings inside the game itself.
4. Use the in-app Update button for supported Windows launcher releases.

## Cross-platform preview downloads

| Platform | Download | Notes |
|---|---|---|
| Linux | [x86-64](VICE-Launcher-v2.0.6-Linux-x86_64.tar.gz) · [ARM64](VICE-Launcher-v2.0.6-Linux-ARM64.tar.gz) | Native local companion; modern desktop browser required. |
| macOS 13+ | [Intel](VICE-Launcher-v2.0.6-macOS-Intel.zip) · [Apple Silicon](VICE-Launcher-v2.0.6-macOS-AppleSilicon.zip) | Browser-interface preview; unsigned/not notarized. Runtime not verified on a physical Mac. |
| Source | [Cross-platform source](VICE-Launcher-v2.0.6-CrossPlatform-Source.zip) | Separate Go implementation. |

[Cross-platform checksums (SHA-256)](VICE-Launcher-v2.0.6-SHA256SUMS.txt) · [Build manifest](crossplatform.json)

![VICE Linux preview](VICE-crossplatform-preview.png)

The cross-platform preview uses a local browser-rendered interface, not the Windows WPF binary. It launches explicitly selected local games and handles local music and settings; it does not install or emulate GTA VI, include its music, or guarantee Windows-only features. Linux x64 was tested; ARM64 and macOS runtime require further testing.

<details>
<summary>Advanced graphics settings (screenshots)</summary>

![VICE graphics settings](VICE-2.1.6-Graphics-Guest.png)

![VICE advanced graphics options](VICE-2.1.6-Member-Preferences-Guest.png)

![VICE account settings](VICE-2.1.6-Settings-Guest.png)

</details>


## English

VICE is an independent Windows launcher and hardware companion for legally installed Windows game executables. It includes original adaptive optical glass, six pages, English, Ukrainian and Russian interface languages, GPU/CPU/RAM diagnostics, advisory graphics profiles, gamepad and keyboard/mouse navigation.

**Updates:** Use Version / Update / What's new on the Home page. VICE checks its hosted release manifest; if a newer version is available, confirm download and restart. The update verifies SHA-256 and launcher version before replacing the executable. The installer's first launch remains manual.

**Widescreen:** The launcher adapts to the actual window aspect ratio, including maximized widescreen windows, without stretching the UI.

**Music:** Use the compact GTA VI Music panel. Add your own legally obtained album files once; then play, pause and skip tracks inside VICE. The playlist and volume are saved locally. No soundtrack music is bundled or downloaded. The [official GTA VI music page](https://www.rockstargames.com/VI/music) identifies the albums.

**Mods:** Import locally obtained `.zip`, `.7z`, `.rar`, `.pak`, `.rpf` and `.asi` packages into a separate library. The online catalog is loaded from [mods.json](mods.json), and currently lists reputable sources rather than claiming GTA VI PC mod compatibility. No package is extracted or installed into game files automatically.

**Install:** Run the setup executable. It downloads the versioned VICE binary, checks its SHA-256, installs in your local application directory and optionally creates a desktop shortcut. Administrator access is not required. The portable EXE is also available.

**Requirements:** Windows 10 or 11 x64 and .NET Framework 4.8. Separate Linux and macOS preview packages are available above; the Windows edition requires Windows. Select an installed Windows game EXE. Graphics profiles do not change game files; configure graphics and gameplay input in the game. 

No game files, automatic translation or FPS guarantees. Rockstar has not published official GTA VI PC requirements; the website PC check is a launcher compatibility and hardware review tool, not a GTA VI benchmark.

## Українська

**2.1.0:** понад 20 параметрів графіки, перевірка сумісності DLSS/FSR/XeSS та RT, пошук локального EXE, експорт профілів і автодоповнення GPU на сайті. Реальна підтримка залежить від гри й обладнання.

VICE — незалежний лаунчер Windows для легально встановлених ігор. Оптичне скло із заломленням, шість вкладок, англійська, українська та російська мови, діагностика ПК, рекомендації графіки.

Інсталятор завантажує VICE, перевіряє SHA-256 та створює ярлик на робочому столі. Потрібна Windows 10/11 x64 і .NET Framework 4.8. Окремі попередні збірки Linux та macOS доступні вище: локальний застосунок з браузерним інтерфейсом. Гра не входить до комплекту; вибери EXE встановленої гри. Графічні рекомендації застосовуються в самій грі. Офіційних вимог GTA VI для ПК поки немає.

## Русский

**2.1.0:** более 20 графических настроек, проверка совместимости DLSS/FSR/XeSS и RT, поиск локального EXE, экспорт профилей и автоподбор GPU на сайте. Реальная поддержка зависит от игры и оборудования.

VICE — независимый лаунчер Windows для легально установленных игр. Оптическое стекло с преломлением, шесть вкладок, английский, украинский и русский интерфейс, диагностика, рекомендации графики.

Установщик загружает VICE, проверяет SHA-256 и создаёт ярлык на рабочем столе. Windows 10/11 x64, .NET Framework 4.8. Отдельные предварительные сборки Linux и macOS доступны выше: локальное приложение с браузерным интерфейсом. Игра не входит в комплект; выбери EXE установленной игры. Настройки графики применяются в самой игре. Официальных требований GTA VI для ПК пока нет.

## Feedback and contributions

Report reproducible bugs or suggest improvements through [Issues](https://github.com/paiukden-cell/VICE-Launcher/issues/new/choose). Please include your VICE version and operating system; never upload game files, license keys, private paths or credentials. English, Ukrainian and Russian reports are welcome. Use the [website support assistant](https://sites.google.com/view/vicelauncher) for common questions.

Independent fan project; not affiliated with Rockstar Games or Apple. Official location screenshots © Rockstar Games.


GTA wordmark is fixed outline artwork made with [Pricedown Black](https://typodermicfonts.com/pricedown/); font software is not distributed. VI palm artwork supplied by the project owner. 
