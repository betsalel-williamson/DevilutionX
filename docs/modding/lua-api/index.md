# The Lua API

A mod's Lua script talks to the game through modules, which it loads with `require`. The pages below list what each module offers. They are generated from the game's source, so each name and signature is the one the code registers, and each description is the code's own.

```lua
local events = require("devilutionx.events")
local player = require("devilutionx.player")

events.GameStart.add(function()
  player.self():restoreFullLife()
end)
```

Call a function on a module with a dot, `player.self()`, and a function on an object with a colon, `player.self():restoreFullLife()`.

## The game world

- [devilutionx.events](events.md): the events a mod can react to
- [devilutionx.player](player.md): the player's hero
- [devilutionx.items](items.md): items, and adding new ones
- [devilutionx.monsters](monsters.md): monsters, and adding new ones
- [devilutionx.towners](towners.md): the people of Tristram
- [devilutionx.towns](towns.md): towns and their layout

## Sound, screen and text

- [devilutionx.audio](audio.md): sound effects
- [devilutionx.render](render.md): drawing text on the screen
- [devilutionx.floatingnumbers](floatingnumbers.md): numbers that float over the game world
- [devilutionx.system](system.md): time and text prompts
- [devilutionx.i18n](i18n.md): translating a mod's text

## Game state and testing

- [devilutionx.game](game.md): the game's state
- [devilutionx.hellfire](hellfire.md): turning [Hellfire](../../glossary/hellfire.md)'s data on, as the `hf` mod does
- [devilutionx.dev](dev.md): commands for testing, in debug builds only

Two more names need no page: `devilutionx.message` is a function that shows a line of text to the player, and `devilutionx.version` is the game's version as a string.

## When a description is missing

A row with an empty description is a function the code registers without describing it. Its signature still says what it takes. Adding the description in the code fills the row the next time the pages are generated.
