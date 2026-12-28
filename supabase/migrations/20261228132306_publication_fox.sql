-- DEC-002 · Après revue de l'import 002. Périmètre strict du premier lot.
set local search_path = pg_catalog, gravity;
update variantes set statut='valide' where id in ('f25','e25','x25') and statut='controle';
update donnees set statut='valide' where variante_id in ('f25','e25','x25')
 and id=variante_id||'-'||attribut_id||'-'||conditions and revision=1 and statut='controle'
 and nature='conseil' and attribut_id in ('fork-psi','fork-lsr','fork-hsr','fork-lsc','fork-hsc','shock-min','shock-max');

-- Aucun libellé libre ni donnée pilote dans le document public.
with approuve as (
 select d.variante_id v,d.attribut_id a,d.conditions c,d.nombre n
 from donnees d join variantes v on v.id=d.variante_id
 join modeles m on m.id=v.modele_id join sources s on s.id=v.source_id and s.id=d.source_id
 join attributs a on a.id=d.attribut_id
 where v.statut='valide' and d.statut='valide' and d.revision=1 and d.nature='conseil'
 and m.marque_id='fox' and v.millesime=2025 and s.version_doc='2025'
 and (v.id,v.declinaison,m.id,s.id) in (('f25','FLOAT','fox38','fox38-25'),('e25','FLOAT E-Bike+','fox38','fox38-25'),('x25','Factory','foxx','foxx-25'))
 and d.id=v.id||'-'||a.id||'-'||d.conditions
 and a.unite=case when a.id='fork-psi' then 'psi' when v.id='x25' then '%' else 'clic' end
 and d.convention=case when a.id='fork-psi' then 'psi initial' when v.id='x25' then '% course' else 'depuis fermé, en ouvrant' end
), plages as (
 select lb, jsonb_build_array(lb,lb+10,f.n,e.n,l.n,h.n) as ligne
 from generate_series(120,240,10) lb
 join approuve f on f.c='lb:'||lb and f.v='f25' and f.a='fork-psi'
 join approuve e on e.c=f.c and e.v='e25' and e.a=f.a
 join approuve l on l.c=f.c and l.v='f25' and l.a='fork-lsr'
 join approuve h on h.c=f.c and h.v='f25' and h.a='fork-hsr'
 join approuve le on le.c=f.c and le.v='e25' and le.a=l.a and le.n=l.n
 join approuve he on he.c=f.c and he.v='e25' and he.a=h.a and he.n=h.n
)
insert into public.gravity_editions(edition,contenu)
select 1, case when count(*)=13
 and (select count(*) from approuve where v in ('f25','e25') and c='GRIP X2' and (a,n) in (('fork-lsc',10),('fork-hsc',5)))=4
 and (select count(*) from approuve where v='x25' and c='course amortisseur' and (a,n) in (('shock-min',25),('shock-max',30)))=2
 then jsonb_build_object('format',1,'rows',jsonb_agg(ligne order by lb),'compression',jsonb_build_array(10,5),'sag',jsonb_build_array(25,30)) end
from plages;
