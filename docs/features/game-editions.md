# Game editions: Diablo, Hellfire and the shareware game

DevilutionX plays three editions of the game. Which one it plays depends on the data files it finds and on the player's choice.

| Edition | Data it needs | What it adds or limits |
| --- | --- | --- |
| Diablo | `DIABDAT.MPQ` | The full original game |
| [Hellfire](../glossary/hellfire.md) | `DIABDAT.MPQ`, `hellfire.mpq`, `hfmonk.mpq`, `hfmusic.mpq` and `hfvoice.mpq` | The expansion: two more dungeon areas, more quests, monsters and items, and the Monk class |
| Shareware | `spawn.mpq`, or `DIABDAT.MPQ` with the Shareware setting on | The demo as it shipped, with only the content and classes the demo offered |

## How the edition is chosen

- With `hellfire.mpq` present and no edition chosen yet, the game asks at start-up which edition to play. The choice is saved.
- Hellfire is the built-in mod `hf`. Turning that mod on or off in the Mods settings switches between Hellfire and Diablo.
- The `--diablo`, `--hellfire` and `--spawn` command-line options force an edition for one run. [Command-line options](../client/command-line.md) lists them.
- The Shareware setting (Restrict to Shareware) makes a full copy play as the demo, so its owner can play multiplayer with friends who have only the demo.

## Saved games

Each edition keeps its own saves. Diablo saves end in `.sv` and Hellfire saves in `.hsv`, so switching editions never overwrites the other edition's heroes. The [shareware](../glossary/shareware.md) game's saves are named `spawn_` and `share_` rather than `single_` and `multi_`. [Saves and settings files](../client/saves-and-settings-files.md) gives the full names.

## Hellfire's hidden content

Hellfire shipped with content that its makers had switched off. DevilutionX lets players turn it on with settings, each off by default:

- **Theo Quest** and **Cow Quest**, two quests that were in the expansion's data.
- **Test Bard** and **Test Barbarian**, two unfinished classes, offered in the hero menu when the setting is on.

[Gameplay settings](../client/settings/game.md) lists the setting keys.
