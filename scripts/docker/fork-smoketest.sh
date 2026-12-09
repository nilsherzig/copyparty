#!/bin/bash
# smoketest for an image built from Dockerfile.fork; usage: fork-smoketest.sh IMAGE
# with E2E=1 it also runs tests/e2e/nui.js (needs node + playwright)
set -euo pipefail
img=$1
c=$(docker run -d --user 1000 --read-only --tmpfs /tmp --tmpfs /w:mode=1777 -p "127.0.0.1:${PORT:-3923}:3923" "$img" \
    -v /w::rwmd,u -a u:pw -e2dsa --wram --no-robots)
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

if [ "${E2E:-}" = 1 ]; then
    node "$(dirname "$0")/../../tests/e2e/nui.js" "$u" u pw
fi
echo OK
