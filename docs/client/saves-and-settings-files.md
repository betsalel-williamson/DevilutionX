# Saves and settings files

DevilutionX keeps three kinds of files: the game data it reads, the saves it writes, and its settings file, `diablo.ini`.

## The data folder

On most systems, saves and `diablo.ini` go in a folder for DevilutionX in your user profile:

| System | Folder |
| --- | --- |
| Windows | `%AppData%\diasurgical\devilution` |
| Linux, FreeBSD and other Unix systems | `~/.local/share/diasurgical/devilution/` |
| Linux, Flatpak | `~/.var/app/org.diasurgical.DevilutionX/data/diasurgical/devilution/` |
| macOS | `~/Library/Application Support/diasurgical/devilution` |
| iOS and iPadOS | The app's Documents folder |
| PlayStation Portable, Nintendo Wii | The game's own folder |
| Original Xbox | `E:\UDATA\devilutionx\` |

Consoles and handhelds have their own folders, which their [installation pages](install/index.md) give.

## Portable mode

When the folder you start the game from holds a `diablo.ini` that the game can write to, DevilutionX keeps its saves and settings there instead of in your user profile. To make a portable copy, for example on a USB stick, create an empty `diablo.ini` beside the program and start the game from that folder.

The `--data-dir`, `--save-dir` and `--config-dir` options set each folder for one run. [Command-line options](command-line.md) lists them.

## Where the game looks for MPQ files

The game searches these folders in order, and uses the first copy of each archive it finds:

1. The folder that holds the program.
2. The data folder above.
3. The folder `diablo.ini` is in, when it is another one.
4. On Linux and other Unix systems, `diasurgical/devilutionx/` under each folder in `XDG_DATA_DIRS`, or under `/usr/local/share/` and `/usr/share/` when that variable isn't set.
5. On Windows, the GOG.com installation of Diablo, and its `hellfire` folder.
6. The folder you started the game from.

## Save file names

| Save | Diablo | [Hellfire](../glossary/hellfire.md) | Shareware |
| --- | --- | --- | --- |
| Single-player hero | `single_0.sv` | `single_0.hsv` | `spawn_0.sv` |
| Multiplayer hero | `multi_0.sv` | `multi_0.hsv` | `share_0.sv` |
| Shared stash | `stash.sv` | `stash.hsv` | `stash_spawn.sv` |

The number counts heroes from `0`. A mod can give its saves another extension, so its heroes are kept apart from unmodded ones.

To back up your heroes, copy these files. To move them to another system, copy them into that system's data folder. Saves from the original Diablo and Hellfire for Windows load in DevilutionX.
