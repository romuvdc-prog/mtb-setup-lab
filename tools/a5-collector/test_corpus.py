"""Offline regression for the four committed A5 batches. Never download or publish."""
import json
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

import collector as c

ROOT = Path(__file__).resolve().parents[2] / 'data/kb-suspensions'
FILES = [ROOT / path for path in (
    'lot1/evidence-candidates.json', 'lot2/fox-evidence-2024-2027.json',
    'mvp/fox-rockshox-candidates.json', 'mvp/fox38-my26-confirmations.json')]


class Corpus(unittest.TestCase):
    def test_group_scope(self):
        doc = c.read_json(FILES[1])
        rows = list(c.legacy(doc))
        self.assertEqual(len(doc['facts']), 73)
        for fact, row in zip(doc['facts'], rows):
            self.assertEqual(row['raw'], fact)
            self.assertEqual(row['scope'], {
                'level': 'manual_group_not_exact_sku',
                **{k: fact[k] for k in ('manufacturer', 'family', 'model_year', 'configuration')}
            })

    def test_invalid_groups(self):
        doc = c.read_json(FILES[1])
        first = doc['facts'][0]
        for patch in ({'configuration': None}, {'scope': 'other'}, {'scope': []}):
            with self.subTest(patch=patch), self.assertRaises(ValueError):
                list(c.legacy(dict(doc, facts=[dict(first, **patch)])))

    def test_resume_and_export(self):
        with tempfile.TemporaryDirectory() as tmp:
            def cli(db, *args):
                return subprocess.check_output(
                    [sys.executable, '-B', c.__file__, '--db', Path(tmp) / db, *args],
                    text=True).splitlines()

            def export(db, name):
                out = Path(tmp) / name
                cli(db, 'export', out)
                return out.read_bytes()

            for batch, counts in enumerate(([49, 85], [54, 8], [])):
                results = [json.loads(line) for line in
                           cli('resume', 'legacy', *FILES, '--limit', '2')]
                self.assertEqual(sum('skipped' in r for r in results), batch * 2)
                self.assertEqual([r['inserted'] for r in results if 'skipped' not in r], counts)
            replay = export('resume', 'resume.json')
            cli('full', 'legacy', *reversed(FILES))
            self.assertEqual(replay, export('full', 'full.json'))
            data = json.loads(replay)
            self.assertIs(data['publishable'], False)
            self.assertEqual(data['report']['total'], 196)
            self.assertEqual(data['report']['eligible_publication'], 0)
            self.assertEqual(data['collisions'], [])
            expected = {}
            for path in FILES:
                doc = c.read_json(path)
                for raw in doc['facts'] + doc['variants']:
                    key = (doc['dataset'], raw['id'], raw.get('revision', 1))
                    self.assertNotIn(key, expected)
                    expected[key] = raw, doc['sources'][raw['source']]['url']
            for row in data['candidates']:
                raw, url = expected.pop((row['dataset'], row['record_id'], row['revision']))
                self.assertEqual(row['raw'], raw)
                self.assertEqual(row['source']['url'], url)
                self.assertEqual(row['locator'], raw['locator'])
                self.assertIs(row['publishable'], False)
            self.assertFalse(expected)
