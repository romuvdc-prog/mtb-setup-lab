-- PROPOSITION NON APPLIQUEE. Hors migrations automatiques. Exécuter uniquement sur clone/staging après revue A4.
-- Prérequis : sauvegarde, inventaire des rôles et privilèges, vérifier absence de dépendances légitimes.
begin;
alter table gravity.marques enable row level security;
alter table gravity.modeles enable row level security;
alter table gravity.variantes enable row level security;
alter table gravity.sources enable row level security;
alter table gravity.montages enable row level security;
alter table gravity.attributs enable row level security;
alter table gravity.donnees enable row level security;
alter table gravity.connaissances enable row level security;
-- Conserver le schéma interne fermé. Ne pas modifier le trigger géré ensure_rls.
revoke all on schema gravity from public, anon, authenticated;
revoke all on all tables in schema gravity from public, anon, authenticated;
revoke execute on function public.rls_auto_enable() from public, anon, authenticated;
-- Inventaire préalable séparé : pg_roles / pg_auth_members / pg_default_acl / Data API dashboard.
-- Requêtes de constat sur clone, ne modifient pas les rôles créateurs ni le trigger.
select n.nspname,c.relname,c.relkind,c.relacl from pg_class c join pg_namespace n on n.oid=c.relnamespace where n.nspname in ('gravity','public') and c.relkind in ('r','p','v','m','S');
select defaclrole::regrole,defaclnamespace,defaclobjtype,defaclacl from pg_default_acl;
select rolname,rolbypassrls,rolsuper from pg_roles where rolname in ('anon','authenticated','service_role');
-- Contrôles pré-commit. Une exception annule la transaction.
do $a3_qa$
declare role_name text;
begin
 if exists(select 1 from pg_class c join pg_namespace n on n.oid=c.relnamespace
 where n.nspname='gravity' and c.relkind in ('r','p') and not c.relrowsecurity) then
 raise exception 'gravity RLS incomplete'; end if;
 if has_schema_privilege('anon','gravity','USAGE') or has_schema_privilege('authenticated','gravity','USAGE')
 or has_function_privilege('anon','public.rls_auto_enable()','EXECUTE')
 or has_function_privilege('authenticated','public.rls_auto_enable()','EXECUTE') then
 raise exception 'public access remains'; end if;
 if not has_table_privilege('anon','public.gravity_editions','SELECT')
 or not has_table_privilege('anon','public.gravity_catalog_beta','SELECT') then
 raise exception 'legacy public read changed'; end if;
 for role_name in select unnest(array['anon','authenticated']) loop
   if not has_table_privilege(role_name,'public.gravity_editions','SELECT') or not has_table_privilege(role_name,'public.gravity_catalog_beta','SELECT') then raise exception 'Legacy read missing for %',role_name; end if;
   if exists(select 1 from pg_class c join pg_namespace n on n.oid=c.relnamespace where n.nspname='gravity' and c.relkind in ('r','p','v','m') and has_table_privilege(role_name,c.oid,'SELECT,INSERT,UPDATE,DELETE,TRUNCATE')) then raise exception 'Internal privilege remains for %',role_name; end if;
   if has_table_privilege(role_name,'public.gravity_editions','INSERT,UPDATE,DELETE,TRUNCATE') or has_table_privilege(role_name,'public.gravity_catalog_beta','INSERT,UPDATE,DELETE,TRUNCATE') then raise exception 'Legacy write granted to %',role_name; end if;
 end loop;
end;
$a3_qa$;
-- Restants : tests effectifs SET ROLE / REST GET et DML négatifs, test DDL event_trigger
-- sur clone. Ne pas appeler la fonction privilégiée. Défauts de grants à traiter par rôle créateur
-- après inventaire, pas de REVOKE global aveugle. Voir publication-protocol.md.
-- Intentionnellement rollback pour revue de cette proposition. A3 génère migration approuvée distincte.
rollback;
