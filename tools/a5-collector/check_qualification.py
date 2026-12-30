"""Cross-check A2 pointers against A5 collector output. No eligibility decisions."""
import json
import sys
from pathlib import Path

import collector as c


def check(condition, message):
    if not condition:
        raise ValueError(message)


def verify(contract, root):
    check(contract['status'] == 'candidate', 'unexpected contract status')
    lot2 = c.read_json(root / 'data/kb-suspensions/lot2/fox-evidence-2024-2027.json')
    lot4 = c.read_json(root / 'data/kb-suspensions/mvp/fox38-my26-confirmations.json')
    records = list(c.legacy(lot4))
    previous = list(c.legacy(lot2))
    check(len(contract['rows']) == len(records) == 8, 'incomplete lot 4')
    seen = set()
    overlaps = []
    for rule in contract['rows']:
        key = rule['id']
        check(key not in seen and rule['requiredProof'], 'duplicate or missing proofs')
        seen.add(key)
        ptr = rule['sourcePointer']
        index = int(ptr['path'].split('/')[-1])
        path = f'/facts/{index}'
        check(0 <= index < len(records) and ptr['lot'] == 4 and
              ptr['path'] == path and ptr['scopePath'] == path + '/scope', 'invalid pointer')
        row = records[index]
        check(row['record_id'] == key and row['scope'] == lot4['facts'][index]['scope']
              and row['scope'].get('sku') is None, 'identity or scope changed')
        for link in rule['overlap']:
            matches = [p for p in previous if p['record_id'] == link['id']]
            check(link['lot'] == 2 and len(matches) == 1 and
                  link['relationship'] == 'potential-confirmation-same-document',
                  'unexpected overlap')
            other = matches[0]
            check(other['source']['url'] == row['source']['url'] and
                  all(c.canonical(row[k]) == c.canonical(other[k])
                      for k in ('attribute', 'unit', 'nature', 'locator', 'value')),
                  'documentary overlap needs review')
            overlaps.append((key, link['id']))
    check(overlaps == [('fox38-26:float:max', 'fox:38:2026:FLOAT_E-Bike+_or_FLOAT:pressure_max')],
          'review overlap list before reuse')
    return {'checked_pointers': len(seen), 'potential_same_document': len(overlaps),
            'missing_document_hashes_lot4': sum(not r['source']['sha256'] for r in records)}


def verify_evidence(evidence, root):
    check(evidence['dataset'] == 'A5-QUAL-006' and evidence['publishable'] is False
          and evidence['status'] == 'brouillon', 'unexpected evidence')
    records = {}
    for filename in ('fox38-my26-confirmations.json', 'fox-rockshox-candidates.json'):
        for row in c.legacy(c.read_json(root / 'data/kb-suspensions/mvp' / filename)):
            if row['attribute'] != 'candidate_identity':
                key = c.canonical([row['dataset'], row['record_id'], row['revision']])
                check(key not in records, 'duplicate identity')
                records[key] = row
    counts = {'FOX': 0, 'RockShox': 0}
    for ref in evidence['rows']:
        key = c.canonical([ref['dataset'], ref['record_id'], ref['revision']])
        check(key in records and ref['publishable'] is False, 'duplicate or invalid link')
        row = records.pop(key)
        check(row['source']['url'] == evidence['sources'][ref['source']]['url']
              and row['attribute'] == ref['property'] and row['unit'] == ref['unit']
              and c.canonical(row['value']) == c.canonical(ref['observed_value']),
              'transcription mismatch')
        brand = ref['conditions']['manufacturer']
        check(brand == row['scope']['manufacturer'], 'manufacturer mismatch')
        counts[brand] += 1
    check(counts == {'FOX': 8, 'RockShox': 14}, 'coverage drift')
    link, = evidence['confirmation_links']
    check(link['canonical_fact_created'] is False and
          link['record_id'] == 'fox38-26:float:max' and
          link['other_record_id'] == 'fox:38:2026:FLOAT_E-Bike+_or_FLOAT:pressure_max',
          'confirmation changed')
    return counts


if __name__ == '__main__':
    root = Path(__file__).resolve().parents[2]
    result = verify(c.read_json(Path(sys.argv[1])), root)
    result['evidence_links'] = verify_evidence(c.read_json(Path(sys.argv[2])), root)
    print(json.dumps(result))
