# Quests

Each quest is a row of `assets/txtdata/quests/questdat.tsv`, read by `Source/tables/questdat.cpp`. The columns give the dungeon level the quest appears on in single player (`qdlvl`) and in multiplayer (`qdmultlvl`, -1 when it never appears there), the set level it uses if any (`qslvl`), its order in the quest log, whether it is single-player only, its opening text and its name. A quest's state in a game is a `Quest`, and its progress a `quest_state`, both in `Source/tables/questdat.hpp`: not available, waiting to start, active, or done.

## Which quests a game gets

`InitQuests` in `Source/quests.cpp` runs at the start of each game:

```mermaid
flowchart TD
  A["New game"] --> S{"Shareware?"}
  S -- "yes" --> N["No quests"]
  S -- "no" --> M{"Multiplayer, without<br/>Full quests?"}
  M -- "yes" --> MP["Multiplayer quests<br/>on their qdmultlvl"]
  M -- "no" --> SP["Every quest<br/>on its qdlvl"]
  SP --> R{"Randomize Quests on?"}
  R -- "yes" --> D["Drop one quest<br/>from each group"]
  R -- "no" --> K["Keep them all"]
```

1. In single player, every quest starts waiting on its `qdlvl`. In multiplayer, only quests that are not single-player only do, on their `qdmultlvl`. The *Full quests in Multiplayer* setting makes a multiplayer game use the single-player quests (`UseMultiplayerQuests` in `Source/tables/questdat.cpp`).
2. With the *Randomize Quests* setting on, which is the default, a single-player game drops one quest from each of these groups (`InitialiseQuestPools`), choosing with the seed of level 15, so the game seed decides which quests a game gets:

   | Group | Quests |
   | --- | --- |
   | 1 | The Curse of King Leoric, Poisoned Water Supply |
   | 2 | The Butcher, Ogden's Sign, Gharbad the Weak |
   | 3 | Halls of the Blind, The Magic Rock, Valor |
   | 4 | Black Mushroom, Zhar the Mad, Anvil of Fury |
   | 5 | Lachdanan, Warlord of Blood |

3. The shareware game has no quests.

The original game always randomized; DevilutionX keeps that as the default and adds the setting. `InitialiseQuestPools` also reproduces an original bug for one particular seed, so that the same game seed gives the same quests as in the original.

## Progress

A quest moves forward when something happens in the world: a [towner](../../glossary/towner.md) is spoken to (`Source/towners.cpp`), a quest monster dies (`CheckQuestKill`), an item is picked up or used, or the player reaches a place (`CheckQuests`, run each tick). Each quest keeps its own counters in `_qvar1` and `_qvar2`, whose meaning differs per quest. In multiplayer, quest changes are sent to the other players as messages (`NetSendCmdQuest`).

The dungeon generators lay out each active quest's set piece, such as the Butcher's room or Ogden's sign room, through `DRLG_CheckQuests` in `Source/levels/drlg_quests.cpp`. [Hellfire](../../glossary/hellfire.md) adds eight quests, tied to its new levels and townsfolk.
