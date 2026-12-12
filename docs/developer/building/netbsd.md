# NetBSD

## Installing dependencies

```
pkgin install cmake SDL2 libsodium libpng bzip2 googletest
```

## Compiling

```bash
cmake -S. -Bbuild -DCMAKE_BUILD_TYPE=Release
cmake --build build -j $(sysctl -n hw.ncpu)
```
