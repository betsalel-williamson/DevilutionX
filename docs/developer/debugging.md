# Debugging

A debug build turns on a Lua console, debug-only command-line options and a few debug hotkeys. Build one with:

```sh
cmake -S. -Bbuild -DCMAKE_BUILD_TYPE=Debug
```

Debug builds define `_DEBUG`. Everything on this page is compiled out of release builds unless it says otherwise.

## The Lua console

Press <kbd>`</kbd> (the `OpenConsole` key action) to open the Lua console. It runs Lua in the game's sandbox. [`assets/lua/repl_prelude.lua`](../../assets/lua/repl_prelude.lua) loads the common modules into globals first, so `player`, `items`, `render` and `dev` are ready to use.

The `dev` table holds the debug commands. It has the submodules `display`, `items`, `level`, `monsters`, `player`, `quests`, `search` and `towners`. For example, `dev.player.god()` toggles god mode, and `dev.level.seed()` prints the seed of the current level. The [dev module reference](../modding/lua-api/dev.md) lists every function with its arguments; that page is generated from the code.

## Command-line options

| Option | Builds | What it does |
| --- | --- | --- |
| `+<command>` | Debug | Runs a console command when the first game loads. Several can follow each other, for example `+dev.player.god()`. Words after a `+command` that don't start with `-` join that command. |
| `-i` | Debug | Ignores the network timeout, so a paused debugger doesn't drop you from a multiplayer game. |
| `-f` | All | Shows frames per second. |
| `-n` | All | Skips the startup videos. |

`--record <#>`, `--demo <#>` and `--timedemo` record and replay demo files, which helps to reproduce a bug. The [command-line page](../client/command-line.md) lists every option.

## Hotkeys

| Key | What it does |
| --- | --- |
| <kbd>Shift</kbd> + mouse | While `dev.display.scrollView()` is on, scrolls the view with the mouse. |
| <kbd>V</kbd> | Prints information about the current debug monster. |
| <kbd>Shift</kbd>+<kbd>V</kbd> | Switches to the next debug monster. |
| <kbd>X</kbd> | Flips the `DebugToggle` variable, a general toggle for temporary debugging code. |

## Debuggers

[`tools/gdb`](../../tools/gdb/README.md) and [`tools/lldb`](../../tools/lldb/README.md) hold debugger extensions for the game's types. The repository's `.gdbinit` loads the gdb ones, which need gdb 14.1 or later: run `gdb -iex 'add-auto-load-safe-path .' build/devilutionx` from the repository root. The sanitizers are CMake options: `ASAN`, `UBSAN` and `TSAN` ([CMake options](building/cmake-options.md)). For performance problems, see [Profiling on Linux](tools/profiling-linux.md).
