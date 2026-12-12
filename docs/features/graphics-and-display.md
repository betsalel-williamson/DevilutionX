# Graphics and display

The original game drew a 640 × 480 picture. DevilutionX draws the same art at other sizes and on other screens.

- **Any resolution, including widescreen.** The game's internal resolution sets how much of the dungeon you see. A wider resolution shows more of the world beside the hero, rather than stretching the picture.
- **Scaling to the screen.** Upscaling draws the game at its own resolution and scales the picture to the monitor, with a choice of filters, or by whole pixels only (Integer Scaling). Fit to Screen picks a game resolution to match the screen's shape. These need [SDL](../glossary/sdl.md) 2 or later, so a few older platforms don't have them.
- **Smoother frames.** Frame Rate Control limits frames with vertical sync or a frame cap, to cut tearing or save power.
- **Lighting.** Per-pixel Lighting draws light with smoother gradients than the original's tile-by-tile lighting.
- **Zoom.** Zoom doubles the size of the game world for small screens.
- **The original's effects, kept.** Color Cycling animates water, lava and acid as the original did, and can be turned off.
- **Hardware cursor.** On systems that support it, the mouse cursor is drawn by the system, so it moves without lag.

[Graphics settings](../client/settings/graphics.md) lists each setting with its key and default.
