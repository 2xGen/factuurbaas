-- Harden CMS + tool usage logs (run in Supabase SQL Editor on production).
-- After this script, CMS mutations and tool-log reads must go through
-- admin-cookie-gated API routes that use the service role.

-- 1) Blog listings: public can only read published rows
drop policy if exists "blog_listings_public_read" on public.blog_post_listings;
create policy "blog_listings_public_read"
  on public.blog_post_listings for select
  to anon, authenticated
  using (is_published = true);

drop policy if exists "blog_listings_auth_all" on public.blog_post_listings;

revoke all on table public.blog_post_listings from authenticated;
grant select on table public.blog_post_listings to anon, authenticated;
grant all on table public.blog_post_listings to service_role;

-- 2) Managed footer links: public read OK; writes service_role only
drop policy if exists "managed_links_auth_all" on public.managed_blog_links;

revoke all on table public.managed_blog_links from authenticated;
grant select on table public.managed_blog_links to anon, authenticated;
grant all on table public.managed_blog_links to service_role;

-- 3) Tool / invoice creation logs: keep anon insert for counters; remove broad authenticated select
drop policy if exists "invoice_log_auth_read" on public.invoice_creations_log;
revoke select on table public.invoice_creations_log from authenticated;
grant insert on table public.invoice_creations_log to anon, authenticated;
grant all on table public.invoice_creations_log to service_role;

do $$
declare
  t text;
begin
  foreach t in array array[
    'factuurbaas_offertes_created',
    'factuurbaas_btw_berekeningen',
    'factuurbaas_uurtarief_calculator',
    'factuurbaas_uurtarief_naar_inkomen',
    'factuurbaas_factuurnummer_generator',
    'factuurbaas_marge_calculator',
    'factuurbaas_betaaltermijn_calculator',
    'factuurbaas_kor_calculator'
  ]
  loop
    if to_regclass('public.' || t) is not null then
      execute format('drop policy if exists "Allow authenticated read" on public.%I', t);
      execute format('revoke select on table public.%I from authenticated', t);
      execute format('grant insert on table public.%I to anon, authenticated', t);
      execute format('grant all on table public.%I to service_role', t);
    end if;
  end loop;
end $$;

-- 4) Ensure get_tool_log_stats has allowlist (idempotent replace)
create or replace function public.get_tool_log_stats(table_name text)
returns table (period text, count bigint)
language plpgsql
security definer
set search_path = public
as $$
declare
  sql text;
begin
  if table_name not in (
    'factuurbaas_invoices_created',
    'invoice_creations_log',
    'factuurbaas_offertes_created',
    'factuurbaas_btw_berekeningen',
    'factuurbaas_uurtarief_calculator',
    'factuurbaas_uurtarief_naar_inkomen',
    'factuurbaas_factuurnummer_generator',
    'factuurbaas_marge_calculator',
    'factuurbaas_betaaltermijn_calculator',
    'factuurbaas_kor_calculator'
  ) then
    raise exception 'Invalid table_name';
  end if;

  sql := format($f$
    select 'last_24_hours'::text as period, count(*)::bigint as count
    from %I where created_at >= now() - interval '24 hours'
    union all
    select 'last_30_days', count(*)::bigint
    from %I where created_at >= now() - interval '30 days'
    union all
    select 'all_time', count(*)::bigint
    from %I
  $f$, table_name, table_name, table_name);

  return query execute sql;
end;
$$;

revoke all on function public.get_tool_log_stats(text) from public, anon, authenticated;
grant execute on function public.get_tool_log_stats(text) to service_role;

-- Specific stats wrappers: service_role only
do $$
declare
  fn text;
begin
  foreach fn in array array[
    'get_invoice_creation_stats',
    'get_offerte_creation_stats',
    'get_btw_berekening_stats',
    'get_uurtarief_calculator_stats',
    'get_uurtarief_naar_inkomen_stats',
    'get_factuurnummer_generator_stats',
    'get_marge_calculator_stats',
    'get_betaaltermijn_calculator_stats',
    'get_kor_calculator_stats'
  ]
  loop
    if exists (
      select 1 from pg_proc p
      join pg_namespace n on n.oid = p.pronamespace
      where n.nspname = 'public' and p.proname = fn
    ) then
      execute format('revoke all on function public.%I() from public, anon, authenticated', fn);
      execute format('grant execute on function public.%I() to service_role', fn);
    end if;
  end loop;
end $$;

-- 5) Disallow new SVG uploads in user-logos (existing objects untouched)
update storage.buckets
set allowed_mime_types = array['image/png', 'image/jpeg', 'image/webp']
where id = 'user-logos';

notify pgrst, 'reload schema';
