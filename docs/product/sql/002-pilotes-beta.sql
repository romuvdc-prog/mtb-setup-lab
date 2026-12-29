-- DEC-MVP-002. Base isolée après 001. Invitations et approbations par le titulaire.
begin;
create schema gravity_pilot;
revoke all on schema gravity_pilot from public,anon,authenticated;
create table gravity_pilot.invites (
 slot smallint primary key check(slot between 1 and 10),
 email text unique not null check(email=lower(trim(email)) and email<>''),
 pilot uuid unique references auth.users(id) on delete cascade
);
alter table gravity_pilot.invites enable row level security;
revoke all on gravity_pilot.invites from public,anon,authenticated;

-- Activer comme Before User Created dans Supabase Auth.
create function public.gravity_invitation_beta(event jsonb) returns jsonb
language sql stable security definer set search_path='' as $$
 select case when event#>>'{user,app_metadata,provider}' in ('google','github')
 and exists(select from gravity_pilot.invites where pilot is null
 and email=lower(event#>>'{user,email}'))
 then '{}'::jsonb else '{"error":{"http_code":403,"message":"Invitation requise"}}'::jsonb end
$$;
revoke execute on function public.gravity_invitation_beta(jsonb) from public,anon,authenticated;
grant execute on function public.gravity_invitation_beta(jsonb) to supabase_auth_admin;

create function public.gravity_access_beta() returns boolean
language sql stable security definer set search_path='' as $$
 select exists(select from gravity_pilot.invites where pilot=auth.uid())
$$;
revoke execute on function public.gravity_access_beta() from public,anon;
grant execute on function public.gravity_access_beta() to authenticated;
create policy pilot_only on public.gravity_notebooks_beta as restrictive for all to authenticated
 using ((select public.gravity_access_beta())) with check ((select public.gravity_access_beta()));
commit;
