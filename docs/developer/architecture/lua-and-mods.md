# The Lua runtime and mods

The Lua runtime is in `Source/lua/`, built on Lua 5.4 through the [sol2](https://github.com/ThePhD/sol2) bindings.

## Start-up and reloading

`LuaInitialize` in `lua_global.cpp` creates the Lua state, registers the game's modules as packages (`commonPackages`), and then calls `LuaReloadActiveMods`. That function runs again whenever a mod is turned on or off:

1. Load the events table from `assets/lua/devilutionx/events.lua`.
2. Unload every mod archive, then load the active mods' archives and folders (`LoadModArchives` in `engine/assets.cpp`), ordering them so each mod's `requires` load first.
3. Run each active mod's `lua/mods/<name>/init.lua` in its own sandbox.
4. Call the handlers registered with `AddModsChangedHandler`, reload sounds, and reload every data table.
5. Fire `LoadModsComplete`.

```mermaid
flowchart TD
  A["LuaInitialize"] --> B["LuaReloadActiveMods"]
  C["A mod is turned<br/>on or off"] --> B
  B --> D["Load the active mods'<br/>archives and folders"]
  D --> E["Run each mod's init.lua<br/>in its own sandbox"]
  E --> F["Reload sounds<br/>and data tables"]
  F --> G["Fire LoadModsComplete"]
```

## The sandbox

`CreateLuaSandbox` gives each mod an environment with only safe globals: the basic functions, the `string`, `table`, `math`, `utf8` and `coroutine` libraries, three time functions from `os`, `print`, and a `require` that loads from the game's assets. The `debug` library is there in debug builds only.

## Modules and their docs

Each module in `lua/modules/` builds a table or a usertype. Members are registered with the `LuaSetDoc*` helpers in `lua/metadoc.hpp`, which store a signature and a description beside each member. The in-game console uses them for completion, and `site/scripts/generate-reference.mjs` reads the same calls to write the [Lua API pages](../../modding/lua-api/index.md). A member registered without a description shows an empty row there.

## Events

`lua_event.cpp` has one function per event, such as `lua::GameStart()` and `lua::MonsterDataLoaded()`, which the game calls at that moment. Each calls the event's `trigger` in the events table. Cancellable events return whether a handler asked to stop the game's default behaviour.

## Mod identity

`Source/mods/mod_identity.cpp` records each loaded archive mod's SHA-256 and parsed `manifest.ini` in `ActiveModIdentifiers`. Built-in mods, which resolve from the core archives, are recorded as trusted with a zero hash. `GetGameId` in `diablo.cpp` uses the list to label multiplayer games with a mod's `programId`, or as modded.

## The console

Debug builds have a Lua console, opened in game, which runs code in a sandbox with the `devilutionx.dev` module (`lua/repl.cpp`, `panels/console.cpp`).
