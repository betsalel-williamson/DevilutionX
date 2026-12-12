# Settings

Most settings are in the game's settings menu, which the main menu and the in-game menu both open. Every setting is also a line in `diablo.ini`, a text file in the data folder that [Saves and settings files](../saves-and-settings-files.md) locates. Some settings are only in the file.

## Editing diablo.ini

1. Close the game. It writes `diablo.ini` when it exits, so changes made while it runs are lost.
2. Open `diablo.ini` in a text editor. Each setting is a `Key=value` line under a `[Section]` heading.
3. Change the value and save the file. A switch takes `1` for on and `0` for off. A list setting takes the number the tables below give for each choice.

A key that is missing takes its default. To reset every setting, delete `diablo.ini`.

## The settings, by section

The tables below are generated from the game's source, so they list every setting the code declares, with its key, the label the menu shows, its default and its values.

- [Game mode settings](gamemode.md), in `[GameMode]`
- [Start-up settings](startup.md), in `[StartUp]`
- [Audio settings](audio.md), in `[Audio]`
- [Graphics settings](graphics.md), in `[Graphics]`
- [Gameplay settings](game.md), in `[Game]`
- [Network settings](network.md), in `[Network]`
- [Language settings](language.md), in `[Language]`
- [Keyboard and mouse bindings](keymapping.md), in `[Keymapping]`
- [Controller bindings](padmapping.md), in `[Padmapping]`

## Settings that are only in the file

| Section | Key | What it holds |
| --- | --- | --- |
| `[Audio]` | `Sound Volume`, `Music Volume`, `Audio Cues Volume` | The volumes the in-game menu sets, from `-1600` (silent) to `0` (loudest) |
| `[Network]` | `Bind Address` | The address a TCP host listens on. `0.0.0.0`, the default, listens on every network |
| `[Network]` | `Previous Game ID`, `Previous Host` | The last [ZeroTier](../../glossary/zerotier.md) game and TCP host you joined, offered again next time |
| `[NetMsg]` | `QuickMessage1` to `QuickMessage10` | The chat lines the quick-message keys send |
| `[Controller]` | `Mapping` | A controller mapping in [SDL_GameControllerDB](https://github.com/gabomdq/SDL_GameControllerDB) format, for a controller [SDL](../../glossary/sdl.md) doesn't know. Padmapping in the menu is the easier way to change buttons |
| `[Controller]` | `deadzone` | How far a stick moves before the game notices, from `0` to `1`. The default is `0.07` |
| `[Controller]` | `Enable Rear Touchpad` | PlayStation Vita only: whether the rear touch panel acts as L2 and R2. On by default |
| `[Mods]` | One key per mod | `1` turns the mod on and `0` off. The game adds a key for each mod it finds |
| `[Diablo]`, `[Hellfire]` | `LastSinglePlayerHero`, `LastMultiplayerHero` | The hero you played last, selected next time |
| `[Hellfire]` | `SItem` | The item placed on the Cornerstone of the World in [Hellfire](../../glossary/hellfire.md), which every hero's game shares |
