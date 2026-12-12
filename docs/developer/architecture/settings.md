# Settings

The settings live in `Source/options.h` and `Source/options.cpp`. `GetOptions()` returns the one `Options` object, which holds a category object for each section of `diablo.ini`.

## Categories and entries

Each category, such as `GraphicsOptions`, derives from `OptionCategoryBase`, which gives it an INI section key, a name and a description. Its constructor declares its entries, each with:

- an **INI key**, such as `"Fit to Screen"`;
- **flags** (`OptionEntryFlags`), which say whether the menu shows it, whether it can change during a game or a multiplayer game, and which edition it applies to;
- a **label and description** for the settings menu, marked with `N_()` for translation;
- a **default**, and for list entries, the **values** the menu offers.

The entry types are `OptionEntryBoolean`, `OptionEntryInt<T>` and `OptionEntryEnum<T>`, plus special types for the resolution, the resampler, the audio device, the language and the key and button mappers. `GetEntries()` lists a category's entries in menu order.

## Loading and saving

`LoadOptions` reads `diablo.ini` and has every entry load its own key; `SaveOptions` writes them back. A few values aren't entries and are read and written by hand in those two functions, such as the network bind address and the quick-message texts. An enum entry is stored as its number.

## Adding a setting

1. Add the entry to its category in `options.h`, and construct it in the category's constructor in `options.cpp` with its key, flags, label, description and default.
2. Add it to the category's `GetEntries()`, where the menu should show it.
3. Read it where the game needs it, with `*GetOptions().Category.entry`.
4. Run `npm run docs:generate` in `site/`. The settings pages in the player guide are generated from these two files, so the new setting appears there with its key and default.
