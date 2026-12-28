-- FEAT-001 · Import volontaire du catalogue de départ, hors migrations automatiques.
-- Libellés issus de gravity/catalog.js (e91b4ee). Aucune validation OEM.
begin;
insert into gravity.marques (id,nom) values
 ('sc','Santa Cruz'),('fox','FOX'),('bosch','Bosch')
on conflict (id) do nothing;

insert into gravity.modeles (id,marque_id,domaine,nom) values
 ('vala','sc','BIKE','Vala'),
 ('fox-38','fox','FORK','38'),
 ('fox-float-x','fox','SHOCK','Float X'),
 ('bosch-cx','bosch','MOTOR','Performance Line CX')
on conflict (id) do nothing;

-- Arrêt intégral si un identifiant est déjà affecté à un autre libellé.
do $$
begin
 if (select count(*) from gravity.marques where (id,nom) in
   (('sc','Santa Cruz'),('fox','FOX'),('bosch','Bosch'))) <> 3
 or (select count(*) from gravity.modeles where (id,marque_id,domaine,nom) in
   (('vala','sc','BIKE','Vala'),('fox-38','fox','FORK','38'),
    ('fox-float-x','fox','SHOCK','Float X'),
    ('bosch-cx','bosch','MOTOR','Performance Line CX'))) <> 4
 then raise exception 'Conflit de codes du catalogue. Import annulé.';
 end if;
end $$;
commit;

select m.nom as marque, v.nom as modele, v.domaine
from gravity.modeles v join gravity.marques m on m.id=v.marque_id
where v.id in ('vala','fox-38','fox-float-x','bosch-cx')
order by v.domaine;
