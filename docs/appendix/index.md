# Work log

This edition of the DevilutionX documentation is built from the docs that the [Diasurgical](https://github.com/diasurgical) contributors wrote for [DevilutionX](https://github.com/diasurgical/devilutionX), rewritten and extended with [Merlon Docs](https://merlon-docs.github.io/merlon/). This appendix records the work: what changed, which mistakes in the old docs it fixed, and what it cost.

## Contents

- [Errata](errata.md) lists every mistake found in the old docs, with the check behind it.
- [Code findings](code-findings.md) lists problems in the code that the review found, which aren't documentation errors.
- [Doc stats](doc-stats.md) compares the old docs with the new ones, in files, words and tokens.
- [Token costs in detail](token-costs.md) gives what the docs cost a model to read and to write, in four tokenizers, what the session that wrote them cost, and how to reproduce the figures.

## The record files

| File | Holds |
| --- | --- |
| [`docs/appendix/errata.csv`](errata.csv) | One row per correction to the old docs. |
| [`site/data/migration-units.csv`](../../site/data/migration-units.csv) | One row per unit of the old docs, the shards it became and the pull request that reviewed it. |
| [`site/data/doc-stats.json`](../../site/data/doc-stats.json) | The figures on [Doc stats](doc-stats.md), written by `npm run stats` in `site/`. |
| [`site/data/session/`](../../site/data/session/) | The agent session's usage figures: tokens and time, with nothing personal. |

## Errata columns

| Column | Holds |
| --- | --- |
| `category` | `original-error` (wrong in the old docs), `edition-error` (wrong in this edition, then fixed), `open` (found, not yet fixed) or `rejected` (checked, not an error) |
| `where` | The old file, as a path from the repository root |
| `anchor` | The section in that file |
| `was` | The claim as the old docs printed it |
| `now` | The corrected text, and the shard it is in |
| `source` | Where the error came from |
| `pr` | The pull request that made the change |
| `commit` | The full 40-character SHA of the commit that made the change |
| `checked` | What was opened to check the claim: files and lines, not a citation |
| `quote` | What those say, quoted |
| `verdict` | `matches`, `disagrees`, `missing` or `can't tell`: does the evidence bear out the claim of an error? |
| `confidence` | `high`, `medium` or `low` |
| `earlier` | What would have been concluded one step earlier, before the last thing was checked |

A row names the commit that made its change, so add the rows in a later commit than the change itself, in the same pull request. Check the file with `npm run errata` in `site/`.
