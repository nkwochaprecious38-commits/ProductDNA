-- ProductDNA schema. Run in Supabase Dashboard > SQL Editor.
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text, full_name text, company text,
  plan text not null default 'free' check (plan in ('free','starter','growth','scale')),
  plan_status text not null default 'none' check (plan_status in ('none','pending','active','cancelled')),
  credits_used int not null default 0,
  created_at timestamptz not null default now()
);
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  sku text not null, title text not null, brand text, category text, description text,
  attributes jsonb not null default '{}'::jsonb,
  enriched jsonb, score_before int, score_after int,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now(),
  unique (user_id, sku)
);
create table if not exists public.experiments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null, surface text not null, metric text not null default 'revenue',
  control_value numeric not null, variant_value numeric not null,
  control_n int not null default 0, variant_n int not null default 0, notes text,
  created_at timestamptz not null default now()
);
create table if not exists public.usage_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  kind text not null, credits int not null default 1, meta jsonb,
  created_at timestamptz not null default now()
);
create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('contact','demo','audit')),
  name text, email text not null, company text, website text, message text,
  created_at timestamptz not null default now()
);
create table if not exists public.subscription_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  plan text not null, status text not null default 'pending', selar_reference text,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.products enable row level security;
alter table public.experiments enable row level security;
alter table public.usage_events enable row level security;
alter table public.leads enable row level security;
alter table public.subscription_requests enable row level security;

-- Users read/update their own profile but can NOT change plan, status or credits.
create policy "own profile read" on public.profiles for select using (auth.uid() = id);
create policy "own profile update" on public.profiles for update using (auth.uid() = id)
  with check (auth.uid() = id);
revoke update on public.profiles from authenticated;
grant update (full_name, company) on public.profiles to authenticated;

create policy "own products" on public.products for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own experiments" on public.experiments for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own usage read" on public.usage_events for select using (auth.uid() = user_id);
create policy "own usage insert" on public.usage_events for insert with check (auth.uid() = user_id);
create policy "public lead insert" on public.leads for insert to anon, authenticated with check (true);
create policy "own sub requests read" on public.subscription_requests for select using (auth.uid() = user_id);
create policy "own sub requests insert" on public.subscription_requests for insert with check (auth.uid() = user_id and status = 'pending');

-- Auto-create profile on sign-up.
create or replace function public.handle_new_user() returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, full_name, company)
  values (new.id, new.email, new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'company')
  on conflict (id) do nothing;
  return new;
end $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

-- Atomic credit consumption (used by /api/enrich). Plan activation is done only by
-- the service role (Selar webhook) or an admin: update profiles set plan='growth', plan_status='active' where id='...';
create or replace function public.consume_credits(n int) returns int language plpgsql security definer set search_path = public as $$
declare lim int; used int; pl text; st text;
begin
  select plan, plan_status, credits_used into pl, st, used from profiles where id = auth.uid();
  lim := case when st = 'active' then case pl when 'starter' then 500 when 'growth' then 2500 when 'scale' then 10000 else 50 end else 50 end;
  if used + n > lim then return -1; end if;
  update profiles set credits_used = credits_used + n where id = auth.uid();
  return lim - (used + n);
end $$;
grant execute on function public.consume_credits(int) to authenticated;
