#!/bin/bash
# Test autonome sur données inventées uniquement. Aucun port, aucun serveur distant.
set -euo pipefail
[[ $# = 1 && $EUID != 0 ]]
bin=$(realpath "$1")
for k in ${!PG@}; do unset "$k"; done
export LC_ALL=C PATH="$bin:/usr/bin:/bin"
postgres -V | grep ' 17\.'
umask 077
root=$(mktemp -d /tmp/work-cold.XXXXXXXX)
trap 'rm -rf -- "$root"' EXIT
cd "$root"
initdb -D source -U work_admin --no-locale -E UTF8 --auth-local=reject --auth-host=reject >/dev/null
single(){
  postgres --single -D "$1" -c jit=off -c exit_on_error=on postgres >run.log 2>&1 || { cat run.log; exit 1; }
  if grep -Eq '(ERROR|FATAL|PANIC):' run.log; then cat run.log; exit 1; fi
}
single source <<'SQL'
create role alpha;
create role bravo;
create table fixture(id int primary key, actor name not null, n int not null check(n>0));
insert into fixture values (1,'alpha',1),(2,'bravo',2);
alter table fixture enable row level security;
create policy own on fixture using (actor=current_user) with check (actor=current_user);
grant select,update on fixture to alpha,bravo;
SQL
pg_controldata source | grep -Eq 'cluster state: +shut down$'
(cd source && find . -type f -print0 | sort -z | xargs -0 sha256sum) >manifest
tar cf fixture.tar -C source .
for clone in a b; do
  mkdir "$clone"
  tar xf fixture.tar -C "$clone"
  (cd "$clone" && sha256sum --quiet -c ../manifest)
  echo "PASS clone $clone cold restore sha256"
  single "$clone" <<'SQL'
begin;
do $$ begin if not (select relrowsecurity from pg_class where oid='fixture'::regclass) or not exists(select from pg_policy where polrelid='fixture'::regclass and polname='own') or exists(select from pg_roles where rolname in ('alpha','bravo') and (rolsuper or rolbypassrls or not has_table_privilege(oid,'fixture','UPDATE') or has_table_privilege(oid,'fixture','DELETE'))) then raise exception 'acl'; end if; end; $$;
alter table fixture add column probe int;
update fixture set probe=1;
rollback;
do $$ begin if exists(select from pg_attribute where attrelid='fixture'::regclass and attname='probe') or (select array_agg(n order by id) from fixture) is distinct from array[1,2] then raise exception 'rollback'; end if; end; $$;
SQL
  echo "PASS clone $clone ACL and policy metadata, DDL/DML rollback"
done
(cd source && sha256sum --quiet -c ../manifest)
echo 'PASS source unchanged'
