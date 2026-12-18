-- V2.2: immutable count snapshots and tombstones; no patient identifiers.
begin;
create or replace function public.hemocount_valid_counts(value jsonb)
returns boolean language sql immutable strict set search_path = '' as $$
  select case when jsonb_typeof(value) <> 'object' then false else
    not exists (
      select 1 from jsonb_each(value) as e(k,v)
      where k not in ('neut','band','lymph','mono','eos','baso','blast','promyelo','myelo','metamyelo','atyp_lym','abn_lym','plasma','smudge','nrbc')
        or jsonb_typeof(v) <> 'number' or v::text !~ '^[0-9]{1,5}$'
    ) end;
$$;
create table if not exists public.hemocount_events (
  owner_id uuid not null references auth.users(id) on delete cascade,
  record_id uuid not null,
  kind text not null check (kind in ('save','delete')),
  target_count integer,
  counts jsonb,
  created_at timestamptz not null default now(),
  primary key (owner_id, record_id, kind),
  check ((kind='delete' and target_count is null and counts is null) or
    (kind='save' and target_count is not null and target_count in (100,200,500)
      and counts is not null and public.hemocount_valid_counts(counts)))
);
alter table public.hemocount_events enable row level security;
revoke all on public.hemocount_events from public, anon, authenticated;
grant select, insert on public.hemocount_events to authenticated;
drop policy if exists hemocount_read_own on public.hemocount_events;
create policy hemocount_read_own on public.hemocount_events for select to authenticated
  using ((select auth.uid()) = owner_id);
drop policy if exists hemocount_insert_own on public.hemocount_events;
create policy hemocount_insert_own on public.hemocount_events for insert to authenticated
  with check ((select auth.uid()) = owner_id);
commit;
