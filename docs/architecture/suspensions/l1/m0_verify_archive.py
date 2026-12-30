"""Offline verifier; no connection, export, execution or restore of SQL.
Private ledger.json is exact SELECT version,name,statements export, outside Git.
Bootstrap SHA-256 must come from an independently approved A4 baseline.
Usage: python m0_verify_archive.py manifest.json ledger.json bootstrap.sql approved_bootstrap_sha256
"""
import hashlib,json,sys
from pathlib import Path

def verify(expected,rows,bootstrap,approved):
    if len(approved)!=64 or any(c not in '0123456789abcdef' for c in approved):
        raise ValueError('A4 bootstrap SHA-256 required')
    if not bootstrap or hashlib.sha256(bootstrap).hexdigest()!=approved:
        raise ValueError('bootstrap absent or different from approved baseline')
    if len(rows)!=len(expected):raise ValueError('ledger count')
    for e,r in zip(expected,rows):
        if (e['version'],e['name'])!=(r['version'],r['name']):raise ValueError('ledger identity/order')
        if len(r['statements'])!=e['statement_count'] or not all(isinstance(s,str) for s in r['statements']):raise ValueError('ledger statements')
        raw='\n'.join(r['statements']).encode('utf-8')
        if hashlib.sha256(raw).hexdigest()!=e['sha256']:raise ValueError('ledger SHA-256')
    return len(rows)

def selftest():
    import copy
    bootstrap=b'-- synthetic bootstrap only\n'; sha=hashlib.sha256(bootstrap).hexdigest()
    r=[dict(version='001',name='synthetic',statements=['SELECT 1;'])]
    e=[dict(version='001',name='synthetic',statement_count=1,sha256=hashlib.sha256(b'SELECT 1;').hexdigest())]
    assert verify(e,r,bootstrap,sha)==1
    bad=copy.deepcopy(r);bad[0]['statements'][0]='SELECT 2;'
    for rows,b,h in [(bad,bootstrap,sha),([],bootstrap,sha),(r,b'',sha),(r,bootstrap,'')]:
        try:verify(e,rows,b,h)
        except ValueError:continue
        raise AssertionError('unsafe acceptance')
    print('M0 archive verifier: 5/5 synthetic controls PASS; no actual archive validated')

if __name__=='__main__':
    if sys.argv[1:]==['--selftest']:selftest()
    else:
        try:
            manifest,ledger,bootstrap,sha=sys.argv[1:]
            count=verify(json.loads(Path(manifest).read_bytes()),json.loads(Path(ledger).read_bytes()),Path(bootstrap).read_bytes(),sha)
            print(f'{count} ledger entries + approved bootstrap verified; restoration remains separate')
        except (ValueError,KeyError,TypeError,OSError) as exc:
            # Do not log paths, SQL or contents from a private archive.
            print('M0 STOP: archive missing or mismatched',file=sys.stderr);sys.exit(1)
