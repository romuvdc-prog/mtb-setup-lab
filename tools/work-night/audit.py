"""Offline cross-check. The index contains metadata only. No import API."""
import datetime, hashlib, json, subprocess, sys
from collections import Counter
from pathlib import Path
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parent
FILES = [
    '21/data/kb-suspensions/lot1/evidence-candidates.json',
    '21/data/kb-suspensions/lot2/fox-evidence-2024-2027.json',
    '21/data/kb-suspensions/mvp/fox-rockshox-candidates.json',
    '21/data/kb-suspensions/mvp/fox38-my26-confirmations.json',
    '22/docs/architecture/suspensions/mvp-attribute-mapping.json',
    '24/docs/architecture/suspensions/l1/a5_preflight.mjs']
PINS = ['67375966a59083807db4e4197a69d3730711cf80',
        '93cfeafaebd74a13f386c7f38556e401aba3d9e6',
        '3644eca87cbba7ccb317f132988a5eb75d0f5166',
        'b7433c4e214c3f14f3208e8add90317b313e2b35',
        '6002c1675f23213c8ffee4626f7ca9a805bd3f78',
        'd26728dd86156262cb2177dfe2a1cdd862d5ce5e']

def check(ok, reason):
    if not ok:
        raise ValueError(reason)

def pairs(items):
    result = {}
    for key, value in items:
        check(key not in result, 'duplicate JSON key')
        result[key] = value
    return result

def strict(raw):
    return json.loads(raw, object_pairs_hook=pairs,
                      parse_constant=lambda _: check(False, 'non-finite number'))

def inputs(base):
    paths = [base / f for f in FILES]
    for path, pin in zip(paths, PINS):
        raw = path.read_bytes()
        check(hashlib.sha1(b'blob %d\0' % len(raw) + raw).hexdigest() == pin, 'changed '+path.name)
    a3 = strict(subprocess.check_output(['node', paths[-1], *paths[:2]]))
    check(len(a3['tests']) == 10 and all(t['pass'] for t in a3['tests']), 'A3 tests')
    return [strict(p.read_bytes()) for p in paths[:-2]], strict(paths[-2].read_bytes()), a3['results']

def unique(items, key):
    index = {}
    for item in items:
        k = key(item)
        check(k not in index, 'duplicate ID')
        index[k] = item
    return index

def unit(f, lot):
    p = f['property']
    groups = {
        'psi': 'pressure_max pressure_start pressure_start_range pressure_start_ebike_delta',
        'click': 'compression_click_bounds rebound_advertised_clicks rebound_start lsc_click_bounds hsc_start lsc_start lsc_factory_open_clicks lsr_factory_open_clicks lsr_announced_clicks lsc_announced_clicks msc_announced_clicks msc_factory_open_clicks',
        'position': 'lever_positions hbo_positions hsc_positions compression_modes',
        '%': 'sag_target hbo_active_last_stroke',
        'mm': 'offset travel_ambiguity stanchion travel',
        'count': 'air_chambers_count spacer_configuration',
        'lbf/in': 'high_rate_adapter_threshold', 'in': 'wheel',
        None: 'lsc_present air_to_coil_frame_approval_required damper_options pressure_start_rule manufacturer_ref air_pressure_command msc_independent preload_present click_origin hsc_external_adjustable lsc_independent external_controls spring_pressure_command fill_sequence external_adjusters emtb_approved hbo_external_adjustable'}
    if p == 'preload_max':
        return 'turn' if lot == 2 else 'mm'
    if p == 'compression_start':
        return None if f['evidence_state']=='conditional' else 'click'
    return {k:u for u, names in groups.items() for k in names.split()}[p]

def audit(data, mapping, prior):
    by_id = lambda x:x['id']
    keyed = lambda x:(x['lot'], x['id'])
    routes = unique(mapping['facts'], keyed)
    variants = unique(mapping['variants'], keyed)
    a3 = unique(prior['rows'], by_id)
    skus, index, summary = set(), {}, {}
    missing = Counter()
    for lot,d in enumerate(data, 1):
        check(d['status']=='brouillon','status')
        facts = unique(d['facts'], by_id)
        models = unique(d['variants'], by_id)
        ds = mapping['datasets'][lot-1]
        check((ds['lot'],ds['path'],ds['blob'],ds['facts'],ds['variants'])==
              (lot,FILES[lot-1][3:],PINS[lot-1],len(facts),len(models)), 'contract dataset')
        for x in [*facts.values(), *models.values()]:
            check(x['status']=='brouillon' and x.get('publishable',False) is False,'promotion')
            s = d['sources'].get(x['source'])
            check(s and urlparse(s['url']).scheme=='https' and urlparse(s['url']).hostname and x['locator'].strip(), 'source')
            datetime.date.fromisoformat(s.get('checked_on') or s['collected_on'])
        for v in models.values():
            r = variants.pop((lot,v['id']))
            check(r['status']=='brouillon' and r['publishable'] is False, 'identity status')
            if lot >= 3:
                check((r['manufacturerRef'],r['modelYear'],r['modelCode'],r['manufacturer'],r['identityKind'],r['documentModelYear'])==
                      (None,None,v['model_code'],v['manufacturer'],'model-code',v.get('document_model_year')), 'identity scope')
                check(v['sku'] is None and v['model_year'] is None, 'inferred identity')
                continue
            sku = (v['manufacturer'],v['manufacturer_ref'])
            check(sku not in skus and all(sku),'duplicate SKU')
            skus.add(sku)
            check((*sku,v['model_year'],False)==(r['manufacturer'],r['manufacturerRef'],r['modelYear'],r['publishable']), 'SKU mismatch')
        codes = unique(models.values(),lambda v:v['model_code']) if lot>=3 else {}
        for pos,f in enumerate(facts.values()):
            p,state = f['property'],f['evidence_state']
            check(f['unit']==unit(f, lot),'unit '+f['id'])
            check(state in ('documented','unknown','conditional','conflict'), 'state')
            check((f['value'] is None)==(state in ('unknown','conflict')), 'null '+f['id'])
            key = (lot,f['id'])
            rule = mapping['rules'].get(p)
            r = routes.pop(key)
            check(r['publishable'] is False and r['status']=='brouillon','promotion')
            check((p,state,f['source'],f.get('variant'))==
                  (r['property'],r['evidenceState'],r['sourceKey'],r['variantRef']), 'mapping '+f['id'])
            check(rule and all(rule[k]==r[k] for k in ['targetKind','attributeKey']), 'route '+f['id'])
            route = 'mapped'
            if lot < 3:
                old = a3.pop(f['id'])
                check((p,state,False)==(old['property'],old['evidenceState'],old['releaseEligible']), 'A3 drift')
            else:
                check(r['scopeRef']==f'/facts/{pos}/scope' and r['variantRef'] is None, 'scope pointer')
                check(type(f['revision']) is int and f['revision']>0, 'revision')
                check(f['scope']['sku'] is None, 'scope SKU')
                code = f['scope'].get('model_code')
                if code:
                    check(code in codes and codes[code]['manufacturer']==f['scope']['manufacturer'],'model code')
                if state=='unknown':
                    missing[p]+=1
            index[key]=(p,state,route,f['source'],f['locator'])
        summary[str(lot)]=dict(facts=len(facts), variants=len(models),
            states=dict(Counter(f['evidence_state'] for f in facts.values())),
            sources=len(d['sources']), no_document_hash=sum(not s.get('document_sha256') for s in d['sources'].values()))
    check(not routes and not variants and not a3, 'unconsumed routes')
    def stage(target):
        for k,row in index.items():
            check(target.setdefault(k,row)==row, 'conflicting replay')
    target={}
    stage(target)
    first=target.copy()
    stage(target)
    check(target==first,'replay')
    return dict(lots=summary, routes=dict(Counter(x[2] for x in index.values())),
                unknown=dict(missing),
                sku_candidates=len(skus), staged_metadata=len(target), replay_additions=0,
                released=0, review=[dict(lot=k[0],id=k[1],state=r[1],route=r[2])
                for k,r in index.items() if r[1]!='documented' or r[2]!='mapped'])

if __name__=='__main__':
    print(json.dumps(audit(*inputs(Path(sys.argv[1]))),indent=2))
