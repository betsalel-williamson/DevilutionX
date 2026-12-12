# Game data tables

DevilutionX reads the game's numbers from tab-separated tables in `txtdata/`, which ship in `devilutionx.mpq`. The [Hellfire](../glossary/hellfire.md) mod carries its own versions under `mods/hf/txtdata/`. A mod changes the game's data by replacing a table, or by adding rows from Lua.

| Table | What it holds |
| --- | --- |
| `txtdata/Experience.tsv` | The experience needed for each character level |
| `txtdata/classes/classdat.tsv` | The character classes, each with a folder of its own tables: attributes, animations, sounds, sprites and starting items |
| `txtdata/items/itemdat.tsv`, `unique_itemdat.tsv`, `item_prefixes.tsv`, `item_suffixes.tsv` | Base items, unique items, and the magic prefixes and suffixes |
| `txtdata/monsters/monstdat.tsv`, `unique_monstdat.tsv` | Monsters and unique monsters |
| `txtdata/missiles/misdat.tsv`, `missile_sprites.tsv` | Missiles and their sprites |
| `txtdata/spells/spelldat.tsv` | Spells |
| `txtdata/objects/objdat.tsv` | Dungeon objects |
| `txtdata/shrines/shrines.tsv` | Shrines |
| `txtdata/quests/questdat.tsv` | Quests |
| `txtdata/towners/towners.tsv`, `quest_dialog.tsv` | The people of Tristram and their quest dialogue |
| `txtdata/sound/effects.tsv` | Sound effects |
| `txtdata/text/textdat.tsv` | Spoken and written text |

## The file format

A table is plain text: one record a line, fields separated by tabs, and a header line naming the columns. A field can't contain a tab or a line break. Spreadsheet programs can edit the tables, as long as they save tabs as separators and leave quote characters and leading spaces as they are. The formal grammar and every column of every table are described in [`assets/txtdata/Readme.md`](https://github.com/diasurgical/devilutionX/blob/master/assets/txtdata/Readme.md), with more detail for classes and shrines beside their tables.

## Replacing a table

Put your version at the same path in your mod, such as `txtdata/monsters/monstdat.tsv`. The game reads the whole table from one place, chosen as [Load order and multiplayer](load-order.md) explains.

## Adding rows from Lua

To add monsters, items or classes without replacing the game's tables, load your own table from a Lua handler of the matching event:

| To add | Call | In a handler of |
| --- | --- | --- |
| Classes | `player.addClassDataFromTsv(path)` | `PlayerDataLoaded` |
| Monsters | `monsters.addMonsterDataFromTsv(path)` | `MonsterDataLoaded` |
| Unique monsters | `monsters.addUniqueMonsterDataFromTsv(path)` | `UniqueMonsterDataLoaded` |
| Items | `items.addItemDataFromTsv(path, baseMappingId)` or `items.addItemData(list, baseMappingId)` | `ItemDataLoaded` |
| Unique items | `items.addUniqueItemDataFromTsv(path, baseMappingId)` or `items.addUniqueItemData(list, baseMappingId)` | `UniqueItemDataLoaded` |

[The Lua API](lua-api/index.md) gives the arguments of each call.

## What the game does with the numbers

A table says what the numbers are; the code decides what they do. Before you change a column, read how the game uses it:

| Tables | Read |
| --- | --- |
| Classes | [Players and combat](../developer/game-systems/players-and-combat.md): life and mana, to-hit, block and damage |
| Monsters | [Monsters](../developer/game-systems/monsters.md): which levels get a type, the art budget, difficulty and drops |
| Items and affixes | [Items and shops](../developer/game-systems/items-and-shops.md): how an item is rolled from its seed, and what the shops stock |
| Spells and missiles | [Spells and missiles](../developer/game-systems/spells-and-missiles.md): mana cost, and which missile functions a row can name |
| Quests | [Quests](../developer/game-systems/quests.md): which quests a game gets, and on which level |
