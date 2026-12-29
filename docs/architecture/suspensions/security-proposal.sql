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
-- Contrôles pré-commit. Une exception annule la transaction.
do $$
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
end $$;
-- Intentionnellement rollback pour revue de cette proposition. A3 génère migration approuvée distincte.
rollback;
