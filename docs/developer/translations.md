# Translating the game

The game's text is translated with gettext. Each language has a `.po` file in [`Translations/`](../../Translations/), and the build compiles each one into a `.gmo` file that ships in `devilutionx.mpq`. The [features guide](../features/languages.md) lists the languages.

## Translating

1. Open `Translations/<language>.po` in a `.po` editor such as [Poedit](https://poedit.net/). For a new language, create the file from [`Translations/devilutionx.pot`](../../Translations/devilutionx.pot).
2. Translate the entries. Keep every `{}` placeholder, and the same number of them. Placeholders with numbers, such as `{0}` and `{1}`, may change order.
3. Read the [translators' glossary](../../Translations/glossary.md) for the game's terms and names.
4. Check the file, as CI will:

```sh
python3 tools/validate_translations.py
```

The script needs the `polib` Python package. It skips fuzzy entries and fails when a translation drops, adds or breaks a placeholder; a broken placeholder would make the game stop with a format error at run time.

## Marking strings in the code

[`Source/utils/language.h`](../../Source/utils/language.h) defines the macros:

| Macro | Use |
| --- | --- |
| `_("text")` | Translates the text where it is used. |
| `N_("text")` | Marks text for translation, to be translated later with `_()`, for example in a table. |
| `ngettext("one", "many", n)` | Picks the singular or plural form for `n`. |
| `pgettext("context", "text")` | Translates text that needs a context to tell it apart. |
| `P_("context", "text")` | Marks text with a context, to be translated later. |

A comment that starts with `TRANSLATORS:` on the line before a string reaches translators as a note. Strings in the game data tables reach the template through `Source/translation_dummy.cpp`, which [`tools/extract_translation_data.py`](../../tools/extract_translation_data.py) writes from the `.tsv` files in `assets/txtdata/`.

## Updating the template

After you add or change strings, regenerate the template from the repository root:

```sh
python3 tools/extract_translation_data.py
python3 tools/update_translations_pot.py
```

`update_translations_pot.py` needs xgettext 0.22 or later, which is the first version that understands C++ format strings. Set `XGETTEXT_BIN` to use another xgettext binary.

## Building the translations

The build compiles `.po` files with gettext's `msgfmt` when CMake finds gettext, and leaves the translations out when it doesn't. On Debian and Ubuntu, install `gettext`. With vcpkg, `-DUSE_GETTEXT_FROM_VCPKG=ON` builds gettext too, which takes a long time.
