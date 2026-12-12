# MPQ

An **MPQ** (Mo'PaQ) is the archive format Blizzard used for Diablo's game data. `DIABDAT.MPQ` holds the full game, `spawn.mpq` the [shareware](shareware.md) demo, and `hellfire.mpq` and its companions the [Hellfire](hellfire.md) expansion. DevilutionX reads these files from the player's own copy of the game; it doesn't ship them.

DevilutionX also packs its own assets into `devilutionx.mpq`, and the Hellfire [mod](mod.md)'s assets into `hf.mpq`. Save files are MPQ archives too, unless the build sets `UNPACKED_SAVES`. [Game data](../client/game-data.md) lists the files and where the game looks for them.
