# Your first mod

This mod shows a message when a game starts. It takes one file.

1. Find the data folder, which [Saves and settings files](../client/saves-and-settings-files.md) locates for your system.
2. In it, create the folder `mods/hello/lua/mods/hello/`.
3. In that folder, create `init.lua`:

   ```lua
   local events = require("devilutionx.events")
   local message = require("devilutionx.message")

   events.GameStart.add(function()
     message("Hello from my first mod")
   end)
   ```

4. Start the game, open the settings menu, and turn on **hello** under **Mods**.
5. Start a game. The message appears in red over the play area.

## How the game finds it

At start-up, the game looks in the data folder's `mods/` for folders that have a script at `lua/mods/<folder name>/init.lua`, and for archives named `<name>.mpq`. It adds a switch to the Mods settings for each one it finds, and removes the switch when the mod is gone. When a mod is on, the game runs its `init.lua` every time the mods are loaded.

## What a script can use

A mod's script runs in a sandbox. It has Lua's `string`, `table`, `math`, `utf8` and `coroutine` libraries, the basic functions such as `pairs` and `pcall`, and `os.date`, `os.time` and `os.difftime`. It has no access to files or to the rest of `os`. `require` loads the game's modules, listed in [the Lua API](lua-api/index.md), and other Lua files in the game's archives and in mods, by their path under `lua/` with dots for slashes.

## Replacing files

Any other file in the mod's folder replaces the game's file at the same path. For example, `mods/hello/txtdata/monsters/monstdat.tsv` replaces the monster table. [Game data tables](data-tables.md) lists the tables.

## Sharing it

Pack the folder's contents into `hello.mpq` with an [MPQ](../glossary/mpq.md) tool such as [smpq](https://launchpad.net/smpq), and add a [manifest](manifest.md) to name and describe it. Players copy the archive into their `mods/` folder.
