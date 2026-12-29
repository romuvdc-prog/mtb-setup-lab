#!/bin/bash
# Lectures GitHub publiques seulement. Ne pas exécuter les suites de code non relu.
set -euo pipefail
out=${1:?répertoire neuf attendu}
mkdir -m 700 "$out"
while read -r dir sha; do
  mkdir "$out/$dir"
  curl -fsSL --retry 2 "https://codeload.github.com/romuvdc-prog/mtb-setup-lab/tar.gz/$sha" |
    tar xz --strip-components=1 -C "$out/$dir"
done <<'REFS'
21 f7319e2ac3700f567d0ec64b715fc32432fe1175
22 0623cd756e61b550f86a59659d56cdf39dda946a
24 7ec17aca20502e10e346753b69e5e70591d010c3
1708 f188a7494d4d05e704f5bc2a54c41f959c875512
1709 07c9953ba957c353d561753c333f762cf527e7f7
1710 00ae45e4b5c2c59f122ff61d57287c3bd5f99008
main 9e236a358d36640093d7824bdd662d1181be7057
REFS
