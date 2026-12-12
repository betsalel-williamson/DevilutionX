# Getting the game data

DevilutionX is the game's engine, not its art, music or voices. It plays the data files from a copy of the game, which are [MPQ](../glossary/mpq.md) archives.

| File | Where it comes from | Needed for |
| --- | --- | --- |
| `DIABDAT.MPQ` | The Diablo CD, or a Diablo installation such as the one sold by [GOG.com](https://www.gog.com/game/diablo) | Diablo, and [Hellfire](../glossary/hellfire.md) |
| `hellfire.mpq`, `hfmonk.mpq`, `hfmusic.mpq`, `hfvoice.mpq` | The Hellfire CD, or the GOG installation, which includes Hellfire | Hellfire |
| `spawn.mpq` | The [shareware game](https://github.com/diasurgical/devilutionx-assets/releases/latest/download/spawn.mpq), free | The [shareware](../glossary/shareware.md) game, in place of `DIABDAT.MPQ` |
| `devilutionx.mpq` | Comes with DevilutionX | Every edition: DevilutionX's own fonts, art and data |
| `fonts.mpq` | [DevilutionX assets](https://github.com/diasurgical/devilutionx-assets/releases/latest/download/fonts.mpq) | Chinese, Japanese and Korean text |
| `pl.mpq`, `ru.mpq` | [DevilutionX assets](https://github.com/diasurgical/devilutionx-assets/releases/latest) | Polish or Russian voices |

## Getting the files out of the GOG installer

The GOG.com version installs the MPQ files into its game folder. On Windows, DevilutionX finds a GOG installation of Diablo by itself, so you don't need to copy anything. On other systems, install the GOG version, or unpack its installer with a tool such as [innoextract](https://constexpr.org/innoextract/), and copy the MPQ files from it.

## Where to put the files

Put the MPQ files in the folder that holds the DevilutionX program, or in the data folder that DevilutionX uses on your system. [Installing](install/index.md) gives the folder for each system, and [Saves and settings files](saves-and-settings-files.md) explains how the game searches for them.

File names are matched as written: the game looks for `DIABDAT.MPQ` in capitals, as on the CD, and then for `diabdat.mpq`. On systems whose file names are case-sensitive, keep one of those two spellings.
