
-- JBHAS DATABASE

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique,
  full_name text,
  avatar_url text,
  bio text,
  created_at timestamptz default now()
);

create table if not exists public.videos (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  video_url text not null,
  caption text,
  created_at timestamptz default now()
);

create table if not exists public.likes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  video_id uuid references public.videos(id) on delete cascade not null,
  created_at timestamptz default now(),
  unique(user_id, video_id)
);

create table if not exists public.comments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  video_id uuid references public.videos(id) on delete cascade not null,
  content text not null,
  created_at timestamptz default now()
);

create table if not exists public.follows (
  follower_id uuid references auth.users(id) on delete cascade not null,
  following_id uuid references auth.users(id) on delete cascade not null,
  created_at timestamptz default now(),
  primary key (follower_id, following_id),
  check (follower_id <> following_id)
);

create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  message text not null,
  is_read boolean default false,
  created_at timestamptz default now()
);

-- ENABLE ROW LEVEL SECURITY

alter table public.profiles enable row level security;
alter table public.videos enable row level security;
alter table public.likes enable row level security;
alter table public.comments enable row level security;
alter table public.follows enable row level security;
alter table public.notifications enable row level security;

-- PROFILES

create policy "Profiles are visible"
on public.profiles for select
using (true);

create policy "Users update their profile"
on public.profiles for update
using (auth.uid() = id);

create policy "Users create their profile"
on public.profiles for insert
with check (auth.uid() = id);

-- VIDEOS

create policy "Videos are visible"
on public.videos for select
using (true);

create policy "Users upload videos"
on public.videos for insert
with check (auth.uid() = user_id);

create policy "Users update their videos"
on public.videos for update
using (auth.uid() = user_id);

create policy "Users delete their videos"
on public.videos for delete
using (auth.uid() = user_id);

-- LIKES

create policy "Likes are visible"
on public.likes for select
using (true);

create policy "Users like videos"
on public.likes for insert
with check (auth.uid() = user_id);

create policy "Users remove their likes"
on public.likes for delete
using (auth.uid() = user_id);

-- COMMENTS

create policy "Comments are visible"
on public.comments for select
using (true);

create policy "Users comment"
on public.comments for insert
with check (auth.uid() = user_id);

create policy "Users delete their comments"
on public.comments for delete
using (auth.uid() = user_id);

-- FOLLOWS

create policy "Follows are visible"
on public.follows for select
using (true);

create policy "Users follow"
on public.follows for insert
with check (auth.uid() = follower_id);

create policy "Users unfollow"
on public.follows for delete
using (auth.uid() = follower_id);

-- NOTIFICATIONS

create policy "Users see their notifications"
on public.notifications for select
using (auth.uid() = user_id);

create policy "Users update their notifications"
on public.notifications for update
using (auth.uid() = user_id);
