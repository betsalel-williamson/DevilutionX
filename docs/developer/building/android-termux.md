# Android Termux

## Installing dependencies on Debian and Ubuntu

```
pkg i which getconf cmake gettext libsodium sdl2 sdl2-image zlib bzip2
```

## If you want to build the devilutionX.mpq File (optional)

```
NOSUDO=1 tools/build_and_install_smpq.sh
```

## Compiling

```bash
cmake -S. -Bbuild -DCMAKE_BUILD_TYPE=Release -DDEVILUTIONX_SYSTEM_BENCHMARK=OFF
cmake --build build -j $(nproc)
```
