# The mod manifest

A mod can describe itself in a `manifest.ini` at its root: at `mods/<name>/manifest.ini` for a folder mod, or at the root of `<name>.mpq` for an archive. Every key is optional, and the game ignores keys it doesn't know. The keys go in a `[mod]` section:

```ini
[mod]
name=Hellfire
description=Enables the Diablo: Hellfire expansion (new dungeons, quests, monsters, items, and the Monk class).
author=Synergistic Software
version=1.0.1
homepage=https://github.com/diasurgical/devilutionX
saveExtension=hsv
programId=HRTL
```

That is the manifest of the built-in [Hellfire](../../glossary/hellfire.md) mod, `mods/hf/manifest.ini`.

| Key | What it does |
| --- | --- |
| `name` | The name the Mods settings show. Without it, the menu shows the folder or archive name |
| `description` | The description the Mods settings show. Without it, the menu builds one from `version` and `author` |
| `version` | A free-form version, such as `1.2.0` |
| `author` | Who made the mod |
| `homepage` | Where the mod lives online |
| `license` | The mod's licence, as an identifier or a short text |
| `saveExtension` | The extension of the saves made while the mod is on, without the dot, such as `hsv`. Without it, saves end in `.sv`. When several mods set one, the last loaded wins |
| `programId` | Four characters that label games made with the mod in the multiplayer game list, such as `HRTL` for Hellfire. `DRTL` and `DSHR`, the labels of unmodded Diablo and the [shareware](../../glossary/shareware.md) game, are refused. When several mods set one, the last loaded wins |
| `requires` | The name of a mod this one needs, which then loads first. Repeat the line for each mod |
| `compatible` | The SHA-256 of an earlier release of this mod, as 64 hexadecimal digits, whose saves and games this release accepts. Repeat the line for each release. Invalid values are skipped |

## Identity and compatibility

The game identifies an archive mod by the SHA-256 of the whole `.mpq` file. A mod lists under `compatible` the identities of its earlier releases, so that a new release can stand in for them. Because the manifest is inside the archive, the hash covers it too: a release can vouch for earlier releases, but never for later ones.

To find a release's identity, compute the SHA-256 of its `.mpq` file, for example with `sha256sum hello.mpq`.

An archive mod that is neither built in nor sets a `programId` labels its games as modded in the multiplayer game list, so players can tell them from unmodded games.
