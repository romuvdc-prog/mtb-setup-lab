-- Recette isolée exclusivement. Ne pas appliquer au projet public avant revue.
begin;
create table public.gravity_notebooks_beta (
 owner uuid primary key default auth.uid() references auth.users(id) on delete cascade,
 revision bigint not null default 1 check(revision > 0),
 mutation uuid not null,
 snapshot jsonb not null check(jsonb_typeof(snapshot)='object' and snapshot ? 'book' and octet_length(snapshot::text)<=2000000)
);
alter table public.gravity_notebooks_beta enable row level security;
revoke all on public.gravity_notebooks_beta from public, anon, authenticated;
grant select,insert,update on public.gravity_notebooks_beta to authenticated;
create policy own_book on public.gravity_notebooks_beta for all to authenticated
 using (owner=(select auth.uid())) with check(owner=(select auth.uid()));
create function public.gravity_check_revision_beta() returns trigger language plpgsql set search_path='' as $$
begin
 if tg_op='INSERT' then
   if new.revision<>1 then raise exception 'Initial revision required'; end if;
 elsif new.owner<>old.owner or new.revision<>old.revision+1 or new.mutation=old.mutation then
   raise exception 'Stale or repeated revision';
 end if;
 return new;
end $$;
revoke execute on function public.gravity_check_revision_beta() from public,anon,authenticated;
create trigger require_revision before insert or update on public.gravity_notebooks_beta
 for each row execute function public.gravity_check_revision_beta();
commit;
