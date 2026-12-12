# FreeBSD

## Installing dependencies

```
pkg install cmake sdl2 libsodium libpng bzip2 googletest
```

## Compiling

```bash
cmake -S. -Bbuild -DCMAKE_BUILD_TYPE=Release
cmake --build build -j $(sysctl -n hw.ncpu)
```
