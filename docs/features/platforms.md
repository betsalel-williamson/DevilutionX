# Platforms

DevilutionX runs on these systems. Some are built by the project's CI for each release, and others are community ports built from the same source.

| Kind | Systems |
| --- | --- |
| Desktop | Windows (x64 and x86, down to Windows XP and Windows 9x builds), Linux (x86_64, x86 and AArch64), macOS (Apple silicon and Intel, and a build for Mac OS X 10.4 Tiger), FreeBSD, NetBSD, OpenBSD, Haiku, Amiga (68k), DOS |
| Phone and tablet | Android, iOS and iPadOS |
| Console | Nintendo Switch, Nintendo 3DS, Nintendo Wii, PlayStation 4, PlayStation 5, PlayStation Vita, PlayStation Portable, original Xbox, Xbox One and Series |
| Handheld | OpenDingux devices such as the RG350 and RG99, RetroFW devices, GKD350h, Miyoo Mini, ClockworkPi GameShell |
| Browser | Emscripten builds for the web |

## What differs between platforms

- **Libraries.** Most builds use [SDL](../glossary/sdl.md) 2. A few older systems use SDL 1.2, which lacks upscaling and some other display settings. SDL 3 builds are being tested.
- **Data folder.** Each platform keeps the game data, saves and settings in its own place. [Saves and settings files](../client/saves-and-settings-files.md) lists them.
- **Multiplayer.** Some ports have only TCP, or no networking.
- **Memory.** Small devices need lighter settings, and some need the game data unpacked and shrunk with [devilutionx-mpq-tools](https://github.com/diasurgical/devilutionx-mpq-tools).

[Installing](../client/install/index.md) says how to install on each system, and [Building](../developer/building/index.md) how to build for it.
