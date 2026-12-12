# OpenBSD

## Installing dependencies

```
pkg_add cmake sdl2 libsodium png bzip2 gmake gtest
```

## Compiling

```bash
cmake -S. -Bbuild -DCMAKE_MAKE_PROGRAM=gmake -DCMAKE_BUILD_TYPE=Release
cmake --build build -j $(sysctl -n hw.ncpuonline)
```
