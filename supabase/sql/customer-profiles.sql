-- Mirrors the customer passwordless profile schema applied to KATANA Supabase.
create table if not exists public.customer_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  email text,
  phone text,
  avatar_url text,
  email_marketing_opt_in boolean not null default false,
  sms_marketing_opt_in boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint customer_profiles_name_length check (char_length(full_name) <= 120),
  constraint customer_profiles_phone_length check (phone is null or char_length(phone) <= 32)
);
create index if not exists customer_profiles_created_at_idx on public.customer_profiles(created_at desc);
alter table public.customer_profiles enable row level security;
revoke all on public.customer_profiles from anon;
grant select, insert, update on public.customer_profiles to authenticated;
drop policy if exists "Customers read own profile" on public.customer_profiles;
create policy "Customers read own profile" on public.customer_profiles for select to authenticated using (auth.uid() = id or (select private.is_admin()));
drop policy if exists "Customers create own profile" on public.customer_profiles;
create policy "Customers create own profile" on public.customer_profiles for insert to authenticated with check (auth.uid() = id and not (select private.is_admin()));
drop policy if exists "Customers update own profile" on public.customer_profiles;
create policy "Customers update own profile" on public.customer_profiles for update to authenticated using (auth.uid() = id and not (select private.is_admin())) with check (auth.uid() = id and not (select private.is_admin()));
drop policy if exists "Admins manage customer profiles" on public.customer_profiles;
create policy "Admins manage customer profiles" on public.customer_profiles for all to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));
