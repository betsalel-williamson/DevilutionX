# Dungeon levels

The game has 17 levels in Diablo, and 25 with [Hellfire](../../glossary/hellfire.md): the town, then four levels of each dungeon type. `GetLevelType` in `Source/levels/gendung.cpp` maps a level number to its type:

| Levels | Type | Generator |
| --- | --- | --- |
| 0 | Town | `CreateTown`, `Source/levels/town.cpp` |
| 1 to 4 | Cathedral | `CreateL5Dungeon`, `Source/levels/drlg_l1.cpp` |
| 5 to 8 | Catacombs | `CreateL2Dungeon`, `Source/levels/drlg_l2.cpp` |
| 9 to 12 | Caves | `CreateL3Dungeon`, `Source/levels/drlg_l3.cpp` |
| 13 to 16 | Hell | `CreateL4Dungeon`, `Source/levels/drlg_l4.cpp` |
| 17 to 20 | Nest (Hellfire) | `CreateL3Dungeon`, as the caves |
| 21 to 24 | Crypt (Hellfire) | `CreateL5Dungeon`, as the cathedral, with `Source/levels/crypt.cpp` |

Quest levels that are not part of the stairs down, such as King Leoric's tomb, are *set levels* (`_setlevels` in `Source/levels/gendung_defs.hpp`), loaded from fixed maps by `Source/levels/setmaps.cpp`.

## Seeds

A level is generated from a seed, so the same seed always gives the same level. When a game starts, `NetInit` in `Source/multi.cpp` fills `DungeonSeeds`, one seed per level, from a `xoshiro128plusplus` generator seeded with the game's seed. Every player in a multiplayer game gets the same game seed, so they all build the same levels. The town's seed is then replaced with a fresh random one, which the code comments as divorcing the shops from the game seed.

```mermaid
flowchart TD
  G["Game seed<br/>shared by every player"] --> X["xoshiro128++"]
  X --> S["DungeonSeeds:<br/>one seed per level"]
  S --> C["CreateLevel"]
  C --> D["CreateDungeon picks<br/>the generator for the type"]
  D --> L["Lay out a 40 × 40 map,<br/>add quest set pieces"]
  L --> E["Expand to the<br/>112 × 112 level grids"]
```

`CreateLevel` in `Source/diablo.cpp` calls `CreateDungeon` with `DungeonSeeds[currlevel]`, and `CreateDungeon` dispatches on the level type as in the table. The generator is the [DRLG](../../glossary/drlg.md): it lays out rooms and corridors on a grid of 40 × 40 tiles (`dungeon`, `DMAXX` by `DMAXY`), places quest set pieces from `Source/levels/drlg_quests.cpp`, and then expands each tile into a 2 × 2 block of the 112 × 112 grids the rest of the game uses (`MAXDUNX` by `MAXDUNY`, which include a 16-tile border).

The debug command `dev.level.seed()` prints a level's seed, and `dev.level.reset(n, seed)` rebuilds a level from a given one.

## The level grids

`Source/levels/dun_tile_data.hpp` declares the grids that hold a level's state, one cell per tile:

| Grid | Holds |
| --- | --- |
| `dPiece` | The floor or wall piece drawn on the tile |
| `dFlags` | Flags such as lit, visible, explored, or holding a missile |
| `dLight` | The light level, from fully lit to dark |
| `dPlayer`, `dMonster` | The player or monster on the tile, as its index plus one, and negative while it is still moving onto the tile |
| `dObject`, `dCorpse` | The object (door, chest, shrine) or corpse on the tile |
| `dTransVal` | The transparency region, which decides which walls fade when the player is behind them |

`dItem`, in `Source/items.h`, holds the item on each tile the same way.

## Entering a level

`LoadGameLevel` in `Source/diablo.cpp` loads a set level with `LoadGameLevelSetLevel`, or builds a standard one with `LoadGameLevelStandardLevel`, which calls `CreateLevel` and then `LoadGameLevelDungeon` to fill it. On the first visit, and on every visit in a multiplayer game, it places objects, monsters, items and theme rooms afresh from the level's seed. A multiplayer game then applies the level's [delta](../../glossary/level-delta.md), the record of what players have already changed there, such as monsters killed or chests opened (`DeltaLoadLevel` in `Source/msg.cpp`). In single player, a level the hero has visited before is instead loaded from the saved state of that level (`LoadLevel` in `Source/loadsave.cpp`).

```mermaid
flowchart TD
  A["Enter a level"] --> B{"First visit, or<br/>a multiplayer game?"}
  B -- "yes" --> C["Place objects, monsters,<br/>items and theme rooms<br/>from the seed"]
  C --> M{"Multiplayer?"}
  M -- "yes" --> D["Apply the level delta:<br/>what players changed"]
  M -- "no" --> P["Play"]
  D --> P
  B -- "no" --> F["Load the saved level"]
  F --> P
```
