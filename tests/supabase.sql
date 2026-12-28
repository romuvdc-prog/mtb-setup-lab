-- TEST-003 / BUG-001 : contrôle en lecture seule après migration.
-- Le planificateur peut réordonner les filtres. Utiliser les OID réels.
begin;
do $$
declare
  r name;
  attendues text[] := array['attributs','connaissances','donnees','marques',
                            'modeles','montages','sources','variantes'];
begin
  if (select array_agg(c.relname::text order by c.relname::text collate "C")
      from pg_catalog.pg_class c
      where c.relnamespace = 'gravity'::regnamespace
        and c.relkind in ('r','p')) is distinct from attendues then
    raise exception 'Liste des tables gravity inattendue';
  end if;
  foreach r in array array['anon','authenticated']::name[] loop
    if has_schema_privilege(r,'gravity','USAGE') or exists (
      select 1 from pg_catalog.pg_class c
      where c.relnamespace = 'gravity'::regnamespace
        and c.relkind in ('r','p')
        and has_table_privilege(r,c.oid,'SELECT,INSERT,UPDATE,DELETE')
    ) then
      raise exception 'Droits inattendus pour %', r;
    end if;
  end loop;
end $$;
rollback;
