-- DATA-045. Ajouts atomiques, sans écriture sur les éditions FOX ni données pilote.
set local search_path = pg_catalog, gravity;
insert into marques(id,nom) values ('sc','Santa Cruz'),('bosch','Bosch'),('schwalbe','Schwalbe');
insert into sources(id,titre,url,version_doc,collecte) values
('vala25','Vala 1 MY25 · XX AXS RSV','https://www.santacruzbicycles.com/en-eu/pages/product-support/vala-1-my25','2025','2026-12-28'),
('gripx2','FOX 38 · GRIP X2','https://ridefox.com/pages/fox-38','série','2026-12-28'),
('floatx','FOX Float X · Factory','https://ridefox.com/pages/fox-float-x','série','2026-12-28');
insert into modeles(id,marque_id,domaine,famille,nom) values
('vala','sc','BIKE','Vala 1','Vala'),('mary-r','schwalbe','TYRE','Magic Mary','Magic Mary'),('cx38','bosch','MOTOR','Performance CX','Performance CX BDU38');
insert into variantes(id,modele_id,domaine,millesime,declinaison,source_id,statut) values
('vala-xx','vala','BIKE',2025,'XX AXS RSV','vala25','valide'),
('f38','fox38','FORK',2025,'Factory GRIP X2 · 160 mm','vala25','valide'),
('fx','foxx','SHOCK',2025,'Factory · 205 × 60','vala25','valide'),
('trail29','mary-r','TYRE',2025,'Trail Radial Ultra Soft 29','vala25','valide'),
('grav27','mary-r','TYRE',2025,'Gravity Radial Soft 27.5','vala25','valide'),
('bdu38','cx38','MOTOR',2025,'BDU38','vala25','valide');
insert into montages(id,velo_id,type_velo,poste,equipement_id,domaine,source_id,statut)
select 'vala25-'||poste,'vala-xx','BIKE',poste,id,domaine,'vala25','valide'
from (values ('fourche','f38','FORK'),('amortisseur','fx','SHOCK'),('pneu_av','trail29','TYRE'),('pneu_ar','grav27','TYRE'),('moteur','bdu38','MOTOR')) m(poste,id,domaine);
create temporary table facts on commit drop as select * from (values
('f38','max','Pression maximale','psi',140,'fox38-25','FLOAT et FLOAT E-Bike+ uniquement'),
('f38','travel','Débattement','mm',160,'vala25','Montage de série'),
('f38','spacers','Cales maximum','cale',6,'fox38-25','160 mm FLOAT et FLOAT E-Bike+'),
('f38','lsr','Rebond BV','clic',16,'gripx2','GRIP X2 de série'),
('f38','hsr','Rebond HV','clic',8,'gripx2','GRIP X2 de série'),
('f38','lsc','Compression BV','clic',18,'gripx2','GRIP X2 de série'),
('f38','hsc','Compression HV','clic',8,'gripx2','GRIP X2 de série'),
('fx','max','Pression maximale','psi',350,'foxx-25','FLOAT X'),
('fx','length','Entraxe','mm',205,'vala25','Montage de série'),
('fx','travel','Course','mm',60,'vala25','Montage de série'),
('fx','lsr','Rebond','clic',16,'floatx','Factory de série'),
('fx','lsc','Compression BV','clic',11,'floatx','Factory de série'),
('fx','lever','Positions du levier','position',2,'foxx-25','Ouvert / ferme'),
('trail29','width','Section','pouce',2.5,'vala25','Montage de série'),
('grav27','width','Section','pouce',2.5,'vala25','Montage de série')
) x(ref,code,libelle,unite,n,src,scope);
insert into attributs(id,domaine,libelle,unite,format_valeur)
select distinct 'tech-'||v.domaine||'-'||code,v.domaine,libelle,unite,'nombre' from pg_temp.facts x join variantes v on v.id=x.ref;
insert into donnees(id,variante_id,domaine,attribut_id,format_valeur,nombre,nature,convention,conditions,source_id,revision,statut)
select 'beta-'||ref||'-'||code,ref,v.domaine,'tech-'||v.domaine||'-'||code,'nombre',n,'constructeur',
case when unite='clic' then 'en ouvrant depuis fermé' else 'valeur nominale' end,scope,src,1,'valide'
from pg_temp.facts x join variantes v on v.id=x.ref;
create table public.gravity_catalog_beta(edition integer primary key check(edition>0),contenu jsonb not null);
alter table public.gravity_catalog_beta enable row level security;
revoke all on public.gravity_catalog_beta from public,anon,authenticated;
grant select on public.gravity_catalog_beta to anon,authenticated;
create policy beta_lecture on public.gravity_catalog_beta for select to anon,authenticated using (true);
create trigger beta_fixe before update or delete on public.gravity_catalog_beta for each row execute function gravity.geler_edition();
insert into public.gravity_catalog_beta
select 1,jsonb_build_object('status','valide','bike','vala-xx','generation','Vala 1','sizes','S M L XL XXL','collected','2026-12-28','document','Vala MY25 · XX AXS RSV','parts',
 jsonb_agg(jsonb_build_object('id',v.id,'slot',m.poste,'brand',b.nom,'model',m2.nom,'variant',v.declinaison,'year',v.millesime,'source',s.url,'facts',
 (select coalesce(jsonb_object_agg(split_part(a.id,'-',3),jsonb_build_object('value',d.nombre,'unit',a.unite,'scope',d.conditions,'source',u.url,'date',u.collecte,'rule',d.convention,'doc',u.titre,'page',d.page_doc,'status',d.statut)), '{}'::jsonb)
 from donnees d join attributs a on a.id=d.attribut_id join sources u on u.id=d.source_id where d.variante_id=v.id and d.statut='valide' and a.id like 'tech-%')) order by v.id))
from montages m join variantes v on v.id=m.equipement_id join modeles m2 on m2.id=v.modele_id join marques b on b.id=m2.marque_id join sources s on s.id=m.source_id
where m.velo_id='vala-xx' and m.statut='valide' and v.statut='valide';
