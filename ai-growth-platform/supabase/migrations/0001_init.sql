-- Numu AI Growth Platform: initial schema
-- Every tenant table carries organization_id and is protected by RLS.

create extension if not exists "pgcrypto";

-- ---------- Enums ----------
create type platform_role as enum ('client', 'staff', 'admin');
create type member_role as enum ('client_owner', 'client_member');
create type project_status as enum ('onboarding', 'active', 'paused', 'completed', 'cancelled');
create type task_status as enum ('todo', 'in_progress', 'blocked', 'done');
create type run_status as enum ('queued', 'running', 'succeeded', 'failed', 'cancelled');
create type approval_status as enum ('pending', 'approved', 'rejected', 'changes_requested');
create type approval_kind as enum ('ad', 'message', 'campaign_launch', 'content', 'budget_change');
create type campaign_status as enum ('draft', 'awaiting_approval', 'scheduled', 'live', 'paused', 'ended');
create type channel as enum ('instagram', 'tiktok', 'whatsapp', 'meta_ads', 'tiktok_ads', 'google_ads', 'snapchat', 'store', 'other');
create type integration_status as enum ('not_configured', 'configured_untested', 'verified', 'error');
create type subscription_status as enum ('trialing', 'active', 'past_due', 'cancelled');
create type report_kind as enum ('weekly', 'final', 'audit', 'strategy');

-- ---------- Users ----------
create table profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  phone text,
  locale text not null default 'ar' check (locale in ('ar', 'en')),
  platform_role platform_role not null default 'client',
  created_at timestamptz not null default now()
);

-- ---------- Plans & organizations ----------
create table plans (
  id text primary key,                      -- 'starter' | 'growth' | 'advanced'
  name_ar text not null,
  name_en text not null,
  monthly_price_sar numeric(10,2),          -- null = custom pricing
  features jsonb not null default '[]',
  is_active boolean not null default true,
  sort_order int not null default 0
);

create table organizations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  industry text,
  country text default 'SA',
  website_url text,
  instagram_url text,
  tiktok_url text,
  whatsapp_number text,
  monthly_ad_budget_sar numeric(12,2),
  assigned_staff_id uuid references profiles(id),
  is_demo boolean not null default false,
  created_at timestamptz not null default now()
);

create table organization_members (
  organization_id uuid not null references organizations(id) on delete cascade,
  user_id uuid not null references profiles(id) on delete cascade,
  role member_role not null default 'client_member',
  created_at timestamptz not null default now(),
  primary key (organization_id, user_id)
);

create table subscriptions (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references organizations(id) on delete cascade,
  plan_id text not null references plans(id),
  status subscription_status not null default 'trialing',
  current_period_start date not null default current_date,
  current_period_end date,
  amount_sar numeric(10,2),
  created_at timestamptz not null default now()
);

-- ---------- Catalog ----------
create table products (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references organizations(id) on delete cascade,
  name text not null,
  description text,
  price_sar numeric(12,2) check (price_sar >= 0),
  compare_at_price_sar numeric(12,2),
  product_url text,
  category text,
  is_demo boolean not null default false,
  created_at timestamptz not null default now()
);

create table product_assets (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references organizations(id) on delete cascade,
  product_id uuid references products(id) on delete set null,
  storage_path text not null,               -- path in the 'org-assets' bucket: <organization_id>/...
  mime_type text,
  size_bytes bigint,
  uploaded_by uuid references profiles(id),
  created_at timestamptz not null default now()
);

-- ---------- Projects, tasks, skills ----------
create table projects (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references organizations(id) on delete cascade,
  name text not null,
  status project_status not null default 'onboarding',
  start_date date,
  current_phase int not null default 1 check (current_phase between 1 and 5),
  is_demo boolean not null default false,
  created_at timestamptz not null default now()
);

create table tasks (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references organizations(id) on delete cascade,
  project_id uuid references projects(id) on delete cascade,
  title text not null,
  description text,
  day_number int check (day_number between 1 and 30),
  phase int check (phase between 1 and 5),
  owner text not null default 'agency' check (owner in ('agency', 'client')),
  status task_status not null default 'todo',
  due_date date,
  created_at timestamptz not null default now()
);

create table skills (
  id text primary key,                      -- slug, e.g. 'market-research'
  name text not null,
  category text not null,
  version text not null default '1.0.0',
  is_enabled boolean not null default true,
  requires_approval boolean not null default false,
  updated_at timestamptz not null default now()
);

create table skill_runs (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references organizations(id) on delete cascade,
  project_id uuid references projects(id) on delete set null,
  skill_id text not null references skills(id),
  status run_status not null default 'queued',
  triggered_by text not null default 'user' check (triggered_by in ('user', 'n8n', 'schedule')),
  triggered_by_user uuid references profiles(id),
  input jsonb not null default '{}',
  output jsonb,
  error_code text,
  error_message text,
  model text,
  tokens_in int,
  tokens_out int,
  started_at timestamptz,
  finished_at timestamptz,
  reviewed_by uuid references profiles(id),
  review_status text check (review_status in ('pending', 'accepted', 'rejected')),
  created_at timestamptz not null default now()
);

create table workflows (
  id text primary key,                      -- matches n8n workflow name
  name text not null,
  description text,
  n8n_workflow_id text,
  is_active boolean not null default false,
  updated_at timestamptz not null default now()
);

create table workflow_runs (
  id uuid primary key default gen_random_uuid(),
  workflow_id text not null references workflows(id),
  organization_id uuid references organizations(id) on delete cascade,
  status run_status not null default 'queued',
  n8n_execution_id text,
  detail jsonb,
  started_at timestamptz not null default now(),
  finished_at timestamptz
);

-- ---------- Marketing execution ----------
create table campaigns (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references organizations(id) on delete cascade,
  project_id uuid references projects(id) on delete set null,
  name text not null,
  channel channel not null,
  objective text,
  status campaign_status not null default 'draft',
  budget_sar numeric(12,2),
  external_id text,                         -- id on the ad platform, only after a verified launch
  starts_at date,
  ends_at date,
  is_demo boolean not null default false,
  created_at timestamptz not null default now()
);

create table ads (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references organizations(id) on delete cascade,
  campaign_id uuid references campaigns(id) on delete set null,
  product_id uuid references products(id) on delete set null,
  skill_run_id uuid references skill_runs(id) on delete set null,
  format text not null check (format in ('image', 'video', 'carousel', 'story', 'text', 'message')),
  headline text,
  body text,
  hook text,
  call_to_action text,
  asset_path text,
  ai_generated boolean not null default true,
  approval_status approval_status not null default 'pending',
  is_demo boolean not null default false,
  created_at timestamptz not null default now()
);

create table approvals (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references organizations(id) on delete cascade,
  kind approval_kind not null,
  ref_table text not null,                  -- 'ads' | 'campaigns' | ...
  ref_id uuid not null,
  title text not null,
  summary text,
  status approval_status not null default 'pending',
  requested_by uuid references profiles(id),
  decided_by uuid references profiles(id),
  decided_at timestamptz,
  comment text,
  created_at timestamptz not null default now()
);

create table leads (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references organizations(id) on delete cascade,
  name text,
  phone text,
  source channel,
  stage text not null default 'new' check (stage in ('new', 'contacted', 'qualified', 'won', 'lost')),
  consent_whatsapp boolean not null default false,   -- required before any WhatsApp follow-up
  is_demo boolean not null default false,
  created_at timestamptz not null default now()
);

create table orders (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references organizations(id) on delete cascade,
  lead_id uuid references leads(id) on delete set null,
  external_order_id text,
  total_sar numeric(12,2) not null check (total_sar >= 0),
  source channel,
  campaign_id uuid references campaigns(id) on delete set null,
  ordered_at timestamptz not null default now(),
  is_demo boolean not null default false
);

create table analytics_events (
  id bigint generated always as identity primary key,
  organization_id uuid not null references organizations(id) on delete cascade,
  event_name text not null,                 -- 'visit' | 'add_to_cart' | 'checkout' | 'purchase' | ...
  source channel,
  campaign_id uuid references campaigns(id) on delete set null,
  value_sar numeric(12,2),
  occurred_at timestamptz not null default now(),
  data_source text not null default 'manual' check (data_source in ('ga4', 'store', 'ads_api', 'manual', 'demo'))
);

create table reports (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references organizations(id) on delete cascade,
  project_id uuid references projects(id) on delete set null,
  kind report_kind not null,
  title text not null,
  period_start date,
  period_end date,
  content jsonb not null default '{}',
  published_at timestamptz,
  is_demo boolean not null default false,
  created_at timestamptz not null default now()
);

create table integrations (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references organizations(id) on delete cascade,
  provider text not null,                   -- 'meta' | 'tiktok' | 'google_ads' | 'ga4' | 'whatsapp' | 'salla' | 'zid' | 'shopify'
  status integration_status not null default 'not_configured',
  last_verified_at timestamptz,
  last_error text,
  -- tokens are never stored here; they live in Supabase Vault and are read by the server only
  vault_secret_id uuid,
  unique (organization_id, provider)
);

create table activity_log (
  id bigint generated always as identity primary key,
  organization_id uuid references organizations(id) on delete cascade,
  actor_id uuid references profiles(id),
  action text not null,
  entity text,
  entity_id text,
  detail jsonb,
  created_at timestamptz not null default now()
);

-- ---------- Public intake ----------
create table audit_requests (
  id uuid primary key default gen_random_uuid(),
  business_name text not null,
  contact_name text not null,
  phone text not null,
  email text,
  industry text,
  channels channel[] not null default '{}',
  store_url text,
  products_summary text,
  audience text,
  monthly_budget_range text,
  goals text,
  status text not null default 'new' check (status in ('new', 'reviewing', 'accepted', 'declined')),
  created_at timestamptz not null default now()
);

create table contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text,
  email text,
  message text not null,
  created_at timestamptz not null default now()
);

create table case_studies (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references organizations(id) on delete set null,
  title text not null,
  summary text,
  metrics jsonb not null default '[]',
  evidence_url text,                        -- link to the source data
  verified boolean not null default false,  -- only verified rows are public
  client_consent boolean not null default false,
  published_at timestamptz
);

-- ---------- Indexes ----------
create index on organization_members (user_id);
create index on products (organization_id);
create index on tasks (organization_id, status);
create index on skill_runs (organization_id, created_at desc);
create index on skill_runs (status);
create index on approvals (organization_id, status);
create index on analytics_events (organization_id, occurred_at desc);
create index on orders (organization_id, ordered_at desc);
create index on activity_log (organization_id, created_at desc);

-- ---------- Helper functions ----------
create or replace function is_staff() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from profiles where id = auth.uid() and platform_role in ('staff', 'admin'));
$$;

create or replace function is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from profiles where id = auth.uid() and platform_role = 'admin');
$$;

create or replace function is_org_member(org uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from organization_members where organization_id = org and user_id = auth.uid());
$$;

create or replace function is_org_owner(org uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from organization_members where organization_id = org and user_id = auth.uid() and role = 'client_owner');
$$;

-- New auth user -> profile row
create or replace function handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into profiles (id, full_name) values (new.id, coalesce(new.raw_user_meta_data->>'full_name', ''));
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function handle_new_user();

-- Approvals: only an org owner (or admin) may decide; clients may change nothing but status/comment;
-- the decision is logged and mirrored onto the ad it refers to.
create or replace function guard_approval_decision() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is not null and not is_staff() and (new.organization_id, new.kind, new.ref_table, new.ref_id, new.title, new.summary)
       is distinct from (old.organization_id, old.kind, old.ref_table, old.ref_id, old.title, old.summary) then
    raise exception 'only status and comment can be changed';
  end if;
  if new.status is distinct from old.status then
    if not (is_org_owner(new.organization_id) or is_admin()) then
      raise exception 'not allowed to decide this approval';
    end if;
    if old.status not in ('pending', 'changes_requested') then
      raise exception 'approval already decided';
    end if;
    new.decided_by := auth.uid();
    new.decided_at := now();
    insert into activity_log (organization_id, actor_id, action, entity, entity_id, detail)
      values (new.organization_id, auth.uid(), 'approval.' || new.status, new.ref_table, new.ref_id::text,
              jsonb_build_object('comment', new.comment));
    if new.ref_table = 'ads' then
      update ads set approval_status = new.status where id = new.ref_id and organization_id = new.organization_id;
    end if;
  end if;
  return new;
end $$;
create trigger approvals_decision before update on approvals
  for each row execute function guard_approval_decision();

-- Tasks: clients may only tick their own tasks (status), nothing else
create or replace function guard_task_client_update() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is not null and not is_staff() and (to_jsonb(new) - 'status' - 'updated_at') is distinct from (to_jsonb(old) - 'status' - 'updated_at') then
    raise exception 'clients can only change task status';
  end if;
  return new;
end $$;
create trigger tasks_client_update before update on tasks
  for each row execute function guard_task_client_update();

-- Campaigns cannot go live without an approved campaign_launch approval
create or replace function guard_campaign_launch() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if new.status in ('scheduled', 'live') and (tg_op = 'INSERT' or old.status not in ('scheduled', 'live')) then
    if not exists (select 1 from approvals where ref_table = 'campaigns' and ref_id = new.id
                   and kind = 'campaign_launch' and status = 'approved') then
      raise exception 'campaign launch requires an approved approval';
    end if;
  end if;
  return new;
end $$;
create trigger campaigns_launch before insert or update on campaigns
  for each row execute function guard_campaign_launch();

-- ---------- RLS ----------
alter table profiles enable row level security;
alter table plans enable row level security;
alter table organizations enable row level security;
alter table organization_members enable row level security;
alter table subscriptions enable row level security;
alter table products enable row level security;
alter table product_assets enable row level security;
alter table projects enable row level security;
alter table tasks enable row level security;
alter table skills enable row level security;
alter table skill_runs enable row level security;
alter table workflows enable row level security;
alter table workflow_runs enable row level security;
alter table campaigns enable row level security;
alter table ads enable row level security;
alter table approvals enable row level security;
alter table leads enable row level security;
alter table orders enable row level security;
alter table analytics_events enable row level security;
alter table reports enable row level security;
alter table integrations enable row level security;
alter table activity_log enable row level security;
alter table audit_requests enable row level security;
alter table contact_messages enable row level security;
alter table case_studies enable row level security;

-- profiles
create policy "own profile read" on profiles for select using (id = auth.uid() or is_staff());
create policy "own profile update" on profiles for update using (id = auth.uid())
  with check (id = auth.uid() and platform_role = (select platform_role from profiles where id = auth.uid()));
create policy "admin manage profiles" on profiles for all using (is_admin()) with check (is_admin());

-- plans: public read, admin write
create policy "plans read" on plans for select using (true);
create policy "plans admin" on plans for all using (is_admin()) with check (is_admin());

-- skills / workflows: staff read, admin write
create policy "skills read" on skills for select using (is_staff());
create policy "skills admin" on skills for all using (is_admin()) with check (is_admin());
create policy "workflows read" on workflows for select using (is_staff());
create policy "workflows admin" on workflows for all using (is_admin()) with check (is_admin());

-- organizations
create policy "org read" on organizations for select using (is_org_member(id) or is_staff());
create policy "org owner update" on organizations for update using (is_org_owner(id) or is_staff());
create policy "org staff insert" on organizations for insert with check (is_staff());

create policy "members read" on organization_members for select using (is_org_member(organization_id) or is_staff());
create policy "members staff manage" on organization_members for all using (is_staff()) with check (is_staff());

-- Generic tenant policies: members read; members write the tables clients edit; staff full access.
do $$
declare t text;
begin
  foreach t in array array['subscriptions','projects','tasks','skill_runs','campaigns','ads','approvals',
                           'leads','orders','analytics_events','reports','integrations','activity_log',
                           'products','product_assets','workflow_runs']
  loop
    execute format('create policy "%1$s member read" on %1$s for select using (is_org_member(organization_id) or is_staff())', t);
    execute format('create policy "%1$s staff all" on %1$s for all using (is_staff()) with check (is_staff())', t);
  end loop;
end $$;

create policy "products member write" on products for insert with check (is_org_member(organization_id));
create policy "products member update" on products for update using (is_org_member(organization_id));
create policy "products member delete" on products for delete using (is_org_owner(organization_id));
create policy "assets member write" on product_assets for insert with check (is_org_member(organization_id));
create policy "tasks client update" on tasks for update using (is_org_member(organization_id) and owner = 'client') with check (is_org_member(organization_id) and owner = 'client');
create policy "approvals owner decide" on approvals for update using (is_org_owner(organization_id)) with check (is_org_owner(organization_id));
create policy "activity member insert" on activity_log for insert with check (is_org_member(organization_id) and actor_id = auth.uid());

-- Public intake: anyone may insert, only staff may read
create policy "audit insert" on audit_requests for insert with check (true);
create policy "audit staff" on audit_requests for select using (is_staff());
create policy "contact insert" on contact_messages for insert with check (true);
create policy "contact staff" on contact_messages for select using (is_staff());

-- Case studies: public only when verified with client consent
create policy "case studies public" on case_studies for select using ((verified and client_consent and published_at is not null) or is_staff());
create policy "case studies admin" on case_studies for all using (is_admin()) with check (is_admin());

-- ---------- Storage ----------
insert into storage.buckets (id, name, public) values ('org-assets', 'org-assets', false)
  on conflict (id) do nothing;

create policy "org assets read" on storage.objects for select
  using (bucket_id = 'org-assets' and (is_org_member(((storage.foldername(name))[1])::uuid) or is_staff()));
create policy "org assets write" on storage.objects for insert
  with check (bucket_id = 'org-assets' and is_org_member(((storage.foldername(name))[1])::uuid));

-- ---------- Seed ----------
insert into plans (id, name_ar, name_en, monthly_price_sar, sort_order, features) values
  ('starter',  'البداية', 'Starter',  2900, 1, '["تحليل المتجر","خطة 30 يوماً","8 إعلانات شهرياً","منصتان","تقرير أسبوعي"]'),
  ('growth',   'النمو',   'Growth',   6900, 2, '["كل ما في البداية","20 إعلاناً وفيديو قصير","4 منصات","متابعة واتساب","استرجاع السلات","اختبارات A/B"]'),
  ('advanced', 'المتقدمة','Advanced', null, 3, '["كل ما في النمو","تكاملات مخصصة","مدير حساب","لوحة تحليلات متقدمة","إعادة استهداف آلية"]')
on conflict (id) do nothing;
