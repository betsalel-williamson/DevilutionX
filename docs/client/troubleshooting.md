# Troubleshooting

## "Unable to open main data archive"

The game found neither `DIABDAT.MPQ` nor `spawn.mpq`. Copy one of them into the program's folder or the data folder. [Getting the game data](game-data.md) says where they come from, and [Saves and settings files](saves-and-settings-files.md) lists the folders the game searches. On case-sensitive systems, name the file `DIABDAT.MPQ` or `diabdat.mpq`.

To see which folders your build searches, start it with `--verbose`: it logs the paths it uses.

## "Unable to write to location"

The game can't write to its data folder, so it can't save heroes or settings. Make the folder writable, or choose another with `--save-dir` and `--config-dir`.

## Hellfire isn't offered

The game offers [Hellfire](../glossary/hellfire.md) only when it finds `hellfire.mpq`. Copy all four Hellfire archives beside `DIABDAT.MPQ`. If you once chose Diablo at the start-up question, turn on the `hf` mod in the settings menu, under Mods, or start with `--hellfire`.

## Chinese, Japanese or Korean are missing from the languages

Those languages need `fonts.mpq`. Download it from the [DevilutionX assets](https://github.com/diasurgical/devilutionx-assets/releases/latest/download/fonts.mpq) and copy it beside the other archives.

## The game runs slowly on a small device

Lower the resolution to 640 × 480 in the `[Graphics]` section of `diablo.ini`, and turn off Per-pixel Lighting and Color Cycling. Each [platform guide](platforms/index.md) has tips for its hardware.

## Reporting a bug

Report bugs on the project's [issue tracker](https://github.com/diasurgical/devilutionX/issues). Say which version you run (`devilutionx --version`), on which system, and how to make the bug happen. A log written with `--verbose --log-to-file log.txt` helps.
