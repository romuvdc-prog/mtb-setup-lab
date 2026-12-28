-- DATA-010 · Import initial exclusivement additif. Une collision annule le lot.
set local search_path = pg_catalog, gravity;
insert into marques(id,nom) values ('fox','FOX');
insert into modeles(id,marque_id,domaine,famille,nom) values
 ('fox38','fox','FORK','38','38 Factory GRIP X2'),
 ('foxx','fox','SHOCK','FLOAT','Float X Factory');
insert into sources(id,titre,url,version_doc,collecte) values
 ('fox38-25','FOX 36 et 38','https://tech.ridefox.com/bike/owners-manuals/2979/fork--2025-36mm-or-38mm','2025','2026-12-28'),
 ('foxx-25','FOX FLOAT SL et FLOAT X','https://tech.ridefox.com/bike/owners-manuals/2983/shock--2025-float-sl-and-float-x','2025','2026-12-28');
insert into variantes(id,modele_id,domaine,millesime,declinaison,source_id,statut) values
 ('f25','fox38','FORK',2025,'FLOAT','fox38-25','controle'),
 ('e25','fox38','FORK',2025,'FLOAT E-Bike+','fox38-25','controle'),
 ('x25','foxx','SHOCK',2025,'Factory','foxx-25','controle');
insert into attributs(id,domaine,libelle,unite,format_valeur) values
 ('fork-psi','FORK','Pression initiale','psi','nombre'),
 ('fork-lsr','FORK','Rebond basse vitesse','clic','nombre'),
 ('fork-hsr','FORK','Rebond haute vitesse','clic','nombre'),
 ('fork-lsc','FORK','Compression basse vitesse','clic','nombre'),
 ('fork-hsc','FORK','Compression haute vitesse','clic','nombre'),
 ('shock-min','SHOCK','SAG cible bas','%','nombre'),
 ('shock-max','SHOCK','SAG cible haut','%','nombre');
-- Tranches en livres, borne supérieure exclue sauf à 250. Tables FOX 38 et GRIP X2.
with poids(lb,standard,ebike,lsr,hsr) as (values
 (120,72,81,9,8),(130,76,85,8,7),(140,80,89,7,7),(150,84,93,7,6),
 (160,89,98,7,6),(170,93,102,7,5),(180,97,106,6,4),(190,102,111,5,4),
 (200,106,115,4,3),(210,110,119,3,2),(220,114,123,3,1),(230,119,128,2,0),(240,123,132,1,0)
), mesures as (
 select v.id, a.cle, a.valeur, 'lb:'||lb as condition
 from poids cross join (values ('f25'),('e25')) v(id)
 cross join lateral (values ('fork-psi',case when v.id='f25' then standard else ebike end),
 ('fork-lsr',lsr),('fork-hsr',hsr)) a(cle,valeur)
 union all select v.id, a.cle, a.valeur, 'GRIP X2'
 from (values ('f25'),('e25')) v(id) cross join (values ('fork-lsc',10),('fork-hsc',5)) a(cle,valeur)
 union all select 'x25', a.cle,a.valeur,'course amortisseur'
 from (values ('shock-min',25),('shock-max',30)) a(cle,valeur)
)
insert into donnees(id,variante_id,domaine,attribut_id,format_valeur,nombre,nature,convention,conditions,source_id,revision,statut)
select m.id||'-'||cle||'-'||condition,m.id,v.domaine,cle,'nombre',valeur,'conseil',
 case when cle='fork-psi' then 'psi initial' when v.domaine='SHOCK' then '% course' else 'depuis fermé, en ouvrant' end,
 condition,v.source_id,1,'controle'
from mesures m join variantes v on v.id=m.id;
