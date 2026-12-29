-- Lot 0: read-only assertions. Expected 8 draft facts, 0 duplicates, 0 missing sources.
select count(*) as imported,
 count(*) filter(where d.statut<>'brouillon') as non_drafts,
 count(*) filter(where s.id is null or d.page_doc is null or d.convention is null or d.conditions is null) as incomplete_provenance,
 count(*) filter(where d.nombre is null or d.revision<>1) as invalid_values
from gravity.donnees d left join gravity.sources s on s.id=d.source_id where d.id like 'a5-l0-%';
select variante_id,attribut_id,nature,revision,count(*) from gravity.donnees where variante_id in (select variante_id from gravity.donnees where id like 'a5-l0-%') group by 1,2,3,4 having count(*)>1;
select count(*) as coil_pressure from gravity.suspension_reglages r join gravity.suspension_technologies t using(variante_id) where t.ressort='coil' and r.code like 'pressure%';
select count(*) as invalid_external_bottomout from gravity.suspension_reglages r join gravity.suspension_technologies t using(variante_id) where r.code in ('hbc','hbo','hbo_internal') and r.acces='pilote' and t.butee is distinct from 'hydraulique_externe';
