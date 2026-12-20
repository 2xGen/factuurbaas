-- Mortgage leads for /hypotheek-zzp. Partner: Haruna B.V.
-- Run in Supabase → SQL Editor. Additive. Does not change accountant_leads.
-- Live forwarding stays off until HARUNA_LEAD_FORWARDING=1 is set on the server.

create table if not exists public.mortgage_leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  lead_type text not null default 'mortgage',
  partner text not null default 'haruna',
  full_name text not null,
  email text not null,
  phone text,
  mortgage_purpose text not null,
  entrepreneur_duration text,
  source_page text,
  landing_page text,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  consent_given boolean not null default false,
  consent_at timestamptz,
  consent_text_version text,
  status text not null default 'new',
  partner_email_status text,
  partner_email_at timestamptz,
  admin_email_status text,
  admin_email_at timestamptz,
  applicant_email_status text,
  applicant_email_at timestamptz
);

alter table public.mortgage_leads add column if not exists updated_at timestamptz not null default now();
alter table public.mortgage_leads add column if not exists mortgage_purpose text;
alter table public.mortgage_leads add column if not exists entrepreneur_duration text;
alter table public.mortgage_leads add column if not exists partner_email_status text;
alter table public.mortgage_leads add column if not exists partner_email_at timestamptz;
alter table public.mortgage_leads add column if not exists admin_email_status text;
alter table public.mortgage_leads add column if not exists admin_email_at timestamptz;
alter table public.mortgage_leads add column if not exists applicant_email_status text;
alter table public.mortgage_leads add column if not exists applicant_email_at timestamptz;

create index if not exists mortgage_leads_email_created_idx
  on public.mortgage_leads (email, created_at desc);

alter table public.mortgage_leads enable row level security;
revoke all on table public.mortgage_leads from public, anon, authenticated;
grant all on table public.mortgage_leads to service_role;

notify pgrst, 'reload schema';
