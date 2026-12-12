# tick

A **tick** is one step of the game simulation. The game runs at 20 ticks a second by default, so a tick is 50 milliseconds; the game speed setting changes the rate (`gnTickDelay = 1000 / speed`). Rendering runs separately and can draw more frames than there are ticks. In multiplayer, every player advances in step, tick by tick. [Game loop](../developer/architecture/game-loop.md) explains it.
