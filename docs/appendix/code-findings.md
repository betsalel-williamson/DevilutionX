# Code findings

Problems in the code that the review of the docs turned up. They aren't mistakes in the docs, so they have no errata rows, and the pages describe the code as it behaves. None of them has been reported upstream; that waits for the owner's go-ahead.

Line links point at upstream commit `080011e`, where this edition started.

## The default save extension comment is wrong

[`Source/mods/mod_identity.h:42`](https://github.com/betsalel-williamson/DevilutionX/blob/080011e4c8ae82d07c943fa92561e26d920cae28/Source/mods/mod_identity.h#L42) says a mod that sets no save extension "will default to \"msv\"". The code that builds save names, [`Source/pfile.cpp:77`](https://github.com/betsalel-williamson/DevilutionX/blob/080011e4c8ae82d07c943fa92561e26d920cae28/Source/pfile.cpp#L77), falls back to `"sv"`. [Saves and settings files](../client/saves-and-settings-files.md) follows the code.

## The required-mod check is never called

[`SatisfiesRequiredIdentifier`](https://github.com/betsalel-williamson/DevilutionX/blob/080011e4c8ae82d07c943fa92561e26d920cae28/Source/mods/mod_identity.cpp#L143) is declared and defined, but nothing calls it. So a multiplayer game doesn't check that every player runs the same mods. The pages don't claim that it does.

## Loose mod folders and mod archives win in opposite orders

When two mods hold the same file, an archive from the later mod wins, because `MpqArchives` is ordered from the highest priority down ([`Source/engine/assets.cpp:43`](https://github.com/betsalel-williamson/DevilutionX/blob/080011e4c8ae82d07c943fa92561e26d920cae28/Source/engine/assets.cpp#L43)) and each later mod gets a higher priority. A loose folder from the earlier mod wins, because `FindAsset` takes the first match in `OverridePaths` ([`Source/engine/assets.cpp:206`](https://github.com/betsalel-williamson/DevilutionX/blob/080011e4c8ae82d07c943fa92561e26d920cae28/Source/engine/assets.cpp#L206)), which is filled in load order ([lines 749 to 766](https://github.com/betsalel-williamson/DevilutionX/blob/080011e4c8ae82d07c943fa92561e26d920cae28/Source/engine/assets.cpp#L749-L766)). [Load order](../client/modding/load-order.md) describes both.

## The help output prints an empty heading

`--help` prints a "Hellfire options:" heading with nothing under it ([`Source/diablo.cpp:1065`](https://github.com/betsalel-williamson/DevilutionX/blob/080011e4c8ae82d07c943fa92561e26d920cae28/Source/diablo.cpp#L1065)); `--hellfire` is listed in the section above it.

## Some Lua functions have no description

The Lua API pages are generated from the descriptions in the code. These have none, so their rows are empty:

- `audio.playSfx` and `audio.playSfxLoc` ([`Source/lua/modules/audio.cpp:42`](https://github.com/betsalel-williamson/DevilutionX/blob/080011e4c8ae82d07c943fa92561e26d920cae28/Source/lua/modules/audio.cpp#L42))
- `hellfire.loadData` and `hellfire.enable` ([`Source/lua/modules/hellfire.cpp:13`](https://github.com/betsalel-williamson/DevilutionX/blob/080011e4c8ae82d07c943fa92561e26d920cae28/Source/lua/modules/hellfire.cpp#L13))
- `monsters.addMonsterDataFromTsv` and `monsters.addUniqueMonsterDataFromTsv` ([`Source/lua/modules/monsters.cpp:289`](https://github.com/betsalel-williamson/DevilutionX/blob/080011e4c8ae82d07c943fa92561e26d920cae28/Source/lua/modules/monsters.cpp#L289))
- `items.addItemDataFromTsv` and `items.addUniqueItemDataFromTsv` ([`Source/lua/modules/items.cpp:646`](https://github.com/betsalel-williamson/DevilutionX/blob/080011e4c8ae82d07c943fa92561e26d920cae28/Source/lua/modules/items.cpp#L646))

[Doc stats](doc-stats.md#reference-coverage) counts them.

## The translators' glossary describes the old format strings

[`Translations/glossary.md`](https://github.com/betsalel-williamson/DevilutionX/blob/080011e4c8ae82d07c943fa92561e26d920cae28/Translations/glossary.md) tells translators to keep `%s` and `%i` intact. The strings now use the fmt library's `{}` placeholders: the template has none of the old codes and 157 lines with `{}`, and [`tools/validate_translations.py`](https://github.com/betsalel-williamson/DevilutionX/blob/080011e4c8ae82d07c943fa92561e26d920cae28/tools/validate_translations.py) checks `{}` fields. [Translating the game](../developer/translations.md) gives the current rule. The glossary is outside `docs/`, so this edition leaves it as it is.
