#!/bin/bash
# Debian 13 amd64, packages extraits sans root, sans installation système.
set -euo pipefail
dest=${1:?répertoire neuf requis}
mkdir -m 700 "$dest"
cd "$dest"
for kind in server client; do
  name=postgresql-17
  hash=72443dcedfa0bdfa79dafdf414c18498b89929eeee1555e987c87154f3082fea
  if [[ $kind = client ]]; then
    name=postgresql-client-17
    hash=53466b127f3f6e95c7a30352db7fcdd7b83d2143a03efbdcd005032b5047aa83
  fi
  curl -fsSL --retry 2 "https://deb.debian.org/debian/pool/main/p/postgresql-17/${name}_17.12-0+deb13u1_amd64.deb" -o "$kind.deb"
  echo "$hash  $kind.deb" | sha256sum -c -
  dpkg-deb -x "$kind.deb" .
done
usr/lib/postgresql/17/bin/postgres --version
