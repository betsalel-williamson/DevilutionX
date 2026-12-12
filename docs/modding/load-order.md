# Load order and multiplayer

## Load order

Mods load in the order of the `[Mods]` section of `diablo.ini`, which is the order the Mods settings show. Each time the list changes, the game unloads every mod and loads the list again:

1. Mods named in another mod's `requires` move ahead of the mod that needs them.
2. Each mod's archive is opened, and its folder, if it has one, is added to the places the game reads files from. Loose files in any mod folder win over every archive. When two mod archives hold the same file, the later mod's wins; when two mod folders hold the same file, the earlier mod's wins.
3. Each mod's `init.lua` runs, in order.
4. The game reloads its sounds and data tables, so mods' tables and Lua additions take effect.
5. The `LoadModsComplete` event fires.

Which copy of a file the game uses, when more than one place has it:

```mermaid
flowchart TD
  A["The game asks for a file"] --> L{"In a mod folder?"}
  L -- "yes" --> L1["The earliest mod<br/>in the list wins"]
  L -- "no" --> R{"In a mod archive?"}
  R -- "yes" --> R1["The latest mod<br/>in the list wins"]
  R -- "no" --> G["The game's own files"]
```

## Multiplayer

A release build refuses to open a multiplayer game while any loose file overrides a Lua script (`.lua`), a [data table](../glossary/data-table.md) (`.tsv`) or level data (`.sol`), whether in a mod folder or loose in the data folder. Every folder mod has an `init.lua`, so a mod meant for multiplayer must be packed as an archive. Debug builds skip this check.

All players in a game should have the same mods on. A mod that changes game data or behaviour on one player's machine and not another's makes their games disagree.
