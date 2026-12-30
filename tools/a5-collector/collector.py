"""A5 candidate collection, local-only by default; no database publication."""
import argparse
import datetime as dt
import hashlib
import json
import re
import sqlite3
import subprocess
import urllib.parse as url
import urllib.request as request
import urllib.robotparser as robots
import time
from html.parser import HTMLParser
from pathlib import Path

HOSTS = {'tech.ridefox.com', 'ridefox.com', 'www.ridefox.com', 'www.sram.com', 'docs.sram.com', 'ohlins.com', 'www.ohlins.com', 'www.ohlins.eu', 'www.fast-suspension.com', 'extremeshox.com'}
MAX_BYTES = 16 * 1024 * 1024


def canonical(obj):
    return json.dumps(obj, ensure_ascii=False, sort_keys=True, separators=(',', ':'), allow_nan=False)


def digest(obj):
    return hashlib.sha256(canonical(obj).encode()).hexdigest()


def official(u):
    p = url.urlsplit(u)
    return p.scheme == 'https' and p.hostname in HOSTS and not p.username and not p.password and p.port in (None, 443)


def read_json(path):
    if path.stat().st_size > MAX_BYTES:
        raise ValueError('input too large')
    return json.loads(path.read_text(encoding='utf-8'))


def validate(row):
    for key in ('dataset', 'record_id', 'attribute', 'scope', 'source', 'locator', 'method', 'confidence', 'evidence_state'):
        if not row.get(key):
            raise ValueError('missing ' + key)
    if not official(row['source']['url']) or not row['source'].get('title') or not row['source'].get('date'):
        raise ValueError('source metadata incomplete')
    dt.date.fromisoformat(row['source']['date'])
    if type(row.get('revision')) is not int or row['revision'] < 1:
        raise ValueError('invalid revision')
    if row['status'] != 'brouillon' or row['publishable'] is not False:
        raise ValueError('publication forbidden')
    if row['evidence_state'] in ('unknown', 'conflict') and row['value'] is not None:
        raise ValueError('unknown/conflict must be null')
    if not isinstance(row['scope'], dict):
        raise ValueError('scope must be an object')
    if row['scope'].get('spring') == 'coil' and row['attribute'] in ('pressure_max', 'pressure_min', 'pressure_start', 'pressure_start_range'):
        raise ValueError('coil spring pressure')
    if row['attribute'] in ('pressure_max', 'pressure_min') and row['value'] is not None:
        if type(row['value']) not in (int, float) or row['value'] < 0 or row['unit'] not in ('psi', 'bar', 'Pa'):
            raise ValueError('invalid pressure')
    canonical(row)
    return row


def legacy_scope(dataset, raw):
    scope = raw.get('scope')
    if dataset == 'A5-KB-FOX-003' and scope == 'manual_group_not_exact_sku':
        fields = ('manufacturer', 'family', 'model_year', 'configuration')
        if any(not raw.get(key) for key in fields):
            raise ValueError('incomplete manual group')
        return dict(level=scope, **{key: raw[key] for key in fields})
    if scope is not None:
        return scope  # validate rejects unsupported types and empty scopes
    fields = ('variant', 'manufacturer', 'family', 'model_year', 'configuration',
              'manufacturer_ref', 'sku', 'model_code', 'spring', 'damper')
    return {key: raw[key] for key in fields if key in raw}


def legacy(doc):
    for kind in ('facts', 'variants'):
        for raw in doc.get(kind, []):
            s = doc['sources'][raw['source']]
            scope = legacy_scope(doc['dataset'], raw)
            yield validate(dict(dataset=doc['dataset'], record_id=raw['id'], revision=raw.get('revision', 1), attribute=raw.get('property', 'candidate_identity'), scope=scope, technology=raw.get('technology'), value=raw.get('value') if kind == 'facts' else raw, unit=raw.get('unit'), nature=raw.get('nature'), convention=raw.get('convention'), conditions=raw.get('conditions'), evidence_state=raw.get('evidence_state', 'documented'), source=dict(url=s['url'], title=s['title'], version=s.get('version'), date=s.get('collected_on') or s.get('checked_on'), sha256=s.get('document_sha256')), locator=raw['locator'], method='legacy_transcription_unverified', confidence='unverified: preserve original evidence; no new documentary validation', status=raw['status'], publishable=raw.get('publishable', False), mapping_status='pending_a2', raw=raw))


class HTML(HTMLParser):
    def __init__(self, parse_tables=True):
        super().__init__(convert_charrefs=True)
        self.parse_tables = parse_tables
        self.tables, self.links, self.table, self.row, self.cell = [], [], None, None, None
        self.text = []
    def handle_starttag(self, tag, attrs):
        if tag == 'a' and dict(attrs).get('href'):
            self.links.append(dict(attrs)['href'])
        if not self.parse_tables:
            return
        if tag == 'table':
            if self.table is not None:
                raise ValueError('nested table unsupported')
            self.table = []
        if tag == 'tr' and self.table is not None:
            self.row = []
        if tag in ('td', 'th') and self.row is not None:
            if any(k in ('colspan', 'rowspan') and v != '1' for k, v in attrs):
                raise ValueError('merged table cells unsupported')
            self.cell = []
    def handle_data(self, data):
        self.text.append(data)
        if self.cell is not None:
            self.cell.append(data)
    def handle_endtag(self, tag):
        if tag in ('td', 'th') and self.cell is not None:
            self.row.append(' '.join(''.join(self.cell).split())); self.cell = None
        if tag == 'tr' and self.row is not None:
            self.table.append(self.row); self.row = None
        if tag == 'table' and self.table is not None:
            self.tables.append(self.table); self.table = None


def local_extract(registry, manifest, directory):
    s = registry['sources'][manifest['source_id']]
    if not manifest.get('rights_reference') or not official(s['url']):
        raise ValueError('local rights/source evidence required')
    root = directory.resolve()
    p = (root / manifest['file']).resolve()
    if not p.is_relative_to(root) or p.stat().st_size > MAX_BYTES:
        raise ValueError('unsafe local input')
    raw = p.read_bytes(); sha = hashlib.sha256(raw).hexdigest()
    if sha != manifest['sha256']:
        raise ValueError('document changed: review and pin new digest')
    for rule in manifest['rules']:
        value = None; state = 'unknown'; method = rule['method']
        if method == 'html_table':
            h = HTML(); h.feed(raw.decode('utf-8'))
            tables = [t for t in h.tables if t and t[0] == rule['header']]
            rows = [r for t in tables for r in t[1:] if len(r) == len(rule['header']) and r[0] == rule['row_key']]
            if len(tables) == 1 and len(rows) == 1:
                value = rows[0][rule['header'].index(rule['column'])]
        elif method == 'html_text_regex':
            h = HTML(parse_tables=False); h.feed(raw.decode('utf-8'))
            matches = re.findall(rule['pattern'], ' '.join(' '.join(h.text).split()))
            if len(matches) == 1 and isinstance(matches[0], str):
                value = matches[0]
        elif method == 'pdf_regex':
            page = rule['page']
            if type(page) is not int or page < 1:
                raise ValueError('page must be 1-based')
            result = subprocess.run(['pdftotext', '-f', str(page), '-l', str(page), '-layout', str(p), '-'], check=True, capture_output=True, timeout=30)
            matches = re.findall(rule['pattern'], result.stdout.decode('utf-8'), re.M)
            if len(matches) == 1 and isinstance(matches[0], str):
                value = matches[0]
        else:
            raise ValueError('unknown parser')
        if value is not None and rule.get('type') == 'number':
            if not re.fullmatch(r'[0-9]+(?:\.[0-9]+)?', value.strip()):
                value = None
            else:
                value = float(value) if '.' in value else int(value)
        if value is not None:
            state = 'conditional'
        yield validate(dict(dataset=manifest['dataset'], record_id=rule['id'], revision=rule['revision'], attribute=rule['attribute'], scope=rule['scope'], technology=rule.get('technology'), value=value, unit=rule.get('unit'), nature=rule.get('nature'), convention=rule.get('convention'), conditions=rule.get('conditions'), evidence_state=state, source=dict(url=s['url'], title=s['title'], version=s.get('version'), date=manifest['consulted_on'], sha256=sha), locator=rule['locator'], method=method, confidence='conditional: deterministic extraction; scope and source require A5/A4 review', status='brouillon', publishable=False, mapping_status='pending_a2'))


def discover(registry, source_id, path):
    s = registry['sources'][source_id]
    if path.stat().st_size > MAX_BYTES:
        raise ValueError('input too large')
    h = HTML(parse_tables=False); h.feed(path.read_text(encoding='utf-8'))
    return sorted({u for link in h.links if official(u := url.urljoin(s['url'], link)) and url.urlsplit(u).hostname == url.urlsplit(s['url']).hostname and re.search(r'owners-manuals/|/products/|/models/|\.pdf$', url.urlsplit(u).path, re.I)})


def download(registry, source_id, destination):
    s = registry['sources'][source_id]
    if s.get('network') != 'authorized' or not s.get('authorization_reference') or not s.get('reviewed_on') or not official(s['url']):
        raise ValueError('network authorization missing')
    # Do not follow redirects, including from robots.txt. No cookies or credentials.
    class NoRedirect(request.HTTPRedirectHandler):
        def redirect_request(self, *args, **kwargs):
            return None
    opener = request.build_opener(NoRedirect(), request.ProxyHandler({}))
    agent = 'MTBSetupLab-A5/0.1'
    def get(u, limit):
        with opener.open(request.Request(u, headers={'User-Agent': agent}), timeout=15) as response:
            data = response.read(limit + 1)
            if len(data) > limit:
                raise ValueError('download too large')
            return data
    p = url.urlsplit(s['url']); robots_url = url.urlunsplit((p.scheme, p.netloc, '/robots.txt', '', ''))
    rp = robots.RobotFileParser(); rp.parse(get(robots_url, 256 * 1024).decode('utf-8').splitlines())
    if not rp.can_fetch(agent, s['url']):
        raise ValueError('robots denied')
    time.sleep(max(5, rp.crawl_delay(agent) or rp.crawl_delay('*') or 0))
    raw = get(s['url'], MAX_BYTES)
    with destination.open('xb') as f:
        f.write(raw)
    return hashlib.sha256(raw).hexdigest()


def store(db, rows, checkpoint=None):
    db.execute('create table if not exists candidates (k text primary key, hash text not null, payload text not null)')
    db.execute('create table if not exists collisions (k text, hash text, payload text, primary key(k,hash))')
    db.execute('create table if not exists checkpoints (hash text primary key)')
    inserted = repeated = collision = 0
    with db:
        db.execute('BEGIN IMMEDIATE')
        for row in rows:
            validate(row)
            k = canonical([row['dataset'], row['record_id'], row['revision']]); h = digest(row); payload = canonical(row)
            old = db.execute('select hash from candidates where k=?', (k,)).fetchone()
            if old is None:
                db.execute('insert into candidates values (?,?,?)', (k, h, payload)); inserted += 1
            elif old[0] == h:
                repeated += 1
            else:
                db.execute('insert or ignore into collisions values (?,?,?)', (k, h, payload)); collision += 1
        if checkpoint is not None:
            db.execute('insert or ignore into checkpoints values (?)', (checkpoint,))
    return dict(inserted=inserted, repeated=repeated, collisions=collision)


def report(db):
    rows = [json.loads(p) for (p,) in db.execute('select payload from candidates order by k')]
    groups = {}; counts = {}; coverage = {}; duplicate_counts = {}
    for r in rows:
        state = r['evidence_state']; counts[state] = counts.get(state, 0) + 1
        scope = canonical(r['scope']); coverage.setdefault(scope, {}).setdefault(r['attribute'], set()).add(state)
        if r['value'] is not None and r['attribute'] != 'candidate_identity':
            k = canonical([r['scope'], r['attribute'], r['unit'], r['nature'], r['conditions'], r['convention']])
            groups.setdefault(k, set()).add(canonical(r['value']))
            signature = canonical([k, r['value']]); duplicate_counts[signature] = duplicate_counts.get(signature, 0) + 1
    return dict(total=len(rows), states=counts, comparable_duplicates=sum(n-1 for n in duplicate_counts.values()), identity_collisions=db.execute('select count(*) from collisions').fetchone()[0], comparable_value_conflicts=sorted(k for k, vals in groups.items() if len(vals) > 1), coverage={k: {a: sorted(st) for a,st in sorted(v.items())} for k,v in sorted(coverage.items())}, eligible_publication=0)


def main():
    p = argparse.ArgumentParser(); p.add_argument('--db', type=Path, default=Path('a5-state.sqlite')); sub = p.add_subparsers(dest='cmd', required=True)
    a = sub.add_parser('legacy'); a.add_argument('inputs', type=Path, nargs='+'); a.add_argument('--limit', type=int, default=10000)
    a = sub.add_parser('extract'); a.add_argument('registry', type=Path); a.add_argument('manifest', type=Path); a.add_argument('directory', type=Path)
    a = sub.add_parser('discover'); a.add_argument('registry', type=Path); a.add_argument('source_id'); a.add_argument('file', type=Path); a.add_argument('--rights-reference', required=True)
    a = sub.add_parser('download'); a.add_argument('registry', type=Path); a.add_argument('source_id'); a.add_argument('destination', type=Path)
    sub.add_parser('report'); a = sub.add_parser('export'); a.add_argument('output', type=Path)
    args = p.parse_args()
    if args.cmd == 'discover':
        if not args.rights_reference.strip(): raise ValueError('rights evidence required')
        print(canonical(discover(read_json(args.registry), args.source_id, args.file))); return
    if args.cmd == 'download':
        print(download(read_json(args.registry), args.source_id, args.destination)); return
    with sqlite3.connect(args.db) as db:
        if args.cmd == 'legacy':
            if args.limit < 1: raise ValueError('positive limit required')
            store(db, []); done = 0
            for path in args.inputs:
                doc = read_json(path); checkpoint = digest(doc)
                if db.execute('select 1 from checkpoints where hash=?', (checkpoint,)).fetchone():
                    print(canonical({'skipped': checkpoint})); continue
                if done >= args.limit: break
                print(canonical(store(db, legacy(doc), checkpoint))); done += 1
        elif args.cmd == 'extract':
            registry=read_json(args.registry); manifest=read_json(args.manifest)
            print(canonical(store(db, local_extract(registry, manifest, args.directory))))
        elif args.cmd == 'export':
            store(db, [])
            obj = {'status':'brouillon','publishable':False,'report':report(db),'candidates':[json.loads(p) for (p,) in db.execute('select payload from candidates order by k')],'collisions':[json.loads(p) for (p,) in db.execute('select payload from collisions order by k,hash')]}
            with args.output.open('x', encoding='utf-8') as f: f.write(canonical(obj)+'\n')
        else:
            store(db, []); print(canonical(report(db)))


if __name__ == '__main__':
    main()
