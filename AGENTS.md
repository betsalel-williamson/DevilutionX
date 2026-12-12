# Instructions for AI coding agents

## Line endings

This repository uses **mixed line endings on purpose**, and Git does not
normalize them: `.gitattributes` sets `* -text`, so the exact bytes you write
are the bytes that get committed. Most agent file-writing tools emit LF, which
silently turns a one-line change into a whole-file diff. Please follow these
rules:

1. **Editing an existing file: keep its current line endings.** Do not convert
   a file you are editing, even if it disagrees with `.editorconfig`. Check
   with `git ls-files --eol <path>` (the `i/` column shows what is committed)
   or `file <path>`.
2. **Creating a new file: follow [`.editorconfig`](.editorconfig).** In short:
   - **CRLF**: C/C++ sources and headers (`.cpp`, `.h`, `.hpp`, ...),
     `CMakeLists.txt`, `.cmake`, `.txt`, `.tsv`, and anything not listed below.
   - **LF**: `.md`, `.py`, `.sh`, `.lua`, `.yml`, `.java`, `.po`/`.pot`,
     `.xml`, `.plist`, `.desktop`, `.gitignore`, `.clang-format`,
     `Dockerfile`, and the other entries marked `end_of_line = lf` in
     `.editorconfig`.
3. **Never mix endings within a file**, and do not change Git settings such
   as `core.autocrlf`.
4. **Verify before committing.** `git diff --stat` should show only the lines
   you meant to change. If a file shows every line as changed, its line
   endings were rewritten; fix them before committing.

Converting a file you wrote:

```sh
sed -i 's/\r*$/\r/' path/to/file   # to CRLF (idempotent)
sed -i 's/\r$//'    path/to/file   # to LF
```

Other formatting rules from `.editorconfig`: UTF-8 without a BOM, a final
newline at the end of every file, no trailing whitespace, and tabs for
indentation unless the file type says otherwise (e.g. spaces for `.md`,
`.py`, `.lua`, `.yml`, `.cmake`, `CMakeLists.txt`). C++ formatting is defined
by `.clang-format`.

## Documentation

This repository uses [Merlon Docs](https://github.com/Merlon-Docs/merlon).
Shards under `docs/developer/`, `docs/features/`, `docs/client/` and
`docs/glossary/` are the source of truth, and `docs/merlon.config.json` lists
the guides. The docs site under `site/` is built from them.

- The `merlon-docs` skill is installed in `.claude/skills/merlon-docs/`, and
  `skills-lock.json` pins it. Refresh it with
  `npx skills add Merlon-Docs/merlon --skill merlon-docs --agent claude-code`;
  never hand-edit the installed copy.
- For documentation work, and for any change to behaviour that a shard
  describes, invoke `/merlon-docs` and update the shard in the same change.
- After shard edits, run `npm run docs:check` in `site/`. It compiles the
  guides and checks links and the docs tree, not whether the prose is right.
- Do not hand-edit files that contain `<!-- merlon-shard:` markers.
- Record each reviewed unit in `site/data/migration-units.csv`, and each
  change that fixes a mistake in the old docs in `docs/appendix/errata.csv`.
  [The work log](docs/appendix/index.md) says how.
