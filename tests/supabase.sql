-- Base de recette après migration. Aucun enregistrement conservé.
begin;
do $$
declare r text;
begin
 if (select count(*) from pg_tables where schemaname='gravity')<>8 then raise exception 'Tables manquantes'; end if;
 foreach r in array array['anon','authenticated'] loop
  if has_schema_privilege(r,'gravity','USAGE') or exists (
    select 1 from pg_tables where schemaname='gravity' and has_table_privilege(r,'gravity.'||tablename,'SELECT,INSERT,UPDATE,DELETE')
  ) then raise exception 'Droits inattendus pour %', r; end if;
 end loop;
end $$;
rollback;
