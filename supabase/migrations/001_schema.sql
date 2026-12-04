-- ProductDNA schema. All objects are prefixed pdna_ so they never collide with other apps sharing this Supabase project.
-- It only ADDS objects; it does not drop or alter anything that already exists. Run in Supabase Dashboard > SQL Editor.
create table if not exists public.pdna_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text, full_name text, company text,
  plan text not null default 'free' check (plan in ('free','starter','growth','scale')),
  plan_status text not null default 'none' check (plan_status in ('none','pending','active','cancelled')),
  credits_used int not null default 0,
  created_at timestamptz not null default now()
);
create table if not exists public.pdna_products (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  sku text not null, title text not null, brand text, category text, description text,
  attributes jsonb not null default '{}'::jsonb,
  enriched jsonb, score_before int, score_after int,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now(),
  unique (user_id, sku)
);
create table if not exists public.pdna_experiments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null, surface text not null, metric text not null default 'revenue',
  control_value numeric not null, variant_value numeric not null,
  control_n int not null default 0, variant_n int not null default 0, notes text,
  created_at timestamptz not null default now()
);
create table if not exists public.pdna_usage_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  kind text not null, credits int not null default 1, meta jsonb,
  created_at timestamptz not null default now()
);
create table if not exists public.pdna_leads (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('contact','demo','audit')),
  name text, email text not null, company text, website text, message text,
  created_at timestamptz not null default now()
);
create table if not exists public.pdna_subscription_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  plan text not null, status text not null default 'pending', selar_reference text,
  created_at timestamptz not null default now()
);

alter table public.pdna_profiles enable row level security;
alter table public.pdna_products enable row level security;
alter table public.pdna_experiments enable row level security;
alter table public.pdna_usage_events enable row level security;
alter table public.pdna_leads enable row level security;
alter table public.pdna_subscription_requests enable row level security;

-- Users read/update their own profile but can NOT change plan, status or credits.
create policy "pdna own profile read" on public.pdna_profiles for select using (auth.uid() = id);
create policy "pdna own profile update" on public.pdna_profiles for update using (auth.uid() = id)
  with check (auth.uid() = id);
revoke update on public.pdna_profiles from authenticated;
grant update (full_name, company) on public.pdna_profiles to authenticated;

create policy "pdna own products" on public.pdna_products for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "pdna own experiments" on public.pdna_experiments for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "pdna own usage read" on public.pdna_usage_events for select using (auth.uid() = user_id);
create policy "pdna own usage insert" on public.pdna_usage_events for insert with check (auth.uid() = user_id);
create policy "pdna public lead insert" on public.pdna_leads for insert to anon, authenticated with check (true);
create policy "pdna own sub requests read" on public.pdna_subscription_requests for select using (auth.uid() = user_id);
create policy "pdna own sub requests insert" on public.pdna_subscription_requests for insert with check (auth.uid() = user_id and status = 'pending');

-- Auto-create profile on sign-up.
create or replace function public.pdna_handle_new_user() returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.pdna_profiles (id, email, full_name, company)
  values (new.id, new.email, new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'company')
  on conflict (id) do nothing;
  return new;
end $$;
drop trigger if exists pdna_on_auth_user_created on auth.users;
create trigger pdna_on_auth_user_created after insert on auth.users for each row execute function public.pdna_handle_new_user();

-- Atomic credit consumption (used by /api/enrich). Plan activation is done only by
-- the service role (Selar webhook) or an admin: update pdna_profiles set plan='growth', plan_status='active' where id='...';
create or replace function public.pdna_consume_credits(n int) returns int language plpgsql security definer set search_path = public as $$
declare lim int; used int; pl text; st text;
begin
  if n is null or n < 1 or n > 25 then raise exception 'invalid credit amount'; end if;
  select plan, plan_status, credits_used into pl, st, used from pdna_profiles where id = auth.uid();
  lim := case when st = 'active' then case pl when 'starter' then 500 when 'growth' then 2500 when 'scale' then 10000 else 50 end else 50 end;
  if used + n > lim then return -1; end if;
  update pdna_profiles set credits_used = credits_used + n where id = auth.uid();
  return lim - (used + n);
end $$;
grant execute on function public.pdna_consume_credits(int) to authenticated;
