"""Run reviewed fixtures in the trees from inputs.sh. JSON on stdout, failed suites on stderr."""
import json, sys, subprocess
from pathlib import Path
from audit import audit, inputs, strict, check

root = Path(sys.argv[1]).resolve()
here = Path(__file__).resolve().parent
adr = root/'24/docs/architecture/suspensions'
beta = Path('beta/mvp-1702')
report = {}

def run(name, *cmd, expected=None, total=None, cwd=root):
    p = subprocess.run(cmd, cwd=cwd, text=True, capture_output=True, timeout=120)
    ok = p.returncode==0
    detail = ''
    if expected:
        ok = ok and expected in p.stdout
        detail = expected if ok else ''
    if total and ok:
        data = strict(p.stdout)
        ok = len(data['results'])==data['total']==data['passed']==total and all(x['pass'] for x in data['results'])
        detail = f"{data['passed']}/{total}"
    if not ok:
        print(name,p.stderr[-1000:],file=sys.stderr)
        if 'test.mjs:247:' in p.stderr:
            detail = 'test.mjs:247'
    report[name] = dict(ok=ok, detail=detail, exit=p.returncode)

files = sorted(p for tree in ['21','22','24','main'] for p in (root/tree).rglob('*.json'))
check(files,'no JSON')
for path in files:
    strict(path.read_bytes())
report['JSON'] = dict(ok=True, files=len(files))
coverage = audit(*inputs(root))
report['A2/A3/A5'] = dict(ok=coverage['released']==0 and coverage['replay_additions']==0,
                         routes=coverage['routes'])
run('mutations',sys.executable,'-B',here/'test_audit.py',root)
run('M0 synthetic',sys.executable,adr/'l1/m0_verify_archive.py','--selftest',expected='5/5')
run('L1 synthetic',sys.executable,adr/'l1/l1_checks.py',adr,expected='32/32 PASS')
run('1711 sync','node',root/'main'/beta/'tests/sync-1711.mjs',root/'1708'/beta,root/'1709'/beta,total=61)
run('1711 docs','node',root/'main'/beta/'tests/docs-1711.mjs',root/'1710'/beta,total=12)
run('stable','node','test.mjs',cwd=root/'main')
run('stable diagnostic only','node','--input-type=module','-e',"""
import assert from 'node:assert/strict';
import {initial} from './gravity/store.js';
import {references,preload,floatXRebound} from './gravity/engine.js';
const x=initial(); x.garage.variant='FLOAT';
const s=preload(x), a=references(x.garage,x.profile,s);
assert.equal(a.rear.pressure,165);
assert.equal(floatXRebound(x.garage,s,a.rear.pressure),7);
""",cwd=root/'main')
print(json.dumps(report,indent=2))
sys.exit(int(not all(x['ok'] for x in report.values())))
