# Project background

DevilutionX is built on Devilution, a reconstruction of Diablo's source code. The Devilution team recovered it from the shipped game, matching their code to the original binary function by function. The team relied on these sources:

1. **The Japanese PlayStation port's debug symbols**, in `DIABPSX.SYM`, which name functions and their local variables and give their source line ranges. [The dump of the Cathedral generator](https://github.com/diasurgical/scalpel/blob/master/psx/_dump_/_dump_merge_c_src_/diabpsx/source/drlg_l1.cpp) is an example.
2. **The debug build of the PC executable**, whose assert strings, such as `plr[myplr].InvGrid[i] <= plr[myplr]._pNumInv`, name variables and structure fields ([notes](https://web.archive.org/web/20191129090736/diablo1.se/notes/debug.html)).
3. **The Rich header of `Diablo.exe`**, which records the exact compilers and linkers that built it: Visual C++ 6.0 SP5 with the Processor Pack, and Visual Studio 97 linkers ([discussion](https://github.com/diasurgical/devilution/issues/111#issuecomment-426059660), [the Rich header explained](https://bytepointer.com/articles/the_microsoft_rich_header.htm)).
4. **The original compiler flags**, mostly `/O1`, which [the team worked out](https://github.com/diasurgical/devilution/issues/111).
5. **The Beta and Alpha 4 releases**, built without release optimizations, which helped cross-check the reconstruction.

GalaXyHaXz did the first heavy lifting, getting the decompiled source to compile with the original toolchain, and then opened the project to a community of collaborators. Progress was tracked by the [Binary identical functions](https://github.com/diasurgical/devilution/milestone/3) milestone and checked with [devilution-comparer](https://github.com/diasurgical/devilution-comparer), an assembly diffing tool written in Rust.

Along the way the team found bugs in the original game. They are marked in the source with `BUGFIX` comments and were collected in [an issue](https://github.com/diasurgical/devilution/issues/64).

The aim was to preserve Diablo for later generations, revive it on modern systems and make it easier to mod. DevilutionX is the result: the reconstructed code, made portable. You still need the original game's data to play it.
