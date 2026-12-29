#!/bin/sh
# Depuis la racine du dépôt. Profil navigateur éphémère, sans données pilote.
set -eu
node gravity/check-theme.mjs
node tests/mvp/checks.mjs
node tests/mvp/rock.mjs
node tests/mvp/rls.mjs
work=$(mktemp -d)
ln -s "$PWD/gravity" "$work/gravity"
ln -s "$PWD/gravity" "$work/beta"
python -m http.server 8281 --bind 127.0.0.1 --directory "$work" >"$work/http.log" 2>&1 &
server=$!
trap 'kill "$server" 2>/dev/null || true; rm -rf "$work"' EXIT
sleep 1
kill -0 "$server"
for test in gravity/test-controls.py gravity/test-ui.py tests/mvp/oauth.py tests/mvp/accounts.py tests/mvp/transfer.py tests/mvp/partial.py tests/mvp/backup.py tests/mvp/zeb.py; do
 python "$test"
done
for width in 320 375 390 414 430 768; do
 python tests/mvp/trail.py "$width"
done
