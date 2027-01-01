#!/bin/sh
# Gathers the site and the cut-up app files into build/site, ready to upload.
# usage: site/build.sh build/deliver/Aqim-2.0.0.apk build/deliver/Aqim-2.0.0-setup.exe
set -eu
apk=$1 exe=$2 part=20000000
out=$(dirname "$0")/../build/site
rm -rf "$out"
mkdir -p "$out/public"
cp -r "$(dirname "$0")/public/." "$out/public/"
cp "$(dirname "$0")/worker.js" "$(dirname "$0")/wrangler.jsonc" "$out/"
python3 -I "$(dirname "$0")/privacy.py" "$(dirname "$0")/../assets/data/privacy.txt" "$out/public/privacy"
cut_up() { # address, file, type
  name=$(basename "$2")
  mkdir -p "$out/public/parts/$name"
  split -b $part -d -a 2 --additional-suffix=.bin "$2" "$out/public/parts/$name/"
  printf '  "%s": {"name":"%s","type":"%s","size":%s,"part":%s,"sha256":"%s"},\n' \
    "$1" "$name" "$3" "$(stat -c %s "$2")" $part "$(sha256sum "$2" | cut -d' ' -f1)"
}
{
  echo 'export default {'
  cut_up /Aqim.apk "$apk" application/vnd.android.package-archive
  cut_up /Aqim-setup.exe "$exe" application/vnd.microsoft.portable-executable
  echo '};'
} > "$out/downloads.js"
cat "$out/downloads.js"
