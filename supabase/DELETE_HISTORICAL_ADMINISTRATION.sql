-- =============================================================================
-- Voluntary deletion of historical online administration.
-- Run once in Supabase → SQL Editor, before the migration button is used.
--
-- Deletes only the signed-in user's administrative records. The account,
-- login, Baas-status, referral history and account preferences stay.
--
-- The table below stores only the account id, time and status. It does not
-- store invoices, clients or other deleted content.
--
-- Backups: do not restore a database backup in a way that brings back
-- administration for an account with status 'completed' in
-- historical_admin_deletions. If a restore is required, re-apply this
-- deletion for every completed request before the database is used again.
-- Backup copies themselves age out on the normal backup retention schedule.
-- =============================================================================

alter table public.profiles
  add column if not exists baas_kept_invoice boolean not null default false;

alter table public.profiles
  add column if not exists baas_kept_client boolean not null default false;

alter table public.profiles
  add column if not exists baas_kept_profile boolean not null default false;

create table if not exists public.historical_admin_deletions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  requested_at timestamptz not null default now(),
  completed_at timestamptz,
  status text not null default 'pending'
    check (status in ('pending', 'completed', 'failed'))
);

create index if not exists historical_admin_deletions_user_idx
  on public.historical_admin_deletions (user_id, requested_at desc);

alter table public.historical_admin_deletions enable row level security;

drop policy if exists "historical_admin_deletions_select_own" on public.historical_admin_deletions;
create policy "historical_admin_deletions_select_own"
  on public.historical_admin_deletions for select to authenticated
  using (user_id = auth.uid());

revoke insert, update, delete on table public.historical_admin_deletions from anon, authenticated;

create or replace function public.delete_own_historical_administration()
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  uid uuid := auth.uid();
  deletion_id uuid;
  had_invoice boolean := false;
  had_client boolean := false;
  had_profile boolean := false;
begin
  if uid is null then
    raise exception 'not authenticated';
  end if;

  select exists(select 1 from public.invoices where user_id = uid) into had_invoice;
  select exists(select 1 from public.clients where user_id = uid) into had_client;
  select exists(
    select 1 from public.profiles
    where id = uid
      and company_name is not null
      and coalesce(company_address, company_street, '') <> ''
      and company_kvk is not null
  ) into had_profile;

  update public.profiles
  set
    baas_kept_invoice = baas_kept_invoice or had_invoice,
    baas_kept_client = baas_kept_client or had_client,
    baas_kept_profile = baas_kept_profile or had_profile,
    company_name = null,
    company_address = null,
    company_street = null,
    company_postal_code = null,
    company_city = null,
    company_country = null,
    company_kvk = null,
    company_btw = null,
    company_iban = null,
    logo_url = null,
    hourly_rate = null,
    hours_per_week = null,
    weeks_per_year = null,
    desired_net_monthly = null,
    default_payment_term_days = null,
    yearly_goal = null,
    yearly_goal_year = null,
    updated_at = now()
  where id = uid;

  -- Logo files are removed afterwards through the Storage API.
  -- Direct DELETE on storage.objects is rejected by Supabase.

  delete from public.time_entries where user_id = uid;
  delete from public.quotes where user_id = uid;
  delete from public.incomes where user_id = uid;
  delete from public.expenses where user_id = uid;
  delete from public.invoices where user_id = uid;
  delete from public.clients where user_id = uid;

  insert into public.historical_admin_deletions (user_id, status)
  values (uid, 'pending')
  returning id into deletion_id;

  return deletion_id;
end;
$$;

create or replace function public.complete_historical_admin_deletion(p_id uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  uid uuid := auth.uid();
  remaining int;
begin
  if uid is null then
    raise exception 'not authenticated';
  end if;

  if not exists (
    select 1 from public.historical_admin_deletions
    where id = p_id and user_id = uid and status = 'pending'
  ) then
    raise exception 'deletion not found';
  end if;

  select
    (select count(*) from public.invoices where user_id = uid) +
    (select count(*) from public.quotes where user_id = uid) +
    (select count(*) from public.clients where user_id = uid) +
    (select count(*) from public.time_entries where user_id = uid) +
    (select count(*) from public.incomes where user_id = uid) +
    (select count(*) from public.expenses where user_id = uid)
  into remaining;

  if remaining > 0 then
    update public.historical_admin_deletions
    set status = 'failed'
    where id = p_id;
    raise exception 'administration rows remain';
  end if;

  if exists (
    select 1 from public.profiles
    where id = uid and logo_url is not null
  ) then
    update public.historical_admin_deletions
    set status = 'failed'
    where id = p_id;
    raise exception 'logo reference remains';
  end if;

  update public.historical_admin_deletions
  set status = 'completed', completed_at = now()
  where id = p_id and user_id = uid;
end;
$$;

revoke all on function public.delete_own_historical_administration() from public;
revoke all on function public.complete_historical_admin_deletion(uuid) from public;
grant execute on function public.delete_own_historical_administration() to authenticated;
grant execute on function public.complete_historical_admin_deletion(uuid) to authenticated;

-- Live totals for the admin dashboard. One row, no customer content.
-- Not exposed to the public API: only the service role can read it.
create or replace view public.admin_migration_stats
with (security_invoker = false) as
with online_accounts as (
  select user_id as id from public.invoices
  union
  select user_id from public.quotes
  union
  select user_id from public.clients
  union
  select user_id from public.time_entries
  union
  select user_id from public.incomes
  union
  select user_id from public.expenses
  union
  select id from public.profiles
  where company_name is not null
     or company_kvk is not null
     or company_btw is not null
     or company_iban is not null
     or company_address is not null
     or company_street is not null
     or logo_url is not null
),
deleted_accounts as (
  select distinct user_id as id
  from public.historical_admin_deletions
  where status = 'completed'
)
select
  (select count(*) from online_accounts)::int as accounts_with_online_admin,
  (select count(*) from deleted_accounts)::int as accounts_deleted,
  (select count(*) from public.invoices)::int as remaining_invoices,
  case
    when (select count(*) from online_accounts) + (select count(*) from deleted_accounts) = 0 then 0
    else round(
      100.0 * (select count(*) from deleted_accounts)
      / ((select count(*) from online_accounts) + (select count(*) from deleted_accounts))
    )::int
  end as progress_pct;

revoke all on table public.admin_migration_stats from public, anon, authenticated;
grant select on table public.admin_migration_stats to service_role;
