from xml.etree import ElementTree as ET
import re,shapely
paths=ET.parse('beta/assets/topo-crete-alpine-v3-01.svg').findall('.//{*}path')
rings=[]
for i,p in enumerate(paths):
 d=p.get('d')
 assert d.rstrip().upper().endswith('Z')
 assert float(p.get('stroke-width'))==(.85 if i%4!=3 else 2.1)
 ring=shapely.LinearRing([(float(x),float(y)) for x,y in re.findall(r'[ML](-?[.0-9]+) (-?[.0-9]+)',d)])
 assert ring.is_simple and ring.is_valid
 assert all(ring.disjoint(x) for x in rings)
 rings.append(ring)
print(len(rings),'courbes fermées simples et disjointes, alternance vérifiée')
