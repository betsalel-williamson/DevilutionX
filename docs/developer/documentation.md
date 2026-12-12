# Documentation

These docs are written as small Markdown files, called shards, and kept with [Merlon Docs](https://github.com/Merlon-Docs/merlon). The shards are the source. The [docs site](https://betsalel-williamson.github.io/DevilutionX/) is built from them, and nothing in it is edited by hand.

```mermaid
flowchart TD
  Code["The code: options and<br/>Lua modules"] --> Gen["generate-reference.mjs"]
  Gen --> Shards["Shards in docs/"]
  Writers["People and agents"] --> Shards
  Shards --> Check["merlon check:<br/>links and structure"]
  Shards --> Compile["merlon compile:<br/>one file per guide"]
  Shards --> Sync["sync.mjs"]
  Sync --> Astro["Astro Starlight build"]
  Astro --> Pages["GitHub Pages"]
```

## Where the shards are

| Folder | Guide | Readers |
| --- | --- | --- |
| `docs/features/` | Features guide | Anyone who wants to know what DevilutionX does and promises. |
| `docs/client/` | Player guide | Players who want to install and play the game. |
| `docs/modding/` | Modder guide | Modders who change the game's data, art and scripts. |
| `docs/developer/` | Contributor guide | People who change the code, data or docs. |
| `docs/glossary/` | Glossary | Terms the other guides link to. |
| `docs/appendix/` | Work log | The record of how these docs were written and checked. |

[`docs/merlon.config.json`](../merlon.config.json) lists the guides. Each shard does one job: one task, one concept or one reference table. A page links to another page rather than repeating it. The docs describe the code as it is now; plans and wishes go in GitHub issues.

The older files at the top of `docs/`, such as `building.md` and `installing.md`, carry a banner that says they are ready to archive. Their content now lives in the shards.

## Generated reference pages

The settings pages and the key and controller binding tables in the player guide, and the Lua API pages in the modder guide, are generated from the code by [`site/scripts/generate-reference.mjs`](../../site/scripts/generate-reference.mjs). It reads `Source/options.cpp`, `Source/options.h`, `Source/diablo.cpp` and the Lua modules in `Source/lua/modules/`. Each generated page starts with a comment that names its source. Don't edit those pages; change the code, then regenerate them:

```sh
cd site
npm install
npm run docs:generate
```

The check below fails when a generated page is out of date, so a change to an option or a Lua function needs its page regenerated in the same pull request.

## How the site shows code and diagrams

[`site/scripts/sync.mjs`](../../site/scripts/sync.mjs) copies the shards into the site, and on the way:

- Turns a code name or a repository path written as inline code, such as `PlrHitMonst` or `Source/player.cpp`, into a link to that line or file on GitHub, at the commit the site is built from. Hovering over it, or tapping it on a phone, shows its declaration and the comment above it in the code. [`site/scripts/code-index.mjs`](../../site/scripts/code-index.mjs) finds the names, and [`site/scripts/code-links.mjs`](../../site/scripts/code-links.mjs) says which ones link and why. The player and features guides link paths only.
- Turns each `mermaid` code block into a diagram, drawn in the browser. Keep a diagram top to bottom (`flowchart TD`), at about eight boxes or fewer, with short labels broken by `<br/>`, so it stays readable on a phone.

## Changing the docs

1. Edit the shard. Use `/merlon-docs` when an agent does the work; the skill is installed in `.claude/skills/merlon-docs/`.
2. Check every statement against the code, and link the file it comes from.
3. Run the check from `site/`:

```sh
npm run docs:check
```

It regenerates the reference pages, compiles every guide and checks the links and the docs tree. It doesn't check that the prose is right; review does that.

4. When a change fixes a mistake in the old docs, add a row to [`docs/appendix/errata.csv`](../appendix/errata.csv). The [work log](../appendix/index.md) says how.

## The docs site

The site in `site/` uses [Astro Starlight](https://starlight.astro.build/). `npm run dev` copies the shards into the site and serves it at `http://localhost:4321/DevilutionX/`; `npm run build` writes the static site to `site/dist/`. The [docs site workflow](../../.github/workflows/docs-site.yml) runs the check and the build on pull requests, and publishes the site to GitHub Pages from `master` and from this edition's working branch, `claude/project-thread-0ecfhv`.

The site uses open-licensed fonts (Cinzel, EB Garamond and IBM Plex Mono, all under the SIL Open Font License) and no game art or logos.
