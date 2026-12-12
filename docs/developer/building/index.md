# Building

DevilutionX builds with CMake 3.22 or later and a C++23 compiler. You don't need the game's data to build it, only to play or to run the tests that load it ([Testing](../testing.md)).

## Get the source

Clone the repository:

```sh
git clone https://github.com/diasurgical/DevilutionX.git
cd DevilutionX
```

Each release also ships a source package, `devilutionx-src.tar.xz`. It holds the vendored dependencies, the version information and a prebuilt `devilutionx.mpq`, and it suits Linux distribution packagers best.

## The common build

On a desktop system with the dependencies installed, the build is the same everywhere:

```sh
cmake -S. -Bbuild -DCMAKE_BUILD_TYPE=Release
cmake --build build -j $(getconf _NPROCESSORS_ONLN)
```

The pages below say which dependencies to install, and which toolchain or extra steps each system needs. [CMake options](cmake-options.md) lists the switches that every build takes.

## Desktop systems

- [Linux](linux.md)
- [Windows via Visual Studio](windows-visual-studio.md)
- [Windows via MinGW](windows-mingw.md)
- [macOS](macos.md)
- [macOS 10.4 Tiger](macos-tiger.md)
- [FreeBSD](freebsd.md)
- [NetBSD](netbsd.md)
- [OpenBSD](openbsd.md)
- [Haiku](haiku.md)
- [DOS](dos.md)
- [Amiga via Docker](amiga.md)
- [Emscripten](emscripten.md), for the browser

## Phones and tablets

- [Android](android.md)
- [Android Termux](android-termux.md)
- [iOS](ios.md)

## Consoles and handhelds

- [Nintendo Switch](nintendo-switch.md)
- [Nintendo 3DS](nintendo-3ds.md)
- [PlayStation Vita](playstation-vita.md)
- [PlayStation Portable](playstation-portable.md)
- [Xbox One/Series](xbox-one.md)
- [OpenDingux / RetroFW](opendingux-retrofw.md)
- [Miyoo Mini](miyoo-mini.md)
- [Clockwork PI GameShell](clockworkpi-gameshell.md)

The PlayStation 4, PlayStation 5, Nintendo Wii and original Xbox ports have no written guide yet. Their CI workflows in [`.github/workflows/`](../../../.github/workflows/) show the exact build commands, and their packaging files are in [`Packaging/`](../../../Packaging/).
