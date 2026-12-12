# Code style

## Formatting

C++ is formatted with clang-format 18. The rules are in [`Source/.clang-format`](../../Source/.clang-format) and [`test/.clang-format`](../../test/.clang-format): WebKit style, tabs for indentation, right-aligned pointers (`int *p`) and sorted includes. Format before you commit:

```sh
clang-format -i Source/path/to/file.cpp
```

The [clang-format check](../../.github/workflows/clang-format-check.yml) workflow fails a pull request whose `Source/` or `test/` files aren't formatted.

## Static analysis

[`Source/.clang-tidy`](../../Source/.clang-tidy) lists the clang-tidy checks. The [clang-tidy check](../../.github/workflows/clang-tidy-check.yml) workflow runs them on the C++ and CMake files a pull request changes, and skips `3rdParty/`. To run them yourself, configure a build, which writes `compile_commands.json`, then point clang-tidy at it:

```sh
cmake -S. -Bbuild
clang-tidy -p build Source/path/to/file.cpp
```

## Line endings and whitespace

Keep the line endings a file already has; the repository mixes them on purpose. [`.editorconfig`](../../.editorconfig) sets the endings and indentation for new files, and [Contributing](contributing.md#line-endings) explains the rule.

## Comments that mark the original's bugs

DevilutionX keeps the behaviour of the original game, bugs included, unless an option changes it. A `BUGFIX:` comment marks a bug in the original code, and usually says what the fix would be. A comment that ends in `(fixed)` marks a bug that DevilutionX has already fixed. When a fix would change how the game plays, it goes behind an option, as [Faithful to the original](../features/faithful-to-the-original.md) explains.

## Strings players see

Wrap every string a player sees in `_()` so it can be translated, and use `{}` placeholders from the fmt library instead of `printf` codes. [Translating the game](translations.md#marking-strings-in-the-code) lists the macros.
