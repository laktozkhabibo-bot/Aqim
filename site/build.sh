#!/bin/sh
# Gathers the site and the cut-up APK into build/site, ready to upload.
# usage: site/build.sh build/deliver/Aqim-1.2.1.apk 1.2.1
set -eu
apk=$1 version=$2 part=20000000
out=$(dirname "$0")/../build/site
rm -rf "$out"
mkdir -p "$out/public/apk/$version"
cp -r "$(dirname "$0")/public/." "$out/public/"
cp "$(dirname "$0")/worker.js" "$(dirname "$0")/wrangler.jsonc" "$out/"
split -b $part -d -a 1 --additional-suffix=.bin "$apk" "$out/public/apk/$version/"
printf 'export default {"version":"%s","size":%s,"part":%s,"sha256":"%s"};\n' \
  "$version" "$(stat -c %s "$apk")" $part "$(sha256sum "$apk" | cut -d' ' -f1)" > "$out/apk.js"
cat "$out/apk.js"
