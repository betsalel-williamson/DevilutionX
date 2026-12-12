# Command-line options

Start DevilutionX from a terminal or a shortcut with these options. `devilutionx --help` prints the list for your build.

| Option | What it does |
| --- | --- |
| `-h`, `--help` | Prints the options and exits |
| `--version` | Prints the version and exits |
| `--data-dir <folder>` | Looks for `DIABDAT.MPQ` and the other archives in this folder |
| `--save-dir <folder>` | Keeps saves in this folder |
| `--config-dir <folder>` | Keeps `diablo.ini` in this folder |
| `--lang <code>` | Shows the game in this language for this run, such as `en` or `pt_BR` |
| `-n` | Skips the start-up videos |
| `-f` | Shows the frames per second |
| `--verbose` | Logs more detail |
| `--log-to-file <path>` | Writes the log to a file instead of the terminal. Not in [SDL](../glossary/sdl.md) 1 builds |
| `--diablo` | Plays Diablo, even when [Hellfire](../glossary/hellfire.md) is present |
| `--hellfire` | Plays Hellfire |
| `--spawn` | Plays the [shareware](../glossary/shareware.md) game |
| `--vanilla` | Saves heroes without DevilutionX's extra data, such as spell hotkeys, the way the original game saved them |
| `--record <number>` | Records a demo file with this number |
| `--demo <number>` | Plays back the demo file with this number |
| `--timedemo` | Plays the demo back as fast as possible, to measure performance |

The demo options are missing from builds made with `DISABLE_DEMOMODE`. Debug builds take more options, which [Debugging](../developer/debugging.md) lists.
