-- JBHAS database starter. Run in Supabase SQL Editor.
-- IMPORTANT: financial balances must be changed only by trusted server-side functions.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique not null,
  display_name text,
  avatar_url text,
  role text not null default 'user' check (role in ('user','admin')),
  created_at timestamptz not null default now()
);

create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  caption text,
  media_url text not null,
  media_type text not null default 'video' check (media_type in ('video','image')),
  created_at timestamptz not null default now()
);

create table if not exists public.jb_wallets (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  balance_jb numeric(14,2) not null default 0 check (balance_jb >= 0),
  updated_at timestamptz not null default now()
);

create table if not exists public.transactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id),
  kind text not null check (kind in ('topup','live_gift','video_star','withdrawal','ad_revenue','adjustment')),
  amount_jb numeric(14,2) not null,
  status text not null default 'pending' check (status in ('pending','approved','rejected','completed')),
  reference text,
  details jsonb not null default '{}'::jsonb,
  reviewed_by uuid references public.profiles(id),
  reviewed_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.gifts (
  id uuid primary key default gen_random_uuid(),
  sender_id uuid not null references public.profiles(id),
  receiver_id uuid not null references public.profiles(id),
  post_id uuid references public.posts(id),
  context text not null check (context in ('live','video')),
  amount_jb numeric(14,2) not null check (amount_jb > 0),
  creator_share_jb numeric(14,2) not null,
  platform_share_jb numeric(14,2) not null,
  created_at timestamptz not null default now()
);

create table if not exists public.star_support (
  id uuid primary key default gen_random_uuid(),
  sender_id uuid not null references public.profiles(id),
  creator_id uuid not null references public.profiles(id),
  post_id uuid not null references public.posts(id),
  stars integer not null check (stars > 0),
  amount_htg numeric(14,2) not null,
  creator_share_htg numeric(14,2) not null,
  platform_share_htg numeric(14,2) not null,
  created_at timestamptz not null default now()
);

create table if not exists public.topup_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id),
  method text not null check (method in ('moncash','natcash')),
  amount_htg numeric(14,2) not null check (amount_htg > 0),
  payment_reference text,
  proof_url text,
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  admin_note text,
  reviewed_by uuid references public.profiles(id),
  reviewed_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.withdrawal_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id),
  amount_jb numeric(14,2) not null check (amount_jb > 0),
  payout_method text not null,
  payout_details jsonb not null,
  status text not null default 'pending' check (status in ('pending','approved','rejected','paid')),
  reviewed_by uuid references public.profiles(id),
  reviewed_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.ads (
  id uuid primary key default gen_random_uuid(),
  advertiser text not null,
  title text not null,
  media_url text,
  target_url text,
  active boolean not null default false,
  budget_htg numeric(14,2) not null default 0,
  created_at timestamptz not null default now()
);

-- Basic RLS: users can read public profiles/posts; users can only see their own financial records.
alter table public.profiles enable row level security;
alter table public.posts enable row level security;
alter table public.jb_wallets enable row level security;
alter table public.transactions enable row level security;
alter table public.gifts enable row level security;
alter table public.star_support enable row level security;
alter table public.topup_requests enable row level security;
alter table public.withdrawal_requests enable row level security;
alter table public.ads enable row level security;

create policy "Profiles readable" on public.profiles for select using (true);
create policy "Users update own profile" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);
create policy "Posts readable" on public.posts for select using (true);
create policy "Users create own posts" on public.posts for insert with check (auth.uid() = user_id);
create policy "Users edit own posts" on public.posts for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Wallet own read" on public.jb_wallets for select using (auth.uid() = user_id);
create policy "Transactions own read" on public.transactions for select using (auth.uid() = user_id);
create policy "Topups own read" on public.topup_requests for select using (auth.uid() = user_id);
create policy "Users request topups" on public.topup_requests for insert with check (auth.uid() = user_id);
create policy "Withdrawals own read" on public.withdrawal_requests for select using (auth.uid() = user_id);
create policy "Users request withdrawals" on public.withdrawal_requests for insert with check (auth.uid() = user_id);
create policy "Ads active readable" on public.ads for select using (active = true);

-- No client-side policies allow balance changes, admin approvals, gift ledger inserts, or star ledger inserts.
-- Implement these with Supabase Edge Functions / server-side service role after validating payment.
-- Never expose the Supabase service_role key in VITE_ variables or frontend code.
