begin;
create schema gravity;
revoke all on schema gravity from public, anon, authenticated;
set local search_path = gravity, pg_catalog;

create table marques (
 id text primary key check(trim(id)<>''),
 nom text not null unique check(trim(nom)<>'')
);
create unique index marque_normalisee on marques(lower(trim(nom)));

create table modeles (
 id text primary key check(trim(id)<>''),
 marque_id text not null references marques(id),
 domaine text not null check(domaine in ('BIKE','FORK','SHOCK','TYRE','MOTOR')),
 famille text,
 nom text not null check(trim(nom)<>''),
 unique(id,domaine),
 unique(marque_id,domaine,nom)
);

create table sources (
 id text primary key check(trim(id)<>''),
 titre text not null check(trim(titre)<>''),
 url text not null check(url like 'https://_%'),
 version_doc text,
 collecte date not null
);

create table variantes (
 id text primary key check(trim(id)<>''),
 modele_id text not null,
 domaine text not null,
 millesime integer check(millesime between 1900 and 2200),
 generation text,
 declinaison text not null check(trim(declinaison)<>''),
 ref_fabricant text,
 source_id text references sources(id),
 statut text not null check(statut in ('brouillon','controle','valide')),
 foreign key(modele_id,domaine) references modeles(id,domaine),
 unique(id,domaine),
 check(statut<>'valide' or source_id is not null)
);
create unique index variante_cle on variantes(modele_id,coalesce(millesime,-1),coalesce(generation,''),lower(trim(declinaison)),coalesce(ref_fabricant,''));

create table montages (
 id text primary key check(trim(id)<>''),
 velo_id text not null,
 type_velo text not null check(type_velo='BIKE'),
 poste text not null check(poste in ('fourche','amortisseur','pneu_av','pneu_ar','moteur')),
 equipement_id text not null,
 domaine text not null,
 source_id text references sources(id),
 page_doc text,
 statut text not null check(statut in ('brouillon','controle','valide')),
 unique(velo_id,poste),
 foreign key(velo_id,type_velo) references variantes(id,domaine),
 foreign key(equipement_id,domaine) references variantes(id,domaine),
 check(domaine=case poste when 'fourche' then 'FORK' when 'amortisseur' then 'SHOCK' when 'moteur' then 'MOTOR' else 'TYRE' end),
 check(statut<>'valide' or source_id is not null)
);

create table attributs (
 id text primary key check(trim(id)<>''),
 domaine text not null,
 libelle text not null check(trim(libelle)<>''),
 unite text not null check(trim(unite)<>''),
 format_valeur text not null check(format_valeur in ('nombre','texte')),
 unique(id,domaine,format_valeur),
 unique(domaine,libelle,unite)
);

create table donnees (
 id text primary key check(trim(id)<>''),
 variante_id text not null,
 domaine text not null,
 attribut_id text not null,
 format_valeur text not null,
 nombre numeric,
 texte text,
 nature text not null check(nature in ('constructeur','usine','conseil','mesure','hypothese','retour')),
 convention text,
 conditions text,
 source_id text references sources(id),
 page_doc text,
 revision integer not null check(revision>0),
 statut text not null check(statut in ('brouillon','controle','valide')),
 foreign key(variante_id,domaine) references variantes(id,domaine),
 foreign key(attribut_id,domaine,format_valeur) references attributs(id,domaine,format_valeur),
 check((format_valeur='nombre' and texte is null) or (format_valeur='texte' and nombre is null)),
 check(statut<>'valide' or (source_id is not null and (nombre is not null or coalesce(trim(texte),'')<>'') and coalesce(trim(convention),'')<>'' and coalesce(trim(conditions),'')<>''))
);
create unique index revision_cle on donnees(variante_id,attribut_id,nature,coalesce(conditions,''),revision);

create table connaissances (
 id text primary key check(trim(id)<>''),
 variante_id text references variantes(id),
 sujet text not null check(trim(sujet)<>''),
 explication text not null check(trim(explication)<>''),
 conditions text,
 source_id text references sources(id),
 page_doc text,
 statut text not null check(statut in ('brouillon','controle','valide')),
 check(statut<>'valide' or source_id is not null)
);

revoke all on all tables in schema gravity from public, anon, authenticated;
commit;
