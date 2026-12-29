-- Uniquement dans mtb-lab-recette, sans envoi de mail ni création de session.
begin;
insert into auth.users(id) values ('11111111-1111-4111-8111-111111111111'),('22222222-2222-4222-8222-222222222222');
insert into gravity_pilot.invites values(1,'first@example.test','11111111-1111-4111-8111-111111111111');
set local role authenticated;
set local request.jwt.claim.sub='11111111-1111-4111-8111-111111111111';
insert into public.gravity_notebooks_beta(mutation,snapshot) values(gen_random_uuid(),'{"book":{}}');
do $$begin
 if (select count(*) from public.gravity_notebooks_beta)<>1 then raise exception 'lecture A';end if;
end$$;
set local request.jwt.claim.sub='22222222-2222-4222-8222-222222222222';
do $$begin
 if public.gravity_access_beta() or exists(select from public.gravity_notebooks_beta) then raise exception 'intrusion';end if;
 begin
  insert into public.gravity_notebooks_beta(mutation,snapshot) values(gen_random_uuid(),'{"book":{}}');
  raise exception 'intrusion écriture';
 exception when insufficient_privilege then null;
 end;
end$$;
reset role;
insert into gravity_pilot.invites values(2,'second@example.test','22222222-2222-4222-8222-222222222222');
set local role authenticated;
insert into public.gravity_notebooks_beta(mutation,snapshot) values(gen_random_uuid(),'{"book":{}}');
do $$begin
 if (select count(*) from public.gravity_notebooks_beta)<>1 or exists(select from public.gravity_notebooks_beta where owner<>auth.uid()) then raise exception 'isolation B';end if;
end$$;
select 'OK isolation et refus hors liste' as resultat;
rollback;
