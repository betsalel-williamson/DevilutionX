# Saves

Saves are written by `Source/pfile.cpp` and `Source/loadsave.cpp`. Each save is an [MPQ](../../glossary/mpq.md) archive, written with `mpq/mpq_writer.cpp`, or a folder when the build has `UNPACKED_SAVES`.

## What a save holds

| File in the save | Written by | Holds |
| --- | --- | --- |
| `hero` | `pfile_write_hero` | The hero, packed by `PackPlayer` in `pack.cpp` into the original game's layout |
| `game` and one file per level | `SaveGameData` in `loadsave.cpp` | A single-player game in progress: the current level, quests, and the state of each level visited |
| `hotkeys`, `heroitems` | `SaveHotkeys`, `SaveHeroItems` | DevilutionX's own additions: spell hotkeys and item data the original layout can't hold. `--vanilla` leaves them out |

The shared stash is a save of its own, `stash.sv` or the mod's extension (`qol/stash.cpp`).

## Names and editions

`GetSavePath` names a save by edition and mode: `single_`, `multi_`, `spawn_` or `share_`, then the hero's number, then the extension. The extension is `sv`, unless an active mod's manifest sets `saveExtension`, as [Hellfire](../../glossary/hellfire.md)'s sets `hsv`. `gbIsHellfireSaveGame` records which edition a game was saved in, because Hellfire's item and level data differ.

## Compatibility

`loadsave.cpp` reads games saved by the original Diablo and Hellfire. A saved game starts with a four-letter marker: `RETL` for Diablo, `HELF` for Hellfire, and `SHAR` and `SHLF` for the [shareware](../../glossary/shareware.md) game played as Diablo and as Hellfire. Loading checks the marker against the edition being played.
