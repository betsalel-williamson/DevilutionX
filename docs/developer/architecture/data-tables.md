# Data tables

The game's numbers come from tab-separated tables under `txtdata/`, rather than from arrays in the code as in the original. [Game data tables](../../client/modding/data-tables.md) lists the tables from a modder's side.

## Reading a table

`DataFile` in `Source/data/file.hpp` loads a table through the [asset lookup](assets.md), so a mod's copy wins over the game's. `DataFile::load` returns an error to handle, and `loadOrDie` stops the game with a message naming the file and the problem. Record and field iterators (`Source/data/iterators.hpp`) walk the table, and the parser and value readers turn fields into numbers, enums and flag lists.

## Where each table goes

Each table has a loader in `Source/tables/` or beside the code that uses it, such as `LoadMonsterData` in `tables/monstdat.cpp` and `LoadItemData` in `tables/itemdat.cpp`. `DiabloMain` calls the loaders at start-up, and `LuaReloadActiveMods` calls them again after mods change, so a mod's tables replace the old data.

## Lua events between tables

Loaders fire Lua events after their table is read, such as `MonsterDataLoaded` and `ItemDataLoaded`. A mod's handler can then add its own rows with calls such as `monsters.addMonsterDataFromTsv`, before the game uses the data.

## Format

The format and every column are described in `assets/txtdata/Readme.md`, with more for classes and shrines in `assets/txtdata/classes/README.md` and `assets/txtdata/shrines/README.md`. A test, `test/data_file_test.cpp`, checks the reader against fixtures.
