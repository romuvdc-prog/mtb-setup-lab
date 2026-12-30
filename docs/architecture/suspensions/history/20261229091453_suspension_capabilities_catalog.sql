create table gravity.suspension_technologies (
 variante_id text primary key, domaine text not null check(domaine in ('FORK','SHOCK')),
 ressort text not null check(ressort in ('air','coil','hybride','inconnu')),
 hydraulique text, chambres jsonb not null default '[]' check(jsonb_typeof(chambres)='array'),
 butee text check(butee in ('hydraulique_externe','hydraulique_interne','elastomere','inconnue')),
 source_id text not null references gravity.sources(id), section_doc text not null, statut text not null default 'brouillon' check(statut in ('brouillon','controle','valide')),
 foreign key(variante_id,domaine) references gravity.variantes(id,domaine)
);
create table gravity.suspension_reglages (
 variante_id text not null references gravity.suspension_technologies(variante_id),
 code text not null, libelle text not null, acces text not null check(acces in ('pilote','atelier','mesure')),
 format text not null check(format in ('nombre','liste','inconnu')), unite text,
 minimum numeric, maximum numeric, pas numeric, nombre_clics_annonce integer check(nombre_clics_annonce>0),
 options jsonb, convention text, conditions jsonb not null default '{}' check(jsonb_typeof(conditions)='object'),
 source_id text not null references gravity.sources(id), section_doc text not null,
 statut text not null default 'brouillon' check(statut in ('brouillon','controle','valide')),
 primary key(variante_id,code), check(minimum is null or maximum is null or minimum<=maximum),
 check(pas is null or pas>0), check(options is null or jsonb_typeof(options)='array'),
 check(format='liste' or options is null),
 check(statut<>'valide' or (format='nombre' and minimum is not null and maximum is not null and pas is not null and unite is not null and convention is not null) or (format='liste' and options is not null and jsonb_array_length(options)>0))
);
alter table gravity.suspension_technologies enable row level security;
alter table gravity.suspension_reglages enable row level security;
revoke all on gravity.suspension_technologies,gravity.suspension_reglages from public,anon,authenticated;