# Testing

DevilutionX has unit tests, standalone tests and benchmarks, all built with GoogleTest and Google Benchmark. They live in `test/` and are listed in [`CMake/Tests.cmake`](../../CMake/Tests.cmake).

## Build and run the tests

Tests build when `BUILD_TESTING` is on, which is the default. Some platform toolchains turn it off.

```sh
cmake -S. -Bbuild -DCMAKE_BUILD_TYPE=Debug
cmake --build build -j $(getconf _NPROCESSORS_ONLN)
cd build && ctest --output-on-failure
```

Each test target is registered with `gtest_discover_tests`, so `ctest -R <pattern>` picks single test cases. You can also run a test binary directly, which accepts the usual GoogleTest flags:

```sh
./build/path_test --gtest_filter='PathTest.*'
```

## Game data in tests

Some tests load the game's [MPQ](../glossary/mpq.md) data: `inv_test`, `lua_events_test`, `lua_game_api_test`, `pack_test`, `player_test`, `store_transaction_test`, `timedemo_test` and `writehero_test`, among others. They look for `spawn.mpq` or `DIABDAT.MPQ` next to the test binaries. When neither file is there, the tests are skipped, not failed, and `test/main.cpp` prints the reason: "MPQ assets (spawn.mpq or DIABDAT.MPQ) not found".

CI downloads the free [shareware](../glossary/shareware.md) `spawn.mpq` into the build folder before it builds:

```sh
wget -nc https://github.com/diasurgical/devilutionx-assets/releases/download/v2/spawn.mpq -P build
```

## Kinds of test

- **Tests** link the game library (`libdevilutionx_so`) and the shared `test/main.cpp`, which sets up the asset paths and the skip listener.
- **Standalone tests**, such as `codec_test`, `ini_test`, `utf8_test` and `mod_identity_test`, test one small library on its own and need no game data.
- **Benchmarks**, such as `path_benchmark` and `dun_render_benchmark`, use Google Benchmark. [Benchmarking](tools/benchmarking.md) says how to run and compare them.

## Fixtures

[`test/Fixtures.cmake`](../../test/Fixtures.cmake) copies the files in `test/fixtures/` into the build folder. They include the expected dungeon layouts that the `drlg_l1_test` to `drlg_l4_test` level-generation tests compare against. Each `.dun` file is named by level number and seed, so a change that alters dungeon generation shows up as a failed comparison. The `timedemo_test` replays a recorded demo and checks the game state that results.

## Coverage and other CI runs

The [Linux x64 Tests](../../.github/workflows/Linux_x86_64_test.yml) workflow builds with `-DENABLE_CODECOVERAGE=ON` and uploads the results to Codecov. Other workflows run the tests with SDL3 and on big-endian s390x under QEMU ([`tools/run_big_endian_tests.sh`](../../tools/run_big_endian_tests.sh)). [Continuous integration](continuous-integration.md) lists them all.

## Writing a test

1. Add `test/<name>_test.cpp`.
2. Add the target to `tests` or `standalone_tests` in `CMake/Tests.cmake`.
3. If it needs game data, use `GTEST_SKIP()` when the data can't be loaded, so contributors without the MPQ files can still run the suite.
