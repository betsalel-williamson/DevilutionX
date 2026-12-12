# Lua sandbox

The **Lua sandbox** is the restricted Lua 5.4 environment that [mods](mod.md) and the debug console run in. It offers Lua's basic functions and the `string`, `table`, `math`, `utf8` and `coroutine` libraries, plus `os.date`, `os.time` and `os.difftime`, but no access to files or the rest of `os`. It also offers the game's own modules through `require('devilutionx.<name>')`. [Lua API](../modding/lua-api/index.md) lists the modules.
