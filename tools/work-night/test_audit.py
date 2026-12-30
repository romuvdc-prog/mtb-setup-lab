import copy, sys, unittest
from pathlib import Path
from audit import audit, inputs, strict

source = inputs(Path(sys.argv.pop(1)))

class Audit(unittest.TestCase):
    def test_baseline(self):
        r = audit(*source)
        self.assertEqual(r['routes'], {'mapped':168})
        self.assertEqual((r['staged_metadata'],r['replay_additions'],r['released']),(168,0,0))
        self.assertEqual(sum(r['unknown'].values()),7)

    def test_json(self):
        for raw in ['{"id":1,"id":2}', '[NaN]', '{']:
            with self.assertRaises(ValueError):
                strict(raw)

    def test_quarantine(self):
        for name in ['unit','sku','missing','promote','alias','source','date','unknown','duplicate','drift','wrong-route','a3','code','scope','year','link','revision','identity','path']:
            with self.subTest(name=name):
                ds, m, prior = copy.deepcopy(source)
                d = ds[2]
                f = d['facts'][0]
                if name=='unit': f['unit']='bar'
                if name=='sku': d['variants'][0]['sku']='inferred'
                if name=='missing': m['facts'].pop()
                if name=='promote': f['publishable']=True
                if name=='alias': m['variants'][0]['manufacturerRef']='wrong'
                if name=='source': f['source']='missing'
                if name=='date': d['sources'][f['source']]['checked_on']='bad'
                if name=='unknown': next(x for x in d['facts'] if x['evidence_state']=='unknown')['value']=0
                if name=='duplicate': d['facts'].append(f)
                if name=='drift': m['facts'][0]['sourceKey']='wrong'
                if name=='wrong-route': m['facts'][0]['attributeKey']='wrong'
                if name=='a3': prior['rows'][0]['releaseEligible']=True
                if name=='code': f['scope']['model_code']='other'
                if name=='scope': m['facts'][114]['scopeRef']='/facts/1/scope'
                if name=='year': m['variants'][-1]['modelYear']=2025
                if name=='link': m['facts'][-1]['variantRef']='auto'
                if name=='revision': f['revision']=0
                if name=='identity': m['variants'][-1]['publishable']=True
                if name=='path': m['datasets'][3]['path']='other'
                with self.assertRaises((ValueError, KeyError)):
                    audit(ds,m,prior)

if __name__=='__main__':
    unittest.main()
