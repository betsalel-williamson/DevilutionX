# shareware

The **shareware** version is the free demo of Diablo, with the first two dungeon levels and the Warrior. Its data file is `spawn.mpq`, and the code calls it "spawn" (`gbIsSpawn`). DevilutionX runs it when the full game's data isn't there, or with `--spawn`. The tests and CI use it because it can be downloaded freely. Shareware saves start with `spawn_` or `share_`.
