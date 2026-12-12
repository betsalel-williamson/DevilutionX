# Architecture

How the parts of the game work together. Each page explains one part and points at the code that implements it; the code is the authority on the details. [How the game works](../game-systems/index.md) covers the game's own systems: levels, combat, monsters, items, spells, quests and drawing.

```mermaid
flowchart TD
  UI["Menus and panels<br/>DiabloUI/, panels/, control/"]
  Game["Game systems<br/>players, monsters, items,<br/>missiles, quests"]
  Levels["Level generation<br/>levels/"]
  Data["Data tables and Lua<br/>tables/, lua/"]
  Net["Multiplayer<br/>multi, msg, dvlnet/"]
  Engine["Engine<br/>engine/: assets, drawing, sound"]
  SDL["SDL and platform/"]
  UI --> Game
  Game --> Levels
  Game --> Data
  Game --> Net
  Levels --> Engine
  Data --> Engine
  Net --> SDL
  Engine --> SDL
```

An arrow means "uses": the game systems use level generation, the data tables and multiplayer, and everything reaches the screen, the sound card and the network through SDL.

- [Start-up and the game loop](game-loop.md)
- [Assets and archives](assets.md)
- [Settings](settings.md)
- [Data tables](data-tables.md)
- [The Lua runtime and mods](lua-and-mods.md)
- [Multiplayer networking](networking.md)
- [Saves](saves.md)
