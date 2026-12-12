# Tools

Guides and scripts that help with development. The scripts are in [`tools/`](../../../tools/) and run from the repository root.

## Guides

- [Benchmarking](benchmarking.md)
- [Profiling on Linux](profiling-linux.md)
- [Developing with GitHub Codespaces](github-codespaces.md)

## Scripts

| Script | What it does |
| --- | --- |
| [`build_and_run_benchmark.py`](../../../tools/build_and_run_benchmark.py) | Builds one benchmark target and runs it, optionally under gperftools (`--gperf`). |
| [`linux_reduced_cpu_variance_run.sh`](../../../tools/linux_reduced_cpu_variance_run.sh) | Runs a command pinned to one CPU with the performance governor and boost off, for steadier benchmark numbers. It needs `sudo` and `cpupower`. |
| [`measure_timedemo_performance.py`](../../../tools/measure_timedemo_performance.py) | Plays the recorded demo with `--timedemo` and reports its time and frame rate. |
| [`build_pgo.sh`](../../../tools/build_pgo.sh) | Builds a binary optimized with a profile gathered by playing the test demo. |
| [`run_big_endian_tests.sh`](../../../tools/run_big_endian_tests.sh) | Builds and runs the tests on big-endian s390x, in Docker under QEMU. |
| [`build_and_install_smpq.sh`](../../../tools/build_and_install_smpq.sh) | Builds and installs `smpq`, which packs `devilutionx.mpq`, on systems that have no package for it. A PowerShell version is next to it. |
| [`update_translations_pot.py`](../../../tools/update_translations_pot.py) | Regenerates the translation template. See [Translating the game](../translations.md). |
| [`extract_translation_data.py`](../../../tools/extract_translation_data.py) | Collects the strings in the data tables for the translation template. |
| [`validate_translations.py`](../../../tools/validate_translations.py) | Checks the placeholders in every translation. |
| [`segmenter/`](../../../tools/segmenter/README.md) | Marks word boundaries in the Chinese and Japanese translations, so lines wrap correctly. |
| [`make_src_dist.py`](../../../tools/make_src_dist.py) | Makes the source tarball for Linux distributions. |
| [`update_bundled_assets.sh`](../../../tools/update_bundled_assets.sh) | Converts the images and fonts in a checkout of the devilutionx-assets repository with `pcx2clx`, and writes them into `assets/`. |
| [`update_sdl_android_project.sh`](../../../tools/update_sdl_android_project.sh) | Updates the [SDL](../../glossary/sdl.md) Java files in the Android project. |
| [`gdb/`](../../../tools/gdb/README.md), [`lldb/`](../../../tools/lldb/README.md) | Debugger extensions. See [Debugging](../debugging.md). |
