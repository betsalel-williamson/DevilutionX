# DOS

Cross-compile for DOS from Linux using DJGPP GCC 14.2.0. The build uses SDL3-dos
(a DOS port of SDL3) with VESA video and Sound Blaster 16 audio.

### Installing the DJGPP toolchain (once)

~~~ bash
Packaging/windows/dos-prep.sh
~~~

This builds and installs the DJGPP cross-compiler. After installation, make sure
`i586-pc-msdosdjgpp-gcc` (or `i386-pc-msdosdjgpp-gcc`) is on your `PATH`.

### Compiling

~~~ bash
cmake -S. -Bbuild-dos \
  -DCMAKE_TOOLCHAIN_FILE=CMake/platforms/djcpp.toolchain.cmake \
  -DCMAKE_BUILD_TYPE=Release \
  -DBUILD_TESTING=OFF
cmake --build build-dos -j $(getconf _NPROCESSORS_ONLN)
~~~

Output: `build-dos/devx.exe` (≈ 5 MB DJGPP executable).

### Running in DOSBox

1. Copy the CWSDPMI DPMI host next to the executable:
   ~~~ bash
   cp /path/to/CWSDPMI.EXE build-dos/
   ~~~

2. Place `spawn.mpq` ([shareware](../../glossary/shareware.md)) or `DIABDAT.MPQ` (full game) in `build-dos/`.

3. Run:
   ~~~ bash
   dosbox -c "MOUNT C build-dos" -c "C:" -c "devx.exe"
   ~~~

Useful flags:
- `devx.exe --verbose --log-to-file DEBUG.LOG` to write verbose log to a file

### Known limitations

- **MP3 too slow for real-time:** dr_mp3 compiles but real-time stream-decoding
  drops the game to ~4.5 fps. Use WAV-only [MPQ](../../glossary/mpq.md) files on DOS.
