create table if not exists submissions (
  id bigint generated always as identity primary key,
  kind text not null,
  payload jsonb not null,
  ip_hash text,
  emailed boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists submissions_created_idx on submissions (created_at desc);
create index if not exists submissions_ip_idx on submissions (ip_hash, created_at desc);

create table if not exists subscribers (
  id bigint generated always as identity primary key,
  name text not null,
  email text not null,
  unsubscribe_token text not null,
  created_at timestamptz not null default now(),
  unsubscribed_at timestamptz
);

create unique index if not exists subscribers_email_idx on subscribers (email);
create unique index if not exists subscribers_token_idx on subscribers (unsubscribe_token);
