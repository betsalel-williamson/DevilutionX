# level delta

A **level delta** is the record of what changed on a dungeon level after it was generated: items dropped or picked up, objects used and monsters killed. In multiplayer, the game keeps a delta for each level (`DeltaLevels` in `Source/msg.cpp`) and sends it to players who join, so they see the level as the others left it. [Networking](../developer/architecture/networking.md) explains it.
