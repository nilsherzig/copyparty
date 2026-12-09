#!/bin/bash
# smoketest for the image from `nix build .#image`; usage: fork-smoketest.sh IMAGE
# with E2E=1 it also runs tests/e2e/nui.js (needs node + playwright)
# fails if the image holds an executable other than copyparty, python, ffmpeg, ffprobe
set -euo pipefail
img=$1
c=$(docker run -d --user 1000 --read-only --tmpfs /tmp --tmpfs /w:mode=1777 -p "127.0.0.1:${PORT:-3923}:3923" "$img" \
    -v /w::rwmd,u -a u:pw -e2dsa -e2ts --wram --no-robots)
trap 'rc=$?; [ $rc -eq 0 ] || docker logs "$c" 2>&1 | tail -n 40; docker rm -f "$c" >/dev/null' EXIT
u="http://127.0.0.1:${PORT:-3923}"

for _ in $(seq 1 100); do curl -fs -o /dev/null $u/?ls -H 'PW: pw' && break; sleep 0.2; done

chk() {
    echo "== $1"
    shift
    out=$(curl -s -A "Mozilla/5.0" -w '\n%{http_code}' "$@")
    printf '%s\n' "$out" | tail -n 1
    printf '%s\n' "$out" | grep -q -- "$pat" || { echo "FAIL: '$pat' not found"; exit 1; }
}
pat='id="app"';     chk "login page without credentials" -H 'Sec-Fetch-Site: none' $u/
pat='id="app"';     chk "nui listing" -H 'PW: pw' $u/
pat='"dirs"';       chk "?ls json" -H 'PW: pw' "$u/?ls"
pat='id="gonui"';   chk "classic ui via cookie" -H 'PW: pw' -H 'Cookie: cpui=c' $u/
pat='^200$';        chk "nui.js" --compressed -o /dev/null $u/.cpr/w/nui.js
pat='^200$';        chk "nui.css" --compressed -o /dev/null $u/.cpr/w/nui.css
pat='^200$';        chk "classic browser.js" --compressed -o /dev/null $u/.cpr/w/browser.js
pat='^200$';        chk "webdeps (prism)" --compressed -o /dev/null $u/.cpr/w/deps/prism.js

echo "== executables in the image"
# regular files with an x bit, except shared libraries and files docker creates
bad=$(docker export "$c" | tar -tv | awk '$1 ~ /^-..[xs]/ {print $NF}' |
    grep -Ev '(\.so(\.[0-9.]+)?|/(copyparty|\.copyparty-wrapped|python3(\.[0-9]+)?|ffmpeg|ffprobe))$' |
    grep -Ev '^(\.dockerenv|dev/console|etc/(hosts|hostname|resolv\.conf))$' || true)
[ -z "$bad" ] || { printf 'FAIL: unexpected executables:\n%s\n' "$bad"; exit 1; }

echo "== media: thumbnails and tags"
m=$(dirname "$0")/../../tests/e2e/media
for f in pic.jpg clip.mp4 tone.mp3; do curl -fs -o /dev/null -H 'PW: pw' -T "$m/$f" $u/; done
for f in pic.jpg clip.mp4 tone.mp3; do
    ct=$(curl -fs -o /dev/null -w '%{content_type}' -H 'PW: pw' "$u/$f?th=j")
    echo "$f?th=j $ct"
    [ "$ct" = image/jpeg ] || { echo "FAIL: no thumbnail for $f"; exit 1; }
done
for _ in $(seq 1 50); do
    tags=$(curl -fs -H 'PW: pw' "$u/?ls" | grep -o '"title": *"Testton"' || true)
    [ -n "$tags" ] && break; sleep 0.2
done
echo "tone.mp3 $tags"
[ -n "$tags" ] || { echo "FAIL: no media tags for tone.mp3"; exit 1; }

if [ "${E2E:-}" = 1 ]; then
    node "$(dirname "$0")/../../tests/e2e/nui.js" "$u" u pw
fi
echo OK
