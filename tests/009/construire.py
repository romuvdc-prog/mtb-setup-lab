"""Depuis ce dossier, python construire.py (Python 3.10+, openpyxl)."""
import json, sqlite3, re
from pathlib import Path
from openpyxl import Workbook,load_workbook
from openpyxl.styles import Font, PatternFill,Alignment
from openpyxl.utils import get_column_letter as col
from openpyxl.worksheet.table import Table, TableStyleInfo

data=json.loads(Path('sources.json').read_text())
tables={'marques':['id','nom'],'modeles':['id','marque_id','domaine','nom'],'sources':['id','titre','url','collecte'],'variantes':['id','modele_id','domaine','millesime','declinaison','source_id','statut'],'montages':['id','velo_id','type_velo','poste','equipement_id','domaine','statut']}
rows={k:[] for k in tables}
vue=[]; pairs=[]
for i,(marque,nom,an,var,url,off,my) in enumerate(data):
 d='BIKE' if i<10 else 'FORK' if i<15 else 'SHOCK'
 key='q9-'+('VFA'[['BIKE','FORK','SHOCK'].index(d)])+str(i%10+1 if i<10 else i%5+1).zfill(2)
 brand={'Santa Cruz':'sc','FOX':'fox'}.get(marque,'b-'+key)
 model={'Santa Cruz':'vala','FOX':'fox-38'}.get(marque,'m-'+key)
 rows['marques'].append([brand,marque])
 rows['modeles'].append([model,brand,d,nom])
 rows['sources'].append(['s-'+key,f'{marque} {nom} · {var} · repère {an}',url,'2026-12-28'])
 rows['variantes'].append([key,model,d,my,var,'s-'+key,'brouillon'])
 vue.append([key,d,marque,nom,var,an,my,'Millésime couvert' if my else 'Publication uniquement',url,off])
for i in range(10):
 b=vue[i]; f=vue[10+i%5]; s=vue[15+(i+i//5)%5]
 for part,poste in [(f,'fourche'),(s,'amortisseur')]:
  rows['montages'].append([b[0]+'-'+poste,b[0],'BIKE',poste,part[0],part[1],'brouillon'])
 pairs.append([b[0],b[2]+' '+b[3],f[0],f[2]+' '+f[3],s[0],s[2]+' '+s[3],'FICTIF'])
def quote(v):
 if v is None:return 'NULL'
 if type(v)==int:return str(v)
 return "'"+v.replace("'","''")+"'"
sql="""-- TEST-009 | Exécuter le fichier EN ENTIER sur la base de recette.
-- Montages fictifs. Ne jamais utiliser pour régler un vélo.
-- Tous les ajouts sont annulés à la fin. Ne pas remplacer ROLLBACK.
begin;
"""
for t,cols in tables.items():
 sql+='insert into gravity.'+t+' ('+','.join(cols)+') values\n'+',\n'.join(' ('+', '.join(map(quote,row))+')' for row in rows[t])
 if t in ['marques','modeles']:sql+='\non conflict (id) do nothing'
 sql+=';\n\n'
sql+="""-- Vérifier les résultats sur le seul périmètre du jeu de recette.
with refs as (
 select v.id,v.domaine,v.millesime,m.id modele,b.id marque,b.nom fabricant,m.nom produit
 from gravity.variantes v join gravity.modeles m on m.id=v.modele_id
 join gravity.marques b on b.id=m.marque_id
 where v.id like 'q9-%' and v.statut='brouillon'
), liens as (
 select l.* from gravity.montages l
 join refs b on b.id=l.velo_id and b.domaine='BIKE'
 join refs e on e.id=l.equipement_id and e.domaine=l.domaine
 where l.id like 'q9-%' and l.statut='brouillon'
), bilan(test,obtenu,attendu) as (
 select 'Marques vélo',count(distinct marque),10 from refs where domaine='BIKE'
 union all select 'Modèles vélo',count(distinct modele),10 from refs where domaine='BIKE'
 union all select 'Marques suspension',count(distinct marque),10 from refs where domaine<>'BIKE'
 union all select 'Modèles suspension',count(distinct modele),10 from refs where domaine<>'BIKE'
 union all select 'Fourches',count(*),5 from refs where domaine='FORK'
 union all select 'Amortisseurs',count(*),5 from refs where domaine='SHOCK'
 union all select 'Millésimes vélo 2022–2026',count(distinct millesime),5 from refs where domaine='BIKE' and millesime between 2022 and 2026
 union all select 'Associations',count(*),20 from liens
 union all select 'Vélos avec deux postes',count(*),10 from (select velo_id from liens group by velo_id having count(distinct poste)=2) v
 union all select 'Suspensions utilisées deux fois',count(*),10 from (select equipement_id from liens group by equipement_id having count(distinct velo_id)=2) e
 union all select 'Identités attendues',count(*),20 from refs where
"""
sql+=' or\n'.join(' (id='+quote(k)+' and fabricant='+quote(b)+' and produit='+quote(n)+')' for k,d,b,n,*_ in vue)
sql+="""
)
select case when obtenu=attendu then 'OK' else 'ECART' end as resultat,test,obtenu,attendu
from bilan order by resultat,test;
rollback;
"""
Path('TEST-009.sql').write_text(sql)
# Exécuter les mêmes insertions et indicateurs sur le sous-ensemble SQL portable.
schema=next(Path('../../supabase/migrations').glob('*catalogue.sql')).read_text()
schema=re.sub('^(create schema|revoke |set local ).*','',schema,flags=re.M|re.I).replace('text primary key','text not null primary key')
for initial in [False,True]:
 db=sqlite3.connect(':memory:');db.execute('pragma foreign_keys=on');db.executescript(schema)
 if initial:db.executescript(Path('../../imports/initial.sql').read_text().split('do $$')[0].replace('gravity.','')+'commit;')
 def snapshot():return [list(db.execute('select * from '+t)) for t in tables]
 before=snapshot()
 for run in range(2):
  prefix,check=sql.replace('gravity.','').split('-- Vérifier')
  db.executescript(prefix)
  res=list(db.execute('with refs'+check.split('with refs')[1].split('rollback;')[0]))
  assert len(res)==11 and all(x[0]=='OK' for x in res),res
  for bad in ["update montages set poste='pneu_av' where id='q9-V01-fourche'", "update montages set equipement_id='q9-A01' where id='q9-V01-fourche'", "insert into montages (id,velo_id,type_velo,poste,equipement_id,domaine,statut) select 'dup',velo_id,type_velo,poste,equipement_id,domaine,statut from montages limit 1", "update montages set statut='valide' where id='q9-V01-fourche'"]:
   try:db.execute(bad)
   except sqlite3.IntegrityError:pass
   else:raise AssertionError(bad)
  db.rollback();assert snapshot()==before
 print('OK · catalogue initial',initial,'· 2 passages, 11 indicateurs, 4 rejets, restauration')
w=Workbook();w.remove(w.active)
def feuille(t,headers,lines,widths,band,sub):
 ws=w.create_sheet(t);ws.sheet_view.showGridLines=False;ws.freeze_panes='B5';ws.sheet_properties.pageSetUpPr.fitToPage=True;ws.page_setup.orientation='landscape';ws.page_setup.fitToWidth=1;ws.page_setup.fitToHeight=1
 ws.sheet_properties.tabColor=band
 for j,width in enumerate(widths,1):ws.column_dimensions[col(j)].width=width
 for idx,title in enumerate(['MTB LAB    /    GRAVITY PREMIUM     •     '+t.upper(),sub],1):
  ws.merge_cells(start_row=idx,end_row=idx,start_column=1,end_column=len(headers))
  c=ws.cell(idx,1,title);c.fill=PatternFill('solid',fgColor='112139' if idx==1 else 'EAF1FF');c.font=Font(name='Calibri',size=15 if idx==1 else 11,color='FFFFFF' if idx==1 else '214370',bold=True)
  c.alignment=Alignment(vertical='center',indent=1,wrap_text=True);ws.row_dimensions[idx].height=37
 ws.append([]);ws.append(headers)
 for row in lines:ws.append(row)
 for row in ws.iter_rows(min_row=4):
  for c in row:
   head=c.row==4
   link=str(c.value).startswith('https://')
   if link:c.hyperlink=c.value;c.value='Consulter ↗'
   c.font=Font(name='Calibri',size=11,color='FFFFFF' if head else '175CDD' if link else '152D47',bold=head or c.column==1,underline='single' if link else None)
   c.fill=PatternFill('solid',fgColor=band if head else 'F0F5FC' if c.row%2==0 else 'FFFFFF')
   c.alignment=Alignment(vertical='center',wrap_text=True,indent=1)
  ws.row_dimensions[row[0].row].height=34
 ws.auto_filter.ref='A4:'+col(len(headers))+str(ws.max_row)
 return ws
feuille('Catalogue',['Code','Domaine','Marque','Modèle','Déclinaison / périmètre','Année repère','Millésime','Justificatif','Source','Fabricant complémentaire'],vue,[15,15,23,19,32,15,15,28,18,24],'185BD9','TEST-009    /    2022–2026     •     10 vélos     /     5 fourches     /     5 amortisseurs. Une case vide indique un millésime non confirmé.')
feuille('Relations',['Code','Vélo','ID AV','Fourche','ID AR','Amortisseur','Montage'],pairs,[15,30,15,29,15,33,16],'A24A13','Associations fictives pour contrôler les relations uniquement. Aucune compatibilité ni monte constructeur ne peut en être déduite.')
feuille('Recette',['Code','Contrôle','Attendu','SQLite local','Supabase à saisir','Observation'],[[f'T09-{i:02}',nom,exp,obs,None,None] for i,(_,nom,obs,exp) in enumerate(res,1)],[15,43,16,19,21,34],'106C69','Reporter les résultats Supabase. Les chiffres SQLite proviennent des contrôles locaux du générateur.')
for t,headers in tables.items():
 feuille(t,headers,rows[t],[max([len(k)+6,16]+[min(50,len(str(r[j]))+4) for r in rows[t]]) for j,k in enumerate(headers)],'314E76','Lecture du modèle relationnel   /   Jeu temporaire uniquement. Utiliser TEST-009.sql pour le test, sans import manuel.')
w.save('Gravity-TEST-009.xlsx')
v=load_workbook('Gravity-TEST-009.xlsx')
assert len(v.sheetnames)==8 and v['Catalogue'].max_row==24 and v['Recette'].max_row==15
for t in tables:assert v[t].max_row==24
print('Classeur relu · 8 feuilles')
