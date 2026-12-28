-- TEST-009 | Exécuter le fichier EN ENTIER sur la base de recette.
-- Montages fictifs. Ne jamais utiliser pour régler un vélo.
-- Tous les ajouts sont annulés à la fin. Ne pas remplacer ROLLBACK.
begin;
insert into gravity.marques (id,nom) values
 ('b-q9-V01', 'Orbea'),
 ('b-q9-V02', 'Transition'),
 ('b-q9-V03', 'Specialized'),
 ('b-q9-V04', 'Trek'),
 ('b-q9-V05', 'Giant'),
 ('b-q9-V06', 'SCOTT'),
 ('sc', 'Santa Cruz'),
 ('b-q9-V08', 'COMMENCAL'),
 ('b-q9-V09', 'Propain'),
 ('b-q9-V10', 'Norco'),
 ('b-q9-F01', 'RockShox'),
 ('b-q9-F02', 'Manitou'),
 ('b-q9-F03', 'Marzocchi'),
 ('b-q9-F04', 'Formula'),
 ('fox', 'FOX'),
 ('b-q9-A01', 'Öhlins'),
 ('b-q9-A02', 'DVO'),
 ('b-q9-A03', 'EXT'),
 ('b-q9-A04', 'Cane Creek'),
 ('b-q9-A05', 'Fast Suspension')
on conflict (id) do nothing;

insert into gravity.modeles (id,marque_id,domaine,nom) values
 ('m-q9-V01', 'b-q9-V01', 'BIKE', 'Rallon'),
 ('m-q9-V02', 'b-q9-V02', 'BIKE', 'Spire'),
 ('m-q9-V03', 'b-q9-V03', 'BIKE', 'Enduro'),
 ('m-q9-V04', 'b-q9-V04', 'BIKE', 'Slash'),
 ('m-q9-V05', 'b-q9-V05', 'BIKE', 'Reign'),
 ('m-q9-V06', 'b-q9-V06', 'BIKE', 'Ransom'),
 ('vala', 'sc', 'BIKE', 'Vala'),
 ('m-q9-V08', 'b-q9-V08', 'BIKE', 'META V5'),
 ('m-q9-V09', 'b-q9-V09', 'BIKE', 'Tyee'),
 ('m-q9-V10', 'b-q9-V10', 'BIKE', 'Sight'),
 ('m-q9-F01', 'b-q9-F01', 'FORK', 'ZEB'),
 ('m-q9-F02', 'b-q9-F02', 'FORK', 'Mezzer'),
 ('m-q9-F03', 'b-q9-F03', 'FORK', 'Super Z'),
 ('m-q9-F04', 'b-q9-F04', 'FORK', 'Selva'),
 ('fox-38', 'fox', 'FORK', '38'),
 ('m-q9-A01', 'b-q9-A01', 'SHOCK', 'TTX22m.2'),
 ('m-q9-A02', 'b-q9-A02', 'SHOCK', 'Jade X'),
 ('m-q9-A03', 'b-q9-A03', 'SHOCK', 'Storia'),
 ('m-q9-A04', 'b-q9-A04', 'SHOCK', 'Tigon'),
 ('m-q9-A05', 'b-q9-A05', 'SHOCK', 'Fenix')
on conflict (id) do nothing;

insert into gravity.sources (id,titre,url,collecte) values
 ('s-q9-V01', 'Orbea Rallon · Rallon · génération 2022–2025 · repère 2022', 'https://www.orbea.com/en-za/support/manual-list/bike/mtb/rallon/75', '2026-12-28'),
 ('s-q9-V02', 'Transition Spire · Alloy · gamme 2021–2026 · repère 2022', 'https://www.transitionbikes.com/Product-Support-By-Model-Version-Details/Spire-Alloy/31', '2026-12-28'),
 ('s-q9-V03', 'Specialized Enduro · Comp · repère 2023', 'https://www.specialized.com/fr/fr/enduro-comp/p/200513?color=349322-200513', '2026-12-28'),
 ('s-q9-V04', 'Trek Slash · Gen 6 · repère 2024', 'https://www.trekbikes.com/us/en_US/equipment/cycling-components/bike-rear-suspension/trek-slash-gen-6-carbon-chainstay/p/5319741/', '2026-12-28'),
 ('s-q9-V05', 'Giant Reign · 1 · repère 2024', 'https://static.giant-bicycles.com/pdf/giant-reign-1-en-au-3526.pdf#page=1', '2026-12-28'),
 ('s-q9-V06', 'SCOTT Ransom · Ransom · manuel 2024 · repère 2024', 'https://asset-misc.scott-sports.com/Ran/Ransom_Manual_A4_2024_BIKE_SCOTT-Sports_FR_2118623.pdf#page=2', '2026-12-28'),
 ('s-q9-V07', 'Santa Cruz Vala · Vala 1 · repère 2025', 'https://www.santacruzbicycles.com/fr-de/pages/product-support/vala-1-my25', '2026-12-28'),
 ('s-q9-V08', 'COMMENCAL META V5 · Signature Glittery White · repère 2025', 'https://www.commencal.com/ad/fr/bikes/bikes/enduro/meta%20v5/BT4MTRV5SGEU3M.html', '2026-12-28'),
 ('s-q9-V09', 'Propain Tyee · 6.1 AL Enduro · repère 2026', 'https://service.propain-bikes.com/en_EN/tyee-al-enduro/fur-welches-modelljahr-ist-der-tyee-61-al-enduro-verfugbar', '2026-12-28'),
 ('s-q9-V10', 'Norco Sight · C1 160 MX · repère 2026', 'https://www.norco.com/bikes/mountain/all-mountain/sight-160/26-sight-c1-160/', '2026-12-28'),
 ('s-q9-F01', 'RockShox ZEB · Ultimate A2 · 2023–2026 · repère 2023', 'https://www.sram.com/globalassets/document-hierarchy/service-manuals/rockshox/front-suspension/2023-zeb-lyrik-pike-manuel-dentretien.pdf#page=13', '2026-12-28'),
 ('s-q9-F02', 'Manitou Mezzer · Pro · repère 2024', 'https://www.bikeperfect.com/reviews/manitou-mezzer-pro-mtb-fork-review', '2026-12-28'),
 ('s-q9-F03', 'Marzocchi Super Z · Super Z · repère 2024', 'https://www.bikeradar.com/news/marzocchi-super-z-fork', '2026-12-28'),
 ('s-q9-F04', 'Formula Selva · S · repère 2025', 'https://enduro-mtb.com/en/formula-selva-s-best-mtb-fork-test/', '2026-12-28'),
 ('s-q9-F05', 'FOX 38 · 38 · manuel 2025 · repère 2025', 'https://tech.ridefox.com/bike/owners-manuals/2979/', '2026-12-28'),
 ('s-q9-A01', 'Öhlins TTX22m.2 · TTX22m.2 · repère 2022', 'https://www.ohlins.com/en-us/about-us/news/ttx22m2', '2026-12-28'),
 ('s-q9-A02', 'DVO Jade X · Jade X · repère 2022', 'https://singletrackworld.com/2022/10/dvo-jade-x-coil-shock-review/', '2026-12-28'),
 ('s-q9-A03', 'EXT Storia · V3 · repère 2023', 'https://emerald-mtb.com/ext-shock/', '2026-12-28'),
 ('s-q9-A04', 'Cane Creek Tigon · Tigon · repère 2023', 'https://www.pinkbike.com/news/review-cane-creek-tigon-the-air-charged-coil-shock.html', '2026-12-28'),
 ('s-q9-A05', 'Fast Suspension Fenix · 2.0 · repère 2025', 'https://www.fast-suspension.com/fr/actualites/fenix-20', '2026-12-28');

insert into gravity.variantes (id,modele_id,domaine,millesime,declinaison,source_id,statut) values
 ('q9-V01', 'm-q9-V01', 'BIKE', 2022, 'Rallon · génération 2022–2025', 's-q9-V01', 'brouillon'),
 ('q9-V02', 'm-q9-V02', 'BIKE', 2022, 'Alloy · gamme 2021–2026', 's-q9-V02', 'brouillon'),
 ('q9-V03', 'm-q9-V03', 'BIKE', 2023, 'Comp', 's-q9-V03', 'brouillon'),
 ('q9-V04', 'm-q9-V04', 'BIKE', 2024, 'Gen 6', 's-q9-V04', 'brouillon'),
 ('q9-V05', 'm-q9-V05', 'BIKE', 2024, '1', 's-q9-V05', 'brouillon'),
 ('q9-V06', 'm-q9-V06', 'BIKE', 2024, 'Ransom · manuel 2024', 's-q9-V06', 'brouillon'),
 ('q9-V07', 'vala', 'BIKE', 2025, 'Vala 1', 's-q9-V07', 'brouillon'),
 ('q9-V08', 'm-q9-V08', 'BIKE', 2025, 'Signature Glittery White', 's-q9-V08', 'brouillon'),
 ('q9-V09', 'm-q9-V09', 'BIKE', 2026, '6.1 AL Enduro', 's-q9-V09', 'brouillon'),
 ('q9-V10', 'm-q9-V10', 'BIKE', 2026, 'C1 160 MX', 's-q9-V10', 'brouillon'),
 ('q9-F01', 'm-q9-F01', 'FORK', 2023, 'Ultimate A2 · 2023–2026', 's-q9-F01', 'brouillon'),
 ('q9-F02', 'm-q9-F02', 'FORK', NULL, 'Pro', 's-q9-F02', 'brouillon'),
 ('q9-F03', 'm-q9-F03', 'FORK', NULL, 'Super Z', 's-q9-F03', 'brouillon'),
 ('q9-F04', 'm-q9-F04', 'FORK', NULL, 'S', 's-q9-F04', 'brouillon'),
 ('q9-F05', 'fox-38', 'FORK', 2025, '38 · manuel 2025', 's-q9-F05', 'brouillon'),
 ('q9-A01', 'm-q9-A01', 'SHOCK', NULL, 'TTX22m.2', 's-q9-A01', 'brouillon'),
 ('q9-A02', 'm-q9-A02', 'SHOCK', NULL, 'Jade X', 's-q9-A02', 'brouillon'),
 ('q9-A03', 'm-q9-A03', 'SHOCK', NULL, 'V3', 's-q9-A03', 'brouillon'),
 ('q9-A04', 'm-q9-A04', 'SHOCK', NULL, 'Tigon', 's-q9-A04', 'brouillon'),
 ('q9-A05', 'm-q9-A05', 'SHOCK', NULL, '2.0', 's-q9-A05', 'brouillon');

insert into gravity.montages (id,velo_id,type_velo,poste,equipement_id,domaine,statut) values
 ('q9-V01-fourche', 'q9-V01', 'BIKE', 'fourche', 'q9-F01', 'FORK', 'brouillon'),
 ('q9-V01-amortisseur', 'q9-V01', 'BIKE', 'amortisseur', 'q9-A01', 'SHOCK', 'brouillon'),
 ('q9-V02-fourche', 'q9-V02', 'BIKE', 'fourche', 'q9-F02', 'FORK', 'brouillon'),
 ('q9-V02-amortisseur', 'q9-V02', 'BIKE', 'amortisseur', 'q9-A02', 'SHOCK', 'brouillon'),
 ('q9-V03-fourche', 'q9-V03', 'BIKE', 'fourche', 'q9-F03', 'FORK', 'brouillon'),
 ('q9-V03-amortisseur', 'q9-V03', 'BIKE', 'amortisseur', 'q9-A03', 'SHOCK', 'brouillon'),
 ('q9-V04-fourche', 'q9-V04', 'BIKE', 'fourche', 'q9-F04', 'FORK', 'brouillon'),
 ('q9-V04-amortisseur', 'q9-V04', 'BIKE', 'amortisseur', 'q9-A04', 'SHOCK', 'brouillon'),
 ('q9-V05-fourche', 'q9-V05', 'BIKE', 'fourche', 'q9-F05', 'FORK', 'brouillon'),
 ('q9-V05-amortisseur', 'q9-V05', 'BIKE', 'amortisseur', 'q9-A05', 'SHOCK', 'brouillon'),
 ('q9-V06-fourche', 'q9-V06', 'BIKE', 'fourche', 'q9-F01', 'FORK', 'brouillon'),
 ('q9-V06-amortisseur', 'q9-V06', 'BIKE', 'amortisseur', 'q9-A02', 'SHOCK', 'brouillon'),
 ('q9-V07-fourche', 'q9-V07', 'BIKE', 'fourche', 'q9-F02', 'FORK', 'brouillon'),
 ('q9-V07-amortisseur', 'q9-V07', 'BIKE', 'amortisseur', 'q9-A03', 'SHOCK', 'brouillon'),
 ('q9-V08-fourche', 'q9-V08', 'BIKE', 'fourche', 'q9-F03', 'FORK', 'brouillon'),
 ('q9-V08-amortisseur', 'q9-V08', 'BIKE', 'amortisseur', 'q9-A04', 'SHOCK', 'brouillon'),
 ('q9-V09-fourche', 'q9-V09', 'BIKE', 'fourche', 'q9-F04', 'FORK', 'brouillon'),
 ('q9-V09-amortisseur', 'q9-V09', 'BIKE', 'amortisseur', 'q9-A05', 'SHOCK', 'brouillon'),
 ('q9-V10-fourche', 'q9-V10', 'BIKE', 'fourche', 'q9-F05', 'FORK', 'brouillon'),
 ('q9-V10-amortisseur', 'q9-V10', 'BIKE', 'amortisseur', 'q9-A01', 'SHOCK', 'brouillon');

-- Vérifier les résultats sur le seul périmètre du jeu de recette.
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
 (id='q9-V01' and fabricant='Orbea' and produit='Rallon') or
 (id='q9-V02' and fabricant='Transition' and produit='Spire') or
 (id='q9-V03' and fabricant='Specialized' and produit='Enduro') or
 (id='q9-V04' and fabricant='Trek' and produit='Slash') or
 (id='q9-V05' and fabricant='Giant' and produit='Reign') or
 (id='q9-V06' and fabricant='SCOTT' and produit='Ransom') or
 (id='q9-V07' and fabricant='Santa Cruz' and produit='Vala') or
 (id='q9-V08' and fabricant='COMMENCAL' and produit='META V5') or
 (id='q9-V09' and fabricant='Propain' and produit='Tyee') or
 (id='q9-V10' and fabricant='Norco' and produit='Sight') or
 (id='q9-F01' and fabricant='RockShox' and produit='ZEB') or
 (id='q9-F02' and fabricant='Manitou' and produit='Mezzer') or
 (id='q9-F03' and fabricant='Marzocchi' and produit='Super Z') or
 (id='q9-F04' and fabricant='Formula' and produit='Selva') or
 (id='q9-F05' and fabricant='FOX' and produit='38') or
 (id='q9-A01' and fabricant='Öhlins' and produit='TTX22m.2') or
 (id='q9-A02' and fabricant='DVO' and produit='Jade X') or
 (id='q9-A03' and fabricant='EXT' and produit='Storia') or
 (id='q9-A04' and fabricant='Cane Creek' and produit='Tigon') or
 (id='q9-A05' and fabricant='Fast Suspension' and produit='Fenix')
)
select case when obtenu=attendu then 'OK' else 'ECART' end as resultat,test,obtenu,attendu
from bilan order by resultat,test;
rollback;
