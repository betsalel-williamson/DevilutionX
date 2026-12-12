# Assets and archives

Every file the game reads, from sprites to data tables to Lua scripts, is found by one lookup in `Source/engine/assets.cpp`. A file is named by its path inside an archive, such as `txtdata\monsters\monstdat.tsv`.

## Where a file comes from

The lookup tries these places in order and takes the first match:

1. **Loose override folders** (`OverridePaths`): each active mod's folder under `mods/` in the data folder and beside the program, in load order, and then the data folder itself. Among loose folders, the mod loaded *first* wins, the opposite of archives.
2. **Open archives** (`MpqArchives`), from the highest priority to the lowest. Mod archives get priorities from 10000 up, in load order, so a later mod's archive wins over an earlier one's, and every mod wins over the game's own archives.
3. **The assets folder** beside the program, in builds that ship `assets/` loose rather than packed in `devilutionx.mpq`.

```mermaid
flowchart TD
  R["The game asks for a file"] --> O{"In a mod's loose folder,<br/>or the data folder?"}
  O -- "yes" --> U["Use it"]
  O -- "no" --> M{"In an open archive?<br/>Mods first, then the game's"}
  M -- "yes" --> U
  M -- "no" --> A{"In assets/<br/>beside the program?"}
  A -- "yes" --> U
  A -- "no" --> X["Not found"]
```

## The archives

| Archive | Opened by | Holds |
| --- | --- | --- |
| `devilutionx.mpq` | `LoadCoreArchives` | DevilutionX's own art, fonts, data tables and Lua scripts, packed from `assets/` |
| `fonts.mpq` | `LoadCoreArchives` | Extra fonts for Chinese, Japanese and Korean |
| `<lang>.mpq` | `LoadLanguageArchive` | A voice pack for the chosen language, such as `pl.mpq` |
| `DIABDAT.MPQ` or `spawn.mpq` | `LoadGameArchives` | The original game's data |
| `hellfire.mpq`, `hfmonk.mpq`, `hfmusic.mpq`, `hfvoice.mpq` | The `hf` mod | [Hellfire](../../glossary/hellfire.md)'s data |
| `mods/<name>.mpq` | `LoadModArchives` | A mod's files |

`GetMPQSearchPaths` lists the folders an archive is searched in. [Saves and settings files](../../client/saves-and-settings-files.md) gives that list from the player's side.

## Unpacked builds

A build with `UNPACKED_MPQS` reads the game data from folders unpacked and converted by [devilutionx-mpq-tools](https://github.com/diasurgical/devilutionx-mpq-tools), for devices too small to read [MPQ](../../glossary/mpq.md) archives quickly. Such builds don't use loose override folders.

## Integrity in multiplayer

`HasLooseLogicAssets` reports whether any override folder holds a `.lua`, `.tsv` or `.sol` file. A release build refuses multiplayer while one does (`InitMultiPlayerMenu` in `Source/menu.cpp`), because those files change game logic without changing any archive's identity.
