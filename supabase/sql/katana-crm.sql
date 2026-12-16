-- KATANA Studio CRM schema (applied to project bvxtycmqjqqrflwnvbcz on 2026-12-16)
-- CRM access is administrator-only. Public/anonymous access is intentionally not granted.
create table if not exists public.crm_contacts (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (length(btrim(full_name)) between 1 and 160),
  email text, phone text, company text,
  source text not null default 'website',
  stage text not null default 'new' check (stage in ('new','contacted','qualified','proposal','customer','archived')),
  notes text, tags text[] not null default '{}',
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table if not exists public.crm_tasks (
  id uuid primary key default gen_random_uuid(),
  contact_id uuid references public.crm_contacts(id) on delete set null,
  title text not null check (length(btrim(title)) between 1 and 200),
  details text, due_at timestamptz,
  status text not null default 'open' check (status in ('open','in_progress','done','cancelled')),
  priority text not null default 'normal' check (priority in ('low','normal','high')),
  assigned_to uuid references auth.users(id) on delete set null,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table if not exists public.crm_activities (
  id uuid primary key default gen_random_uuid(),
  contact_id uuid not null references public.crm_contacts(id) on delete cascade,
  kind text not null default 'note' check (kind in ('note','call','email','meeting','message')),
  subject text not null check (length(btrim(subject)) between 1 and 200),
  body text, created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);
create index if not exists crm_contacts_stage_created_idx on public.crm_contacts(stage,created_at desc);
create index if not exists crm_contacts_email_idx on public.crm_contacts(lower(email)) where email is not null;
create index if not exists crm_tasks_status_due_idx on public.crm_tasks(status,due_at);
create index if not exists crm_tasks_contact_idx on public.crm_tasks(contact_id);
create index if not exists crm_activities_contact_created_idx on public.crm_activities(contact_id,created_at desc);
alter table public.crm_contacts enable row level security;
alter table public.crm_tasks enable row level security;
alter table public.crm_activities enable row level security;
drop policy if exists crm_contacts_admin_all on public.crm_contacts;
create policy crm_contacts_admin_all on public.crm_contacts for all to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));
drop policy if exists crm_tasks_admin_all on public.crm_tasks;
create policy crm_tasks_admin_all on public.crm_tasks for all to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));
drop policy if exists crm_activities_admin_all on public.crm_activities;
create policy crm_activities_admin_all on public.crm_activities for all to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));
revoke all on table public.crm_contacts,public.crm_tasks,public.crm_activities from anon,authenticated;
grant select,insert,update,delete on table public.crm_contacts,public.crm_tasks,public.crm_activities to authenticated;
