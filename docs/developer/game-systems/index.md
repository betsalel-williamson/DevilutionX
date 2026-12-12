# How the game works

The game's own systems, as the code implements them: how levels are made, how a hit lands, how monsters choose what to do, where items and shop stock come from, how a spell becomes missiles, how quests are chosen, and how a frame is drawn. Each page names the functions to read and the [data tables](../../glossary/data-table.md) that feed them. The code is the authority: when a page and the code disagree, the code wins and the page needs fixing.

```mermaid
flowchart TD
  Seed["Game seed"] --> Levels["Dungeon levels"]
  Levels --> Monsters["Monsters"]
  Levels --> Items["Items and shops"]
  Players["Players and combat"] --> Spells["Spells and missiles"]
  Players --> Monsters
  Spells --> Monsters
  Monsters --> Items
  Quests["Quests"] --> Levels
  Quests --> Monsters
```

How the systems feed each other: the game seed makes the levels, the levels place monsters and items, players and their spells fight monsters, monsters drop items, and quests add set pieces and monsters to levels.

[Architecture](../architecture/index.md) covers the engine around these systems: start-up, assets, settings, Lua, networking and saves.

## Contents

- [Dungeon levels](dungeon-levels.md)
- [Players and combat](players-and-combat.md)
- [Monsters](monsters.md)
- [Items and shops](items-and-shops.md)
- [Spells and missiles](spells-and-missiles.md)
- [Quests](quests.md)
- [Drawing a frame](drawing-a-frame.md)
