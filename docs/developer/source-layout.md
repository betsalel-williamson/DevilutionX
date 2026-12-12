# Source layout

The repository's top level:

| Path | What it holds |
| --- | --- |
| `Source/` | The game's C++ code |
| `test/` | Unit tests, benchmarks and their fixtures |
| `assets/` | Files packed into `devilutionx.mpq`: fonts, UI art, data tables (`txtdata/`), Lua scripts and the built-in Lua mods |
| `mods/hf/` | The [Hellfire](../glossary/hellfire.md) mod: its manifest, data tables, art and Lua entry point |
| `Translations/` | The `.po` translation files and the `.pot` template |
| `CMake/` | CMake modules, dependency recipes and per-platform toolchains and settings |
| `3rdParty/` | Vendored and fetched third-party libraries |
| `Packaging/` | Packaging scripts and files for each platform and store |
| `android-project/`, `uwp-project/` | The Android and Xbox (UWP) app projects |
| `tools/` | Developer scripts: benchmarks, translation helpers, the source-release builder, debugger helpers |
| `docs/` | These docs, as [Merlon Docs](https://merlon-docs.github.io/merlon/) shards, and the changelog |
| `site/` | The docs site, built with Astro from `docs/` |

## Inside Source/

The original game's modules keep their original names at the top of `Source/`, such as `monster.cpp`, `missiles.cpp`, `items.cpp`, `player.cpp`, `quests.cpp`, `multi.cpp` and `msg.cpp`. DevilutionX's newer code is in subfolders:

| Folder | What it holds |
| --- | --- |
| `engine/` | Low-level engine: assets and [MPQ](../glossary/mpq.md) lookup, sprites (`load_cl2`, `load_clx`), palette, sound, path finding, random numbers, and `render/` for drawing the dungeon, sprites, text, lighting and the automap |
| `levels/` | Dungeon generation: one `drlg_l*.cpp` per dungeon type, the town, Hellfire's crypt, quest set pieces and themes |
| `DiabloUI/` | The menus outside the game: title, main menu, hero selection, multiplayer game selection, settings and credits |
| `control/`, `panels/` | The in-game control panel, chat, belt and flasks, and the character, spell and info panels |
| `controls/` | Game controller, touch and keyboard input, and the key and button mappers |
| `qol/` | Quality-of-life features: auto pick-up, item labels, the monster health bar, the experience bar, floating numbers, the stash and the visual store |
| `data/`, `tables/` | The data-table reader and the tables it fills: items, monsters, missiles, spells, objects, shrines, quests, towners, classes and text |
| `lua/` | The Lua runtime, its events and the modules mods call |
| `mods/` | Mod identity and manifests |
| `mpq/` | MPQ archive reading and writing, for game data and saves |
| `dvlnet/` | Multiplayer transports: TCP client and server, [ZeroTier](../glossary/zerotier.md) and the offline loopback |
| `storm/` | A replacement for the parts of Blizzard's Storm library the original called |
| `platform/` | Code for single platforms: Android, iOS, Switch, 3DS (`ctr`), Vita, Amiga and [SDL](../glossary/sdl.md) 1 macOS |
| `utils/` | Shared helpers: file and path utilities, INI parsing, string formatting, logging, language and screen reader support |
| `*/validation.*` | Checks on data received over the network, for items, monsters, players, portals and quests |

[Architecture](architecture/index.md) explains how these parts work together.
