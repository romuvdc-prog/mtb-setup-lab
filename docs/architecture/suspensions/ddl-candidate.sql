-- DDL candidate NOYAU relationnel, non appliquée, hors migrations automatiques.
-- Clone isolé uniquement après autorisation. Ne couvre pas encore toutes les tables métier,
-- les procédures de seal/publication et la validation sémantique. ROLLBACK obligatoire.
begin;
create schema gravity_susp_candidate;
revoke all on schema gravity_susp_candidate from public, anon, authenticated;
create table gravity_susp_candidate.registry (
 kind text not null check(kind in ('tech','command','unit','context','physics','params')),
 code text not null, version integer not null check(version>0),
 definition jsonb not null check(jsonb_typeof(definition)='object'),
 digest text not null check(digest ~ '^[0-9a-f]{64}$'),
 primary key(kind,code,version)
);
create table gravity_susp_candidate.revision (
 variant_id text not null, rev integer not null check(rev>0), domain text not null check(domain in ('FORK','SHOCK')),
 identity jsonb not null check(jsonb_typeof(identity)='object'),
 registry_digest text not null check(registry_digest ~ '^[0-9a-f]{64}$'),
 supersedes integer, sealed_digest text check(sealed_digest ~ '^[0-9a-f]{64}$'),
 primary key(variant_id,rev),
 foreign key(variant_id,domain) references gravity.variantes(id,domaine),
 foreign key(variant_id,supersedes) references gravity_susp_candidate.revision(variant_id,rev),
 check(supersedes is null or supersedes<rev)
);
create table gravity_susp_candidate.instance (
 variant_id text not null, rev integer not null, instance_id text not null,
 kind text not null default 'tech' check(kind='tech'), code text not null, version integer not null,
 parent_id text, params jsonb not null check(jsonb_typeof(params)='object'),
 primary key(variant_id,rev,instance_id),
 foreign key(variant_id,rev) references gravity_susp_candidate.revision,
 foreign key(kind,code,version) references gravity_susp_candidate.registry,
 foreign key(variant_id,rev,parent_id) references gravity_susp_candidate.instance,
 check(parent_id is distinct from instance_id)
);
create table gravity_susp_candidate.command (
 variant_id text not null, rev integer not null, command_id text not null, instance_id text not null,
 kind text not null default 'command' check(kind='command'), code text not null, version integer not null,
 unit_kind text not null default 'unit' check(unit_kind='unit'), unit_code text, unit_version integer,
 access text not null check(access in ('pilot','workshop','info')), editable boolean not null,
 value_type text not null check(value_type in ('number','integer','enum','boolean','unknown')),
 min_value numeric, max_value numeric, step numeric,
 primary key(variant_id,rev,command_id),
 foreign key(variant_id,rev,instance_id) references gravity_susp_candidate.instance,
 foreign key(kind,code,version) references gravity_susp_candidate.registry,
 foreign key(unit_kind,unit_code,unit_version) references gravity_susp_candidate.registry,
 check((unit_code is null)=(unit_version is null)),
 check(access='pilot' or not editable),
 check(value_type<>'unknown' or not editable),
 check(min_value is null or max_value is null or min_value<=max_value),
 check(step is null or step>0),
 check(not(editable and value_type in ('integer','number')) or (min_value is not null and max_value is not null and step is not null and unit_code is not null)),
 check(value_type<>'integer' or ((min_value is null or trunc(min_value)=min_value) and (max_value is null or trunc(max_value)=max_value) and (step is null or trunc(step)=step)))
);
create table gravity_susp_candidate.option_value (
 variant_id text not null, rev integer not null, command_id text not null, option_id text not null, label text not null,
 primary key(variant_id,rev,command_id,option_id),
 foreign key(variant_id,rev,command_id) references gravity_susp_candidate.command
);
create table gravity_susp_candidate.dependency (
 variant_id text not null, rev integer not null, command_id text not null, depends_on text not null,
 primary key(variant_id,rev,command_id,depends_on),
 foreign key(variant_id,rev,command_id) references gravity_susp_candidate.command,
 foreign key(variant_id,rev,depends_on) references gravity_susp_candidate.command,
 check(command_id<>depends_on)
);
create table gravity_susp_candidate.evidence (
 variant_id text not null, rev integer not null, evidence_id text not null,
 source_id text not null references gravity.sources(id), source_snapshot jsonb not null,
 source_kind text not null check(source_kind in ('manufacturer','documentedMeasurement','fixture')),
 locator text not null check(length(trim(locator))>0), field_path text not null check(field_path like '/%'),
 primary key(variant_id,rev,evidence_id),
 foreign key(variant_id,rev) references gravity_susp_candidate.revision
);
create table gravity_susp_candidate.command_evidence (
 variant_id text not null, rev integer not null, command_id text not null,evidence_id text not null,
 primary key(variant_id,rev,command_id,evidence_id),
 foreign key(variant_id,rev,command_id) references gravity_susp_candidate.command,
 foreign key(variant_id,rev,evidence_id) references gravity_susp_candidate.evidence
);
-- Append-only registries. Normal operation no grants to public roles.
create function gravity_susp_candidate.reject_mutation() returns trigger language plpgsql set search_path=pg_catalog as $$
begin raise exception 'Immutable registry/revision'; end; $;
create trigger registry_immutable before update or delete on gravity_susp_candidate.registry
for each row execute function gravity_susp_candidate.reject_mutation();
-- Child edit checks parent seal and locks row to serialize with future seal procedure.
-- UPDATE across revisions forbidden to avoid editing sealed source rows.
create function gravity_susp_candidate.guard_child() returns trigger language plpgsql set search_path=pg_catalog as $$
declare v text; r integer; d text;
begin
 if tg_op='DELETE' then v:=old.variant_id; r:=old.rev;
 else v:=new.variant_id; r:=new.rev; end if;
 if tg_op='UPDATE' and (old.variant_id,old.rev) is distinct from (new.variant_id,new.rev) then raise exception 'No revision move'; end if;
 select sealed_digest into d from gravity_susp_candidate.revision where variant_id=v and rev=r for update;
 if not found or d is not null then raise exception 'Missing or sealed revision'; end if;
 if tg_op='DELETE' then return old; else return new; end if;
end; $;
create function gravity_susp_candidate.guard_revision() returns trigger language plpgsql set search_path=pg_catalog as $$
begin
 if old.sealed_digest is not null then raise exception 'Sealed revision'; end if;
 if tg_op='DELETE' then return old; end if;
 if (old.variant_id,old.rev) is distinct from (new.variant_id,new.rev) then raise exception 'No identity move'; end if;
 return new;
end; $;
create trigger revision_guard before update or delete on gravity_susp_candidate.revision for each row execute function gravity_susp_candidate.guard_revision();
do $$ declare t text; begin
 foreach t in array array['instance','command','option_value','dependency','evidence','command_evidence'] loop
 execute format('create trigger child_guard before insert or update or delete on gravity_susp_candidate.%I for each row execute function gravity_susp_candidate.guard_child()',t);
 end loop;
 foreach t in array array['registry','revision','instance','command','option_value','dependency','evidence','command_evidence'] loop
 execute format('alter table gravity_susp_candidate.%I enable row level security',t);
 execute format('create trigger no_truncate before truncate on gravity_susp_candidate.%I for each statement execute function gravity_susp_candidate.reject_mutation()',t);
 end loop;
end; $;
revoke all on all tables in schema gravity_susp_candidate from public,anon,authenticated;
revoke all on all functions in schema gravity_susp_candidate from public,anon,authenticated;
-- A3 doit compléter : aliases, bundle registry refs, fact snapshots, all evidence links,
-- guide/measurements/calibration, DAG & schema validation, approbations et seal à droits restreints,
-- publication transactionnelle, tests role et concurrence. Aucun seal direct par importateur.
rollback;
