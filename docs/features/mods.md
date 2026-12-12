# Mods

A mod changes the game without changing its code. DevilutionX loads mods from the game's data folder and lets the player turn each one on or off in the settings menu, under Mods.

## What a mod can change

- **Game data.** Monsters, items, spells, missiles, quests, shrines, classes, sounds and text come from tab-separated tables. A mod can replace a table or add rows to it.
- **Art, sound and levels.** A mod can replace any file in the game's archives with its own copy of the same path.
- **Behaviour, through Lua.** A mod can run a Lua script that reacts to events in the game and calls the game's Lua API, for example to show damage numbers or change what a store does.

## How mods are packaged

- **A folder** under `mods/` in the data folder, holding files at the paths they replace. A folder mod is found when it has a script at `lua/mods/<name>/init.lua`.
- **An archive**, `mods/<name>.mpq`, holding the same files.

An archive can carry a `manifest.ini` that names the mod, describes it, lists the mods it needs, and declares which earlier releases' saves it can load. [Hellfire](../glossary/hellfire.md) itself is a mod of this kind, `hf`.

## Mods that come with the game

| Mod | What it does |
| --- | --- |
| `hf` | Hellfire, when the Hellfire data is present |
| `clock` | Shows the time in the corner of the screen |
| `adria_refills_mana` | Adria, the witch, refills the hero's mana when her store opens |
| `Floating Numbers - Damage` | Shows damage numbers when monsters and players take damage |
| `Floating Numbers - XP` | Shows the experience the hero gains |

## Rules

- **Load order.** Mods load in the order the settings list them, and a mod's files win over the game's own. When two mods hold the same file, the order decides which one the game uses. A mod that names another in its manifest's `requires` loads after it.
- **Saves.** A mod can give its saves their own file extension, so its heroes never mix with unmodded ones.
- **Multiplayer.** Mods that change game logic go into multiplayer only as archives. A release build refuses to start a multiplayer game while loose files override Lua scripts, data tables or level data, which every folder mod does with its `init.lua`. All players in a game need the same mods.

[Making mods](../client/modding/index.md) says how to write one, and [the Lua API](../client/lua-api/index.md) lists what scripts can call.
