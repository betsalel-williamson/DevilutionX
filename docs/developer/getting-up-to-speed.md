# Getting up to speed

A first afternoon with the DevilutionX code. Read it in order: each step names the files to open and what to look for, and links the page that explains that part in depth.

## 1. Build it and run it

Follow [Building](building/index.md) for your system, then start the game with the shareware or full game data ([Getting the game data](../client/game-data.md)). Start it with `--verbose` to see what it loads. A [debug build](debugging.md) adds a Lua console whose commands let you jump to a level (`dev.level.warp.dungeon(5)`), spawn an item (`dev.items.spawn`) or print a level's seed (`dev.level.seed()`) while you read the code behind it.

## 2. Find your way around the tree

[Source layout](source-layout.md) maps the folders. The rule of thumb: the original game's modules keep their old names at the top of `Source/` (`player.cpp`, `monster.cpp`, `items.cpp`, `missiles.cpp`, `quests.cpp`), and DevilutionX's own code lives in subfolders (`engine/`, `levels/`, `DiabloUI/`, `qol/`, `lua/`).

## 3. Follow one tick

Everything the game does happens in a 50 ms [tick](../glossary/tick.md). Open `Source/diablo.cpp` and read `GameLogic`: it processes the players, then in the dungeon the monsters, objects, missiles, items, lights and vision, or in town the [towners](../glossary/towner.md), items and missiles. Then `DrawAndBlit` in `Source/engine/render/scrollrt.cpp` draws the frame. [Start-up and the game loop](architecture/game-loop.md) has the whole loop.

## 4. Read one system end to end

Pick the system closest to what you want to change, and read its page in [How the game works](game-systems/index.md). Each page names the entry points, the state they keep, and the [data tables](../glossary/data-table.md) that feed them. A good first one is [Players and combat](game-systems/players-and-combat.md), because `PlrHitMonst` in `Source/player.cpp` touches classes, items, monsters and the random number generator in under a hundred lines.

## 5. Learn the three rules that surprise newcomers

- **The original's behaviour is the specification.** DevilutionX keeps the original's rules. It fixes an original bug only when the fix doesn't change the game as it was meant to play, and a [BUGFIX comment](../glossary/bugfix-comment.md) marks each known one, fixed or not. [Faithful to the original](../features/faithful-to-the-original.md) explains the rule.
- **The random number generator is shared state.** Levels, items and monster decisions all draw from seeded generators, and multiplayer games stay in step only because every client draws the same numbers in the same order. Adding or removing a draw changes what every later draw returns. [Dungeon levels](game-systems/dungeon-levels.md) and [Items and shops](game-systems/items-and-shops.md) show where the seeds come from.
- **Content is data.** Classes, monsters, items, affixes, spells, missiles and quests are tab-separated tables in `assets/txtdata/`, read at start-up ([Data tables](architecture/data-tables.md)). Change the table before you change the code.

## 6. Make a small change

Good first changes are a typo in game text, a data-table fix, or a quality-of-life option in `Source/qol/`. [Contributing](contributing.md) says how to send it, [Testing](testing.md) how to test it, and [Code style](code-style.md) how to format it.
