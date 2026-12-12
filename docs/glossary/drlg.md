# DRLG

**DRLG** (dungeon random level generator) is the code that builds each dungeon level from its seed: `Source/levels/drlg_l1.cpp` for the Cathedral to `drlg_l4.cpp` for Hell. The same seed always gives the same level, which is how players in one game see the same dungeon, and how the tests compare levels against saved `.dun` files.
