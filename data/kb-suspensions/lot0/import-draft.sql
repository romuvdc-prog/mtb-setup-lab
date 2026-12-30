-- LIV-A5-001 / 2026-12-29 / append-only brouillon
-- Source: official FOX 2026 manuals; Öhlins exact product page.
-- Do not run against another schema; never promote or modify existing rows.
with candidates(id,variante_id,domaine,attribut_id,nombre,source_id,page_doc,conditions) as (
 values
 ('a5-l0-f36-max-r1','kb-f36-26','FORK','tech-FORK-max',120,'kb-fox36-26','Setting Fork Air Pressure','36 mm MY2026; température de référence 70–75 °F'),
 ('a5-l0-f38-max-r1','kb-f38-26','FORK','tech-FORK-max',140,'kb-fox38-26','Setting Fork Air Pressure','38 FLOAT / E-Bike+ MY2026; exclut Rhythm; 70–75 °F'),
 ('a5-l0-f40-max-r1','kb-f40-26','FORK','tech-FORK-max',120,'kb-fox40-26','Setting Fork Air Pressure','40 FLOAT MY2026; 70–75 °F'),
 ('a5-l0-sl-evol-max-r1','kb-floatsl-evol-26','SHOCK','tech-SHOCK-max',350,'kb-foxx-sl-26','Setting Shock Air Pressure','FLOAT SL EVOL MY2026; 70–75 °F'),
 ('a5-l0-sl-nonevol-max-r1','kb-floatsl-nonevol-26','SHOCK','tech-SHOCK-max',300,'kb-foxx-sl-26','Setting Shock Air Pressure','FLOAT SL non-EVOL MY2026; série Factory à confirmer; 70–75 °F'),
 ('a5-l0-floatx-max-r1','kb-floatx-26','SHOCK','tech-SHOCK-max',350,'kb-foxx-sl-26','Setting Shock Air Pressure','FLOAT X MY2026; 70–75 °F'),
 ('a5-l0-x2-max-r1','kb-x2-26','SHOCK','tech-SHOCK-max',350,'kb-foxx2-26','Setting Sag','FLOAT X2 MY2026; ne pas transposer aux autres millésimes'),
 ('a5-l0-oh36-air-travel-r1','kb-oh36-air','FORK','tech-FORK-travel',160,'kb-oh36-air','Features','RXF36 m.2 Air TTX18 29/44/160; FGMTB 3616 2011')
)
insert into gravity.donnees(id,variante_id,domaine,attribut_id,format_valeur,nombre,texte,nature,convention,conditions,source_id,page_doc,revision,statut)
select c.id,c.variante_id,c.domaine,c.attribut_id,'nombre',c.nombre,null,'constructeur',
 case when c.attribut_id='tech-FORK-travel' then 'Débattement nominal en mm' else 'Pression manométrique maximale en psi; pas une recommandation de gonflage' end,
 c.conditions,c.source_id,c.page_doc,1,'brouillon'
from candidates c join gravity.variantes v on v.id=c.variante_id and v.domaine=c.domaine and v.statut='brouillon'
join gravity.suspension_technologies t on t.variante_id=v.id and t.statut='brouillon' and t.ressort='air'
join gravity.attributs a on a.id=c.attribut_id and a.domaine=c.domaine and a.format_valeur='nombre'
join gravity.sources s on s.id=c.source_id
where not exists(select 1 from gravity.donnees d where d.variante_id=c.variante_id and d.attribut_id=c.attribut_id and d.nature='constructeur')
on conflict(id) do nothing
returning id,variante_id,nombre,statut;
