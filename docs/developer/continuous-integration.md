# Continuous integration

GitHub Actions runs the workflows in [`.github/workflows/`](../../.github/workflows/). Most run on pushes to `master` and on pull requests, and skip changes that touch only `docs/**` or Markdown files. In this fork, the build and check workflows skip draft pull requests and run when a pull request is marked ready, so a draft can iterate quickly; the docs site workflow still runs on drafts.

## Checks

| Workflow | What it checks |
| --- | --- |
| [clang-format check](../../.github/workflows/clang-format-check.yml) | `Source/` and `test/` are formatted. See [Code style](code-style.md). |
| [clang-tidy check](../../.github/workflows/clang-tidy-check.yml) | The C++ and CMake files a change touches pass the clang-tidy checks. |
| [Validate translations](../../.github/workflows/translations.yml) | Every `.po` file keeps its placeholders. See [Translating the game](translations.md). |
| [Linux x64 Tests](../../.github/workflows/Linux_x86_64_test.yml) | The test suite, with coverage sent to Codecov. |
| [Linux x64 SDL3 Tests](../../.github/workflows/Linux_x86_64_SDL3_test.yml) | The test suite, built against [SDL](../glossary/sdl.md) 3. |
| [s390x qemu tests (big-endian)](../../.github/workflows/s390x_qemu_big_endian_tests.yml) | The test suite on a big-endian CPU under QEMU. |
| [Docs site](../../.github/workflows/docs-site.yml) | The documentation compiles, its links resolve, and the site builds. See [Documentation](documentation.md). |

## Builds

Each of these builds the game for one platform and uploads the result as a workflow artifact. Those marked "release" also run when a GitHub release is published, build in Release mode, and attach the package to the release.

| Platform | Workflows |
| --- | --- |
| Linux | [x86_64](../../.github/workflows/Linux_x86_64.yml) (release), [x86](../../.github/workflows/Linux_x86.yml) (release), [AArch64](../../.github/workflows/Linux_aarch64.yml) (release), [x64 SDL1](../../.github/workflows/Linux_x86_64_SDL1.yml) |
| Windows | [MSVC x64](../../.github/workflows/Windows_MSVC_x64.yml), [MinGW x64](../../.github/workflows/Windows_MinGW_x64.yml), [MinGW x86](../../.github/workflows/Windows_MinGW_x86.yml), [XP](../../.github/workflows/Windows_XP_32bit.yml) (release), [9x](../../.github/workflows/Windows9x_MinGW.yml) (release) |
| macOS and iOS | [macOS arm64](../../.github/workflows/macOS_arm64.yml) (release), [macOS x86_64](../../.github/workflows/macOS_x86_64.yml) (release), [iOS](../../.github/workflows/iOS.yml) (release) |
| Android | [Android](../../.github/workflows/Android.yml) |
| Nintendo | [Switch](../../.github/workflows/switch.yml), [3DS](../../.github/workflows/3ds.yml), [Wii](../../.github/workflows/Wii.yml), all release |
| Sony | [PS4](../../.github/workflows/PS4.yml), [PS5](../../.github/workflows/PS5.yml), [PS Vita](../../.github/workflows/vita.yml), [PSP](../../.github/workflows/PSP.yml), all release |
| Microsoft | [Xbox One / Series](../../.github/workflows/xbox_one.yml), [original Xbox](../../.github/workflows/xbox_nxdk.yml), both release |
| Handhelds | [OpenDingux](../../.github/workflows/opendingux_release.yml), [RetroFW](../../.github/workflows/retrofw_release.yml), [Miyoo Mini](../../.github/workflows/miyoo_mini_release.yml), all release |
| Other | [Amiga M68K](../../.github/workflows/amiga-m68k.yml) (release), [source tarball](../../.github/workflows/src_dist_release.yml) (release) |

## Housekeeping

[Delete cache for a closed Pull Request](../../.github/workflows/cache-cleanup.yml) removes a pull request's build caches when it closes.
