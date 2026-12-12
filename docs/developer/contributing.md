# Contributing

DevilutionX welcomes code, translations, testing and documentation. The project talks on its [Discord server](https://discord.gg/devilutionx-518540764754608128) and tracks work in [GitHub issues](https://github.com/diasurgical/devilutionX/issues). This repository is a fork whose documentation is kept with [Merlon Docs](https://merlon-docs.github.io/merlon/); the game itself is developed upstream at [diasurgical/devilutionX](https://github.com/diasurgical/devilutionX).

## Making a change

1. [Build](building/index.md) the game and run the [tests](testing.md) before you change anything, so you know they pass.
2. Make one change per pull request, with tests when the change has logic a test can reach.
3. Format the code with clang-format, as [Code style](code-style.md) says. CI checks it.
4. Keep the original game's behaviour unless the change fixes a bug in it or adds an option. [Faithful to the original](../features/faithful-to-the-original.md) sets the rule.
5. Update the docs in the same pull request when the change alters something a page describes. [Documentation](documentation.md) says how.

## Line endings

The repository mixes line endings on purpose, and Git doesn't normalize them. Keep the line endings of a file you edit, and give a new file the endings `.editorconfig` asks for: CRLF for C++ sources, CMake files and most others, and LF for Markdown, scripts, YAML and the docs site. `git diff --stat` should show only the lines you changed. `AGENTS.md` at the repository root gives the details.
