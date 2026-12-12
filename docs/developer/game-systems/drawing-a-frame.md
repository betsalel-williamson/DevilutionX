# Drawing a frame

The game draws in 8-bit colour, as the original did: every frame is drawn into `PalSurface` (`Source/engine/dx.cpp`), a buffer of 256-colour palette indices, and only at the end converted to the screen's format and shown (`RenderPresent`). Lighting, fades and colour cycling all work by changing palette indices or the palette, not by blending colours.

## From the top

`DrawAndBlit` in `Source/engine/render/scrollrt.cpp` draws each frame:

```mermaid
flowchart TD
  F["DrawAndBlit"] --> V["DrawView"]
  V --> G["DrawGame"]
  G --> FL["DrawFloor:<br/>every floor tile"]
  G --> TC["DrawTileContent: walls,<br/>objects, monsters, players"]
  V --> O["Overlays and<br/>open panels"]
  F --> P["Control panel, flasks,<br/>belt: changed parts only"]
  F --> X["Experience bar"]
```

1. `DrawView` draws the game world (`DrawGame`) and the automap if it is open, then everything that sits over the world: item labels, the monster health bar and floating numbers from `Source/qol/`, the open side panels (inventory, character, spell book, quest log, stash, stores), messages and menus, and the upper half of the flasks.
2. `DrawAndBlit` then draws the control panel, the lower flasks, the belt and the buttons, but only the parts that have changed since the last frame, unless the screen is wider than the control panel.
3. The experience bar, and the optional life and mana numbers and floating info box, are drawn last.

## The world

The dungeon is drawn in two passes over the visible tiles, in `DrawGame`:

1. `DrawFloor` draws every floor tile.
2. `DrawTileContent` walks the tiles from back to front and draws, for each one, the walls (`DrawDungeon` and `DrawCell`), then the objects, items, corpses, monsters, players and missiles on it. Drawing back to front is what puts a monster in front of a wall behind it and behind a wall in front of it. Walls in the player's transparency region (`dTransVal`) are drawn see-through when the player is behind them.

Sprites are in the CL2 and CLX formats, compressed run-length images read by `Source/engine/load_cl2.hpp` and `load_clx.hpp` and drawn by `Source/engine/render/clx_render.cpp`. Dungeon tiles are drawn by `Source/engine/render/dun_render.cpp`.

## Light and vision

Each light source, such as the player, a torch or a fireball, lights the tiles around it each tick: `ProcessLightList` in `Source/lighting.cpp` calls `DoLighting`, which writes a light level from 0 (fully lit) to 15 (dark) into `dLight`. When a tile is drawn, its light level picks one of 16 light tables (`LightTables`, `Source/engine/light_tables.hpp`), each of which maps the 256 palette indices to darker ones. That is the whole of the lighting: a lookup per pixel.

Vision is separate: `ProcessVisionList` marks which tiles each player can see and has explored (`DoVision`), which decides what monsters are shown and what the automap reveals.
