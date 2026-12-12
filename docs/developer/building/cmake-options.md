# CMake options

Pass these to the configure step, for example `cmake -S. -Bbuild -DNONET=ON`. The options are declared in [`CMakeLists.txt`](../../../CMakeLists.txt) and [`CMake/Dependencies.cmake`](../../../CMake/Dependencies.cmake). A platform's file in `CMake/platforms/` can change the defaults, or force an option off, before the options are read.

## Build type

- `CMAKE_BUILD_TYPE`: `Debug`, `RelWithDebInfo` or `Release`. A Release build turns on link-time optimization unless `DISABLE_LTO` is on.
- `CMAKE_TOOLCHAIN_FILE`: the toolchain for a cross build. For example, `CMake/platforms/linux_i386.toolchain.cmake` builds 32-bit Linux binaries on a 64-bit host.

## Libraries and features

| Option | Default | What it does |
| --- | --- | --- |
| `USE_SDL1` | OFF | Builds against [SDL](../../glossary/sdl.md) 1.2. Some features, such as upscaling, are missing. |
| `USE_SDL3` | OFF | Builds against SDL 3. |
| `NONET` | OFF | Removes multiplayer, and with it the need for ASIO and libsodium. |
| `PACKET_ENCRYPTION` | ON | Encrypts network packets. Off when `NONET` is on. |
| `DISABLE_TCP` | OFF | Removes the TCP multiplayer option. |
| `DISABLE_ZERO_TIER` | OFF | Removes the [ZeroTier](../../glossary/zerotier.md) multiplayer option. |
| `NOSOUND` | OFF | Removes sound. |
| `DEVILUTIONX_RESAMPLER_SPEEX` | ON | Builds the Speex audio resampler. |
| `DEVILUTIONX_RESAMPLER_SDL` | ON | Builds the SDL resampler. Off with SDL 1.2. |
| `DEVILUTIONX_DEFAULT_RESAMPLER` | first built | The resampler a new `diablo.ini` uses. |
| `DISABLE_STREAMING_MUSIC` | OFF | Loads music into memory instead of streaming it, for platforms whose streaming is broken. |
| `DISABLE_STREAMING_SOUNDS` | OFF | The same for sound effects. |
| `DISABLE_DEMOMODE` | OFF | Removes demo recording and playback. |
| `DISCORD_INTEGRATION` | OFF | Shows the game in Discord rich presence. |
| `SCREEN_READER_INTEGRATION` | OFF | Sends text to a screen reader. |
| `UNPACKED_MPQS` | OFF | Reads game data that was unpacked and converted with devilutionx-mpq-tools, instead of [MPQ](../../glossary/mpq.md) archives. |
| `UNPACKED_SAVES` | OFF | Writes saves as folders instead of MPQ `.sv` and `.hsv` files. |
| `BUILD_ASSETS_MPQ` | ON if `smpq` is found | Packs `assets/` into `devilutionx.mpq`. |
| `BUILD_MOD_MPQS` | ON if `smpq` is found | Packs the [Hellfire](../../glossary/hellfire.md) mod's assets into `hf.mpq`. |
| `DEVILUTIONX_PALETTE_TRANSPARENCY_BLACK_16_LUT` | ON | Uses a 128 KiB lookup table to speed up blending with black. |

## Dependencies

Each third-party library has a pair of options, named after the library:

- `DEVILUTIONX_SYSTEM_<LIB>` (ON): use the copy installed on the system. When it is OFF, CMake builds the copy in `3rdParty/`.
- `DEVILUTIONX_STATIC_<LIB>`: link it statically. It defaults to the opposite of the system option, and is always on where shared libraries aren't supported.

The libraries are `ZLIB`, `BZIP2`, `LUA`, `SDL2` or `SDL3`, `SDL_IMAGE`, `SDL_MIXER`, `SDL_AUDIOLIB`, `LIBSODIUM`, `SHEENBIDI`, `UNORDERED_DENSE`, `MAGIC_ENUM`, `GOOGLETEST` and `BENCHMARK`.

## Debugging, testing and profiling

`DEBUG`, `ASAN` and `UBSAN` default to `FOR_DEBUG`, which means on in Debug builds and off otherwise. Each also takes `ON`, `OFF` or `FOR_RELEASE`.

| Option | Default | What it does |
| --- | --- | --- |
| `DEBUG` | FOR_DEBUG | Turns on the engine's debug mode. |
| `ASAN` | FOR_DEBUG | Address sanitizer. |
| `UBSAN` | FOR_DEBUG | Undefined-behaviour sanitizer. |
| `TSAN` | OFF | Thread sanitizer. Can't be combined with `ASAN`. |
| `BUILD_TESTING` | ON | Builds the tests. See [Testing](../testing.md). |
| `ENABLE_CODECOVERAGE` | OFF | Instruments the code for coverage. Needs `BUILD_TESTING`. |
| `GPERF` | OFF | Links the gperftools profiler. |
| `GPERF_HEAP_FIRST_GAME_ITERATION` | OFF | Saves a heap profile of the first game loop. Needs `GPERF`. |
| `DEVILUTIONX_PROFILE_GENERATE` | OFF | Builds a binary that writes a profile for profile-guided optimization. |
| `DEVILUTIONX_PROFILE_USE` | OFF | Builds with a profile. [`tools/build_pgo.sh`](../../../tools/build_pgo.sh) runs both steps. |

## Code generation and packaging

| Option | Default | What it does |
| --- | --- | --- |
| `DISABLE_LTO` | OFF | Turns off link-time optimization in Release builds. |
| `PIE` | OFF | Builds position-independent code. |
| `DEVILUTIONX_DISABLE_RTTI` | ON if `NONET` | Builds without RTTI. |
| `DEVILUTIONX_DISABLE_EXCEPTIONS` | ON if `DISABLE_ZERO_TIER` | Builds without exceptions. |
| `USE_LD_MOLD` | ON if mold is found | Links with mold. |
| `CPACK` | FOR_RELEASE | Configures CPack, which makes the release packages. |
| `MACOSX_STANDALONE_APP_BUNDLE` | OFF | Makes a portable macOS app bundle. |
| `WIN_NSIS` | OFF | Makes an NSIS installer for Windows. |
