#!/bin/bash
# Aucun paramètre de connexion ni fichier SQL accepté.
set -euo pipefail
[[ $# = 1 && $EUID != 0 ]]
bin=$(realpath "$1")
[[ $("$bin/postgres" -V) == *" 17."* ]]
umask 077
root=$(mktemp -d /tmp/work-pg.XXXXXXXX)
trap 'for d in a b; do if [[ -f $root/$d/postmaster.pid ]]; then pg_ctl -D "$root/$d" -m immediate -w stop >/dev/null || exit 1; fi; done; rm -rf -- "$root"' EXIT
export PATH="$bin:/usr/bin:/bin" LC_ALL=C
for k in ${!PG@}; do unset "$k"; done
export PGDATABASE=postgres PGUSER=work_admin PGPORT=55432
sql(){ psql -X -w -v ON_ERROR_STOP=1 -Atq "$@"; }
for d in a b; do
  export PGHOST="$root/s$d"
  mkdir "$PGHOST"
  initdb -D "$root/$d" -U work_admin --no-locale -E UTF8 --auth-local=trust --auth-host=reject >/dev/null
  pg_ctl -D "$root/$d" -l "$root/$d.log" -o "-h '' -k $PGHOST -p $PGPORT -c unix_socket_permissions=0700 -c jit=off" -w start >/dev/null || { cat "$root/$d.log"; exit 1; }
  [[ $(sql -c "select current_setting('listen_addresses')='' and inet_server_addr() is null and current_setting('data_directory')='$root/$d'") = t ]]
  sql -c 'create role alpha; create role bravo;'
done
echo 'PASS two temporary clusters, private sockets only'
export PGHOST="$root/sa"
sql <<'SQL'
create table fixture(id int primary key, actor name not null, n int not null check(n>0));
insert into fixture values (1,'alpha',1),(2,'bravo',2);
alter table fixture enable row level security;
create policy own on fixture using (actor=current_user) with check (actor=current_user);
grant select,update on fixture to alpha,bravo;
SQL
pg_dump -Fc -f "$root/base"
fingerprint(){
  { pg_dump --schema-only | sed -E '/^\\(un)?restrict /d'; sql -c 'select * from fixture order by id'; } | sha256sum | cut -d' ' -f1
}
ref=$(fingerprint)
export PGHOST="$root/sb"
pg_restore -d postgres --single-transaction --exit-on-error "$root/base"
[[ $(fingerprint) = "$ref" ]]
echo 'PASS dump/restore schema, ACL, policies and ordered rows'
for pair in alpha:1 bravo:2; do
  role=${pair%:*}; own=${pair#*:}; other=$((3-own))
  [[ $(sql -c "set role $role; select id from fixture;") = "$own" ]]
  [[ -z $(sql -c "set role $role; update fixture set n=9 where id=$other returning id") ]]
  [[ $(sql -c "begin; set local role $role; update fixture set n=9 returning id; rollback") = "$own" ]]
  if sql -v VERBOSITY=verbose -c "set role $role; update fixture set actor='stranger'" 2>"$root/error"; then exit 1; fi
  grep -q 42501 "$root/error"
done
echo 'PASS synthetic RLS both directions, denied ownership transfer'
sql -c 'begin; alter table fixture add column probe int; update fixture set probe=1; rollback'
[[ $(fingerprint) = "$ref" ]]
echo 'PASS synthetic DDL/DML rollback'
