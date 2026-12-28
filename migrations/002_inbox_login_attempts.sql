create table if not exists inbox_login_attempts (
  id bigint generated always as identity primary key,
  ip_hash text not null,
  attempted_at timestamptz not null default now()
);

create index if not exists inbox_login_attempts_ip_idx
  on inbox_login_attempts (ip_hash, attempted_at desc);
