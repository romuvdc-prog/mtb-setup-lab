import copy
import hashlib
import json
import shutil
import sqlite3
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch
import collector as c


def fixture():
    return {'dataset':'TEST-NOT-PUBLISHABLE','sources':{'s':{'url':'https://tech.ridefox.com/test-fixture','title':'Synthetic source','checked_on':'2026-12-29'}},'facts':[{'id':'synthetic-max','scope':{'model_code':'TEST-A','spring':'air'},'property':'pressure_max','value':100,'unit':'psi','nature':'constructeur','conditions':'synthetic only','locator':'test section','source':'s','revision':1,'status':'brouillon','publishable':False}], 'variants':[]}


def pdf(path):
    stream=b'BT /F1 14 Tf 50 700 Td (TEST pressure: 100 psi) Tj ET'
    objs=[b'<< /Type /Catalog /Pages 2 0 R >>',b'<< /Type /Pages /Count 1 /Kids [3 0 R] >>',b'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>',b'<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',b'<< /Length '+str(len(stream)).encode()+b' >>\nstream\n'+stream+b'\nendstream']
    data=bytearray(b'%PDF-1.4\n'); offsets=[0]
    for i,obj in enumerate(objs,1):
        offsets.append(len(data));data.extend(str(i).encode()+b' 0 obj\n'+obj+b'\nendobj\n')
    start=len(data);data.extend(b'xref\n0 6\n0000000000 65535 f \n')
    for o in offsets[1:]: data.extend(f'{o:010d} 00000 n \n'.encode())
    data.extend(f'trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n{start}\n%%EOF\n'.encode());path.write_bytes(data)


class CollectorTests(unittest.TestCase):
    def setUp(self):
        self.tmp=tempfile.TemporaryDirectory();self.root=Path(self.tmp.name)
        self.db=sqlite3.connect(':memory:');self.doc=fixture()
        self.registry={'sources':{'s':{'url':'https://tech.ridefox.com/test-fixture','title':'Synthetic fixture','network':'blocked'}}}
    def tearDown(self):
        self.db.close();self.tmp.cleanup()
    def rule(self, method):
        return {'id':'r','revision':1,'attribute':'pressure_max','scope':{'model_code':'TEST-A','spring':'air'},'technology':'air','unit':'psi','nature':'constructeur','convention':'gauge','conditions':'synthetic only','locator':'synthetic page/section','method':method,'type':'number','header':['Model','Max'],'row_key':'TEST-A','column':'Max','page':1,'pattern':r'TEST pressure: (\d+) psi'}
    def manifest(self, p, rule):
        return {'dataset':'TEST-LOCAL','source_id':'s','file':p.name,'sha256':hashlib.sha256(p.read_bytes()).hexdigest(),'rights_reference':'synthetic fixture owned by tests','consulted_on':'2026-12-29','rules':[rule]}
    def test_idempotence(self):
        self.assertEqual(c.store(self.db,c.legacy(self.doc))['inserted'],1)
        self.assertEqual(c.store(self.db,c.legacy(self.doc))['repeated'],1)
        self.assertEqual(c.report(self.db)['total'],1)
    def test_collision_preserves_original(self):
        c.store(self.db,c.legacy(self.doc));self.doc['facts'][0]['value']=99
        self.assertEqual(c.store(self.db,c.legacy(self.doc))['collisions'],1)
        self.assertEqual(c.report(self.db)['identity_collisions'],1)
        self.assertEqual(json.loads(self.db.execute('select payload from candidates').fetchone()[0])['value'],100)
    def test_cross_source_duplicate_and_conflict(self):
        c.store(self.db,c.legacy(self.doc));d=copy.deepcopy(self.doc);d['dataset']='TEST-B';c.store(self.db,c.legacy(d));d['dataset']='TEST-C';d['facts'][0]['value']=90;c.store(self.db,c.legacy(d));r=c.report(self.db)
        self.assertEqual(r['comparable_duplicates'],1);self.assertEqual(len(r['comparable_value_conflicts']),1)
    def test_unknown_non_null(self):
        self.doc['facts'][0]['evidence_state']='unknown'
        with self.assertRaises(ValueError): list(c.legacy(self.doc))
    def test_coil_pressure(self):
        self.doc['facts'][0]['scope']['spring']='coil'
        with self.assertRaises(ValueError): list(c.legacy(self.doc))
    def test_promotion_rejected(self):
        self.doc['facts'][0]['publishable']=True
        with self.assertRaises(ValueError): list(c.legacy(self.doc))
    def test_transaction_rollback(self):
        rows=list(c.legacy(self.doc));bad=copy.deepcopy(rows[0]);bad['record_id']='bad';bad['status']='valide'
        with self.assertRaises(ValueError): c.store(self.db,[rows[0],bad],'checkpoint')
        self.assertEqual(c.report(self.db)['total'],0);self.assertEqual(self.db.execute('select count(*) from checkpoints').fetchone()[0],0)
    def test_html_table(self):
        p=self.root/'test.html';p.write_text('<table><tr><th>Model</th><th>Max</th></tr><tr><td>TEST-A</td><td>100</td></tr></table>')
        m=self.manifest(p,self.rule('html_table'));r=list(c.local_extract(self.registry,m,self.root))[0]
        self.assertEqual(r['value'],100);self.assertEqual(r['evidence_state'],'conditional');self.assertFalse(r['publishable'])
    def test_ambiguous_html_unknown(self):
        p=self.root/'test.html';p.write_text('<table><tr><td>Model</td><td>Max</td></tr><tr><td>TEST-A</td><td>100</td></tr><tr><td>TEST-A</td><td>90</td></tr></table>')
        self.assertIsNone(list(c.local_extract(self.registry,self.manifest(p,self.rule('html_table')),self.root))[0]['value'])
    def test_html_text(self):
        p=self.root/'test.html';p.write_text('<p>TEST pressure: <b>100</b> psi</p>')
        self.assertEqual(list(c.local_extract(self.registry,self.manifest(p,self.rule('html_text_regex')),self.root))[0]['value'],100)
    @unittest.skipUnless(shutil.which('pdftotext'),'Poppler unavailable')
    def test_pdf(self):
        p=self.root/'test.pdf';pdf(p)
        self.assertEqual(list(c.local_extract(self.registry,self.manifest(p,self.rule('pdf_regex')),self.root))[0]['value'],100)
    def test_changed_doc(self):
        p=self.root/'test.html';p.write_text('old');m=self.manifest(p,self.rule('html_table'));p.write_text('new')
        with self.assertRaises(ValueError): list(c.local_extract(self.registry,m,self.root))
    def test_rights_missing(self):
        p=self.root/'test.html';p.write_text('a');m=self.manifest(p,self.rule('html_table'));m['rights_reference']=''
        with self.assertRaises(ValueError): list(c.local_extract(self.registry,m,self.root))
    def test_discovery_filters(self):
        p=self.root/'index.html';p.write_text('<a href="/bike/owners-manuals/1">A</a><a href="https://evil.example/x.pdf">B</a><a href="/bike/owners-manuals/1">A</a>')
        self.assertEqual(c.discover(self.registry,'s',p),['https://tech.ridefox.com/bike/owners-manuals/1'])
    def test_network_blocked_before_request(self):
        with patch.object(c.request,'build_opener') as opener:
            with self.assertRaises(ValueError):c.download(self.registry,'s',self.root/'raw')
            opener.assert_not_called()
    def test_resume_cli(self):
        p=self.root/'a.json';q=self.root/'b.json';p.write_text(json.dumps(self.doc));d=copy.deepcopy(self.doc);d['dataset']='TEST-B';q.write_text(json.dumps(d));db=self.root/'state.sqlite';base=[sys.executable,str(Path(c.__file__)),'--db',str(db)]
        for _ in range(2): subprocess.run(base+['legacy',str(p),str(q),'--limit','1'],check=True,capture_output=True)
        r=json.loads(subprocess.check_output(base+['report']));self.assertEqual(r['total'],2)
        self.assertIn('skipped',subprocess.check_output(base+['legacy',str(p),str(q)]).decode())
        output=self.root/'output.json';subprocess.run(base+['export',str(output)],check=True);self.assertFalse(json.loads(output.read_text())['publishable'])


if __name__=='__main__': unittest.main()
