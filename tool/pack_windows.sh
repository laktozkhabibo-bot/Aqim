#!/bin/sh
# Makes the Windows installer and the portable zip out of the program that
# .github/workflows/windows.yml built and the assets of this machine, which has
# the mushaf fonts and the recitation. Needs makensis (nsis) and zip.
# usage: tool/pack_windows.sh RELEASE_FOLDER VERSION
set -eu
root=$(cd "$(dirname "$0")/.." && pwd)
release=$(cd "$1" && pwd) version=$2
app=$root/build/windows-app/Aqim out=$root/build/deliver
rm -rf "$root/build/windows-app" "$root/build/windows-assets"
mkdir -p "$app" "$out"
(cd "$root" && flutter build bundle --release --target-platform=windows-x64 \
  --asset-dir=build/windows-assets > /dev/null)
cp -r "$release/." "$app/"
rm -rf "$app/data/flutter_assets"
cp -r "$root/build/windows-assets" "$app/data/flutter_assets"
# The program's own code is in data/app.so.
rm -f "$app"/data/flutter_assets/*.bin.d "$app"/data/flutter_assets/kernel_blob.bin \
  "$app"/data/flutter_assets/vm_snapshot_data "$app"/data/flutter_assets/isolate_snapshot_data
for file in assets/audio/adhan.ogg assets/recitation/114.ogg assets/quran/fonts; do
  test -e "$app/data/flutter_assets/$file" || { echo "missing: $file" >&2; exit 1; }
done
rm -f "$out/Aqim-$version-windows.zip"
(cd "$app/.." && zip -qr -1 "$out/Aqim-$version-windows.zip" Aqim)
makensis -V2 -DFILES="$app/*" -DOUT="$out/Aqim-$version-setup.exe" -DVERSION="$version" \
  -DICON="$root/windows/runner/resources/app_icon.ico" \
  -DSIZE="$(du -sk "$app" | cut -f1)" "$root/tool/installer.nsi"
ls -l "$out"/Aqim-"$version"-*
