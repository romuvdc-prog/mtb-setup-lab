-- DATA-011 · Une ligne par édition figée. Aucune exposition du schéma gravity.
create table public.gravity_editions (
 edition integer primary key check(edition > 0),
 contenu jsonb not null check(jsonb_typeof(contenu)='object' and contenu @> '{"format":1}'::jsonb),
 publiee timestamptz not null default now()
);
alter table public.gravity_editions enable row level security;
revoke all on public.gravity_editions from public,anon,authenticated;
grant select on public.gravity_editions to anon,authenticated;
create policy lecture_editions on public.gravity_editions for select to anon,authenticated using (true);
create function gravity.geler_edition() returns trigger language plpgsql set search_path='' as $$
begin raise exception 'Publier une nouvelle édition'; end $$;
revoke all on function gravity.geler_edition() from public,anon,authenticated;
create trigger editions_fixes before update or delete on public.gravity_editions
for each row execute function gravity.geler_edition();
