-- M0 inventory only. SELECTs, no write, no actual rows from private catalog.
SELECT version,name,cardinality(statements) AS statement_count,
 md5(array_to_string(statements,E'\n')) AS md5,
 encode(sha256(convert_to(array_to_string(statements,E'\n'),'UTF8')),'hex') AS sha256
FROM supabase_migrations.schema_migrations ORDER BY version;
SELECT (SELECT count(*) FROM gravity.suspension_technologies) AS technologies,
 (SELECT count(*) FROM gravity.suspension_reglages) AS commands,
 (SELECT count(*) FROM gravity.suspension_reglages WHERE statut='brouillon') AS drafts,
 (SELECT count(*) FROM gravity.suspension_reglages WHERE statut='valide') AS validated,
 (SELECT count(*) FROM pg_class c JOIN pg_namespace n ON n.oid=c.relnamespace WHERE n.nspname='gravity' AND c.relkind IN ('r','p')) AS internal_tables,
 (SELECT count(*) FROM pg_class c JOIN pg_namespace n ON n.oid=c.relnamespace WHERE n.nspname='gravity' AND c.relkind IN ('r','p') AND c.relrowsecurity) AS internal_rls,
 has_schema_privilege('anon','gravity','USAGE') AS anon_usage,
 has_schema_privilege('authenticated','gravity','USAGE') AS auth_usage,
 has_function_privilege('anon','public.rls_auto_enable()','EXECUTE') AS anon_event_execute,
 has_function_privilege('authenticated','public.rls_auto_enable()','EXECUTE') AS auth_event_execute;
SELECT 'gravity_editions' AS relation,edition,md5(contenu::text) AS digest FROM public.gravity_editions
UNION ALL SELECT 'gravity_catalog_beta',edition,md5(contenu::text) FROM public.gravity_catalog_beta ORDER BY relation,edition;
