"""Contrôles structurels portables. Ne vérifie ni les droits ni le moteur PostgreSQL."""
import sqlite3, pathlib, re
from openpyxl import load_workbook
root=pathlib.Path(__file__).resolve().parents[1]
sql=(root/'supabase/migrations/202612280001_catalogue.sql').read_text()
db=sqlite3.connect(':memory:')
db.execute('pragma foreign_keys=on')
db.executescript(re.sub('^(create schema|revoke |set local ).*','',sql,flags=re.M|re.I).replace('text primary key','text not null primary key'))
def reject(statement):
 try: db.execute(statement)
 except sqlite3.IntegrityError: return
 raise AssertionError(statement)
db.execute("insert into marques values('m','Test')")
reject("insert into marques values('n',' TEST ')")
for k,d in [('a','BIKE'),('b','BIKE'),('c','FORK')]:
 db.execute('insert into modeles values(?,?,?,null,?)',(k,'m',d,k))
 db.execute("insert into variantes(id,modele_id,domaine,declinaison,statut) values(?,?,?,?,'brouillon')",(k,k,d,k))
for bike in 'ab':
 db.execute("insert into montages values(?,?,'BIKE','fourche','c','FORK',null,null,'brouillon')",(bike,bike))
reject("update montages set poste='pneu_av'")
reject("update montages set equipement_id='a'")
db.execute("insert into attributs values('p','FORK','Paramètre test','clic','nombre')")
db.execute("insert into donnees values('d','c','FORK','p','nombre',null,null,'constructeur','test','test',null,null,1,'brouillon')")
reject("update donnees set statut='valide'")
db.execute("insert into sources values('s','Test','https://example.org',null,'2026-01-01')")
db.execute("update donnees set source_id='s'")
reject("update donnees set statut='valide'")
db.execute("update donnees set statut='valide',nombre=0")
reject("update donnees set source_id=null")
reject("update donnees set texte='erreur'")
assert db.execute('select count(*) from montages').fetchone()==(2,)
print('TEST-001/002 structure locale OK')
if __name__=='__main__':
 wb=load_workbook(root/'imports/Gravity.xlsx')
 for (t,) in db.execute("select name from sqlite_master where type='table'"):
  assert [c.value for c in wb[t][1]]==[x[1] for x in db.execute('pragma table_info('+t+')')]
 print('En-têtes Excel conformes')
