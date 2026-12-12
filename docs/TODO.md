> **Ready to archive after review.** This page has moved to [code-style.md](developer/code-style.md) in the [Merlon Docs](https://github.com/Merlon-Docs/merlon) tree, which is the source of truth and the [docs site](https://betsalel-williamson.github.io/DevilutionX/)'s source. Its comment conventions are in the new page; open problems belong in GitHub issues. This copy stays until review, because other files still link to it.

### Comments

- `BUGFIX` known bugs in original (vanilla) code
- `/* */` block comments are things to be fixed/checked
- `FIX_ME` bad data

Code issues (incorrect code that still works)

- Critical sections should be constructors using `CCritSect`
- Some functions/structures have incorrect signing (signed/unsigned BYTE)
