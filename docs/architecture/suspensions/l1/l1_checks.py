"""L1 QA only: synthetic fixtures; no database, network, or publication.
Run: python l1_checks.py <ADR directory>. Requires installed jsonschema 4.26.0.
Not the production semantic validator; TEST registry is provisional pending A2.
"""
import copy, hashlib, json, sys
from decimal import Decimal
from pathlib import Path
from importlib.metadata import version
from jsonschema import Draft202012Validator, FormatChecker
from referencing import Registry, Resource

root = Path(sys.argv[1])
assert version('jsonschema') == '4.26.0'
expected = {'contract.schema.json':'cbee66730d462cb663471b4075bee39cb3b670dc',
 'release.schema.json':'80b722c2548f878b4b497febce9058caf3392b6c',
 'fixtures/two-controls.json':'22a92e2344105a19cfc5c985c3cd9033c17815fb',
 'fixtures/negative-cases.json':'361f72c6a75fc7b75c934707430a1cf8d61f2359'}
def read(name):
    raw = (root/name).read_bytes()
    assert hashlib.sha1(b'blob '+str(len(raw)).encode()+b'\0'+raw).hexdigest()==expected[name], name
    return json.loads(raw)
schema, release = read('contract.schema.json'), read('release.schema.json')
base, cases = read('fixtures/two-controls.json'), read('fixtures/negative-cases.json')['cases']
for s in (schema, release): Draft202012Validator.check_schema(s)
reg = Registry().with_resources([(s['$id'],Resource.from_contents(s)) for s in (schema,release)])
v = Draft202012Validator(schema,registry=reg,format_checker=FormatChecker())
r = Draft202012Validator(release,registry=reg,format_checker=FormatChecker())

def pointer(obj, path):
    for key in path.split('/')[1:]:
        key=key.replace('~1','/').replace('~0','~')
        obj=obj[int(key)] if isinstance(obj,list) else obj[key]
    return obj

def patch(ops):
    d=copy.deepcopy(base)
    for op in ops:
        parent,key=op['path'].rsplit('/',1); obj=pointer(d,parent)
        if isinstance(obj,list):
            if op['op']=='add': obj.insert(int(key),op['value'])
            else: obj[int(key)]=op['value']
        else: obj[key]=op['value']
    return d

def unique(items):
    ids=[x['id'] for x in items]
    if len(set(ids))!=len(ids): raise ValueError('duplicate ID')
    return set(ids)

def acyclic(graph):
    visiting,done=set(),set()
    def visit(k):
        if k in visiting: raise ValueError('cycle')
        if k in done:return
        if k not in graph:raise ValueError('orphan')
        visiting.add(k)
        for n in graph[k]:visit(n)
        visiting.remove(k);done.add(k)
    for k in graph:visit(k)

def semantic_subset(d,profile='TEST'):
    # Deliberately only invariants exercised by the R3 fixture, not full contract.
    tech=unique(d['technologies']); ids=unique(d['commands']); proofs=unique(d['evidence'])
    for e in d['evidence']:
        for p in e['fieldPaths']:pointer(d,p)
        if profile=='RELEASE' and e['sourceKind']=='fixture':raise ValueError('fixture forbidden')
    acyclic({t['id']:[t['parentId']] if t['parentId'] else [] for t in d['technologies']})
    for t in d['technologies']:
        if not set(t['evidenceIds'])<=proofs:raise ValueError('proof')
    for c in d['commands']:
        if c['technologyId'] not in tech or not set(c['evidenceIds'])<=proofs:raise ValueError('orphan')
        if not set(c['dependsOn'])<=ids:raise ValueError('dependency')
        q=c['range']; n=c['positionsCount']
        if q['kind']=='bounded':
            a,b,s=(Decimal(str(q[k])) for k in ('min','max','step'))
            if a>b or s<=0 or (b-a)%s:raise ValueError('range')
            if n is not None and n!=1+(b-a)/s:raise ValueError('positions')
        if c['valueType']=='enum' and n is not None and n!=len(unique(c['options'])):raise ValueError('positions')
    acyclic({c['id']:c['dependsOn'] for c in d['commands']})

def semantic_ok(d,profile='TEST'):
    try:semantic_subset(d,profile);return True
    except (ValueError,KeyError,IndexError,TypeError):return False

checks=[]
def check(name,ok):
    checks.append((name,bool(ok))); print(f'{name}: '+('PASS' if ok else 'FAIL'))
check('positive structural + targeted semantic',v.is_valid(base) and semantic_ok(base))
for c in cases:
    d=patch(c['patch']); stage=c['stage']; valid=v.is_valid(d)
    ok=not valid if stage=='schema' else valid and not semantic_ok(d,c.get('profile','TEST'))
    check(c['id']+' '+stage,ok)

def envelope_ok(e):
    keys=('releaseId','schemaVersion','registryBundleId','registryDigest')
    return len({x['variantId'] for x in e['variants']})==len(e['variants']) and all(all(x[k]==e[k] for k in keys) for x in e['variants'])
e={k:base[k] for k in ('releaseId','schemaVersion','registryBundleId','registryDigest')};e.update(digest='0'*64,variants=[base])
check('envelope structural + identity subset',r.is_valid(e) and envelope_ok(e))
for name,change in [('release mismatch',dict(releaseId='different')),('duplicate variant',dict(variants=[base,base])),('registry mismatch',dict(registryDigest='1'*64))]:
    d={**e,**change};check(name,r.is_valid(d) and not envelope_ok(d))
# Pure truth-table oracle, not the future AST evaluator. U = None.
T,F,U=True,False,None
states=(T,U,F); expected_all=((T,U,F),(U,U,F),(F,F,F));expected_any=((T,T,T),(T,U,U),(T,U,F))
for i,a in enumerate(states):
    for j,b in enumerate(states):
        x=F if F in (a,b) else U if U in (a,b) else T
        y=T if T in (a,b) else U if U in (a,b) else F
        check(f'3VL {a}/{b}',x is expected_all[i][j] and y is expected_any[i][j])
for a,z in [(T,F),(F,T),(U,U)]:check(f'3VL not {a}',(None if a is None else not a) is z)
try:acyclic({'a':['b'],'b':['c'],'c':['a']}); ok=False
except ValueError:ok=True
check('cycle 3 nodes',ok)
print(f'JSON Schema 2020-12 / jsonschema {version("jsonschema")} ; {sum(ok for _,ok in checks)}/{len(checks)} PASS')
sys.exit(0 if all(ok for _,ok in checks) else 1)
