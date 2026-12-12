# Start-up and the game loop

`DiabloMain` in `Source/diablo.cpp` runs the program from start to finish.

## Start-up

```mermaid
flowchart TD
  A["Parse the command line"] --> B["Open devilutionx.mpq<br/>and read diablo.ini"]
  B --> C["Start SDL, then Lua<br/>and the active mods"]
  C --> D["Open the game data<br/>and read the data tables"]
  D --> E["Main menu"]
  E --> F["RunGameLoop"]
```

1. Parse the command line (`DiabloParseFlags`), and register the keyboard and controller actions (`InitKeymapActions`, `InitPadmapActions`).
2. Open the core archives, `devilutionx.mpq` and `fonts.mpq` (`LoadCoreArchives`), so the settings and the language can be read.
3. Read `diablo.ini` (`LoadOptions`), which also discovers the mods on disk.
4. Open the voice pack for the chosen language (`LoadLanguageArchive`), then start [SDL](../../glossary/sdl.md) and open the window (`ApplicationInit`).
5. Check that the core archives are the version this build expects (`CheckArchivesUpToDate`), then start Lua (`LuaInitialize`), which loads the active mods.
6. Open the game's own archives (`LoadGameArchives`) and read the data tables: text, classes, spells, missiles, monsters, items, objects, shrines and quests.
7. Choose the edition (`DiabloInit`), show the splash screens (`DiabloSplash`), and enter the main menu (`mainmenu_loop`).

## The game loop

Starting a game calls `RunGameLoop`. Each pass of its loop:

1. Handles the window and input events SDL has queued.
2. Asks whether a game tick is due (`nthread_has_500ms_passed`). When none is, it only processes input and network packets, and redraws.
3. When a tick is due, runs `game_loop`, which runs `GameLogic`: players, then monsters, objects, missiles, items, lights and vision in the dungeon, or towners, items and missiles in town.
4. Draws the frame (`DrawAndBlit`).

```mermaid
flowchart TD
  E["Handle SDL events"] --> T{"Is a tick due?"}
  T -- "yes" --> L["GameLogic: players, monsters,<br/>objects, missiles, items"]
  T -- "no" --> I["Process input and<br/>network packets"]
  L --> D["DrawAndBlit: draw the frame"]
  I --> D
  D --> E
```

A tick is 50 ms by default: the game runs 20 logic ticks a second, as the original did, however fast it draws. The `Speed` setting in `[Game]`, and a multiplayer game's speed, change the tick length (`gnTickDelay`).

## Ending

When the loop ends, a multiplayer hero and the stash are saved, the game's state is freed (`FreeGame`), and the ending plays if Diablo was defeated. Leaving the main menu calls `DiabloDeinit`.
