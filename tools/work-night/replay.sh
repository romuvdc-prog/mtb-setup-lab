#!/bin/bash
# Préparer les entrées séparément. Aucune connexion externe pendant cette campagne.
set -euo pipefail
[[ $# = 2 && $EUID != 0 ]]
inputs=$(realpath "$1")
bin=$(realpath "$2")
cd "$(dirname "$0")"
umask 077
scratch=$(mktemp -d /tmp/work-night.XXXXXXXX)
trap 'rm -rf -- "$scratch"' EXIT
bash cold.sh "$bin" >&2
bash smoke.sh "$bin" >&2
python -B audit.py "$inputs" >"$scratch/coverage"
python - "$scratch/coverage" <<'PY'
import json,sys
from pathlib import Path
summary=json.loads(Path(sys.argv[1]).read_text())
summary.pop('review')
if summary!=json.loads(Path('coverage.json').read_text()):
    raise SystemExit('Coverage drift: review before updating pinned results')
PY
python -B qa.py "$inputs"
