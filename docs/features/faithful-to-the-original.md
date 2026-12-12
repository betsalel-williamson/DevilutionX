# Faithful to the original

DevilutionX keeps the game as Diablo's players know it, and changes it only where the original was broken. These rules decide whether a change belongs in the game or behind an option.

## Bugs in the original

A bug in the original game is fixed when the fix doesn't change the game as it was meant to play, such as a crash, a lost item or a spell that hits the wrong target. The reconstructed source marks each known original bug with a `BUGFIX` comment where it is, fixed or not. The [changelog](https://github.com/diasurgical/devilutionX/blob/master/docs/CHANGELOG.md) lists the fixes of each release, and its "Bugfixes for original Diablo bugs" and "Bugfixes for original [Hellfire](../glossary/hellfire.md) bugs" sections name them.

## Behaviour that changes the game

A change that alters how the game plays, such as picking up gold by walking over it or showing health as numbers, is an option. It is off by default, so a fresh install plays like the original. [Quality-of-life options](quality-of-life.md) lists those options.

## Saved games

DevilutionX reads heroes saved by the original Diablo and Hellfire. It adds data of its own to the hero file, such as spell hotkeys. The `--vanilla` command-line option writes heroes without that data, the way the original game wrote them.

## Multiplayer fairness

In a multiplayer game, everyone plays by the same rules. Settings that change the rules, such as Friendly Fire, Run in Town and Full Quests in Multiplayer, can't change during a multiplayer game. The settings menu marks them, and [Gameplay settings](../client/settings/game.md) notes each one.
