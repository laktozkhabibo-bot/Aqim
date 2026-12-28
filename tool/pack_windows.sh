#!/bin/sh
# Makes the Windows installer out of the program that .github/workflows/windows.yml
# built, and the mushaf fonts and recitation of this machine. Needs makensis (nsis).
# usage: tool/pack_windows.sh RELEASE_FOLDER VERSION
set -eu
root=$(cd "$(dirname "$0")/.." && pwd)
release=$(cd "$1" && pwd) version=$2
app=$root/build/windows-app/Aqim out=$root/build/deliver
assets=$app/data/flutter_assets/assets
rm -rf "$root/build/windows-app"
mkdir -p "$app" "$out"
cp -r "$release/." "$app/"
rm -f "$assets/quran/fonts/none.txt" "$assets/recitation/none.txt"
cp "$root"/assets/quran/fonts/*.ttf "$assets/quran/fonts/"
cp "$root"/assets/recitation/*.ogg "$assets/recitation/"
for file in audio/adhan.ogg recitation/114.ogg data/recitation_times.json data/recitation_sizes.json; do
  test -e "$assets/$file" || { echo "missing: $file" >&2; exit 1; }
done
makensis -V2 -DFILES="$app/*" -DOUT="$out/Aqim-$version-setup.exe" -DVERSION="$version" \
  -DICON="$root/windows/runner/resources/app_icon.ico" \
  -DSIZE="$(du -sk "$app" | cut -f1)" "$root/tool/installer.nsi"
ls -l "$out/Aqim-$version-setup.exe"
