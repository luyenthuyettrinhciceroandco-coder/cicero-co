-- Cicero&Co production schema. Run once in Supabase SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique,
  display_name text not null default 'Bạn Cicero',
  avatar_url text,
  bio text not null default '',
  points integer not null default 0 check (points >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.practice_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  duration_seconds integer not null default 0 check (duration_seconds between 0 and 86400),
  transcript text,
  video_path text,
  status text not null default 'completed' check (status in ('recording','completed','failed')),
  created_at timestamptz not null default now()
);

create table if not exists public.evaluations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  session_id uuid references public.practice_sessions(id) on delete set null,
  model text not null,
  overall_score numeric(5,2) check (overall_score between 0 and 100),
  rubric jsonb not null default '{}'::jsonb,
  strengths text[] not null default '{}',
  improvements text[] not null default '{}',
  limitations text[] not null default '{}',
  created_at timestamptz not null default now()
);

create table if not exists public.friendships (
  id uuid primary key default gen_random_uuid(),
  requester_id uuid not null references auth.users(id) on delete cascade,
  addressee_id uuid not null references auth.users(id) on delete cascade,
  status text not null default 'pending' check (status in ('pending','accepted','blocked')),
  created_at timestamptz not null default now(),
  unique(requester_id, addressee_id),
  check (requester_id <> addressee_id)
);

create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  conversation_key text not null,
  sender_id uuid not null references auth.users(id) on delete cascade,
  recipient_id uuid not null references auth.users(id) on delete cascade,
  body text not null check (char_length(body) between 1 and 4000),
  read_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.competitions (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null default '',
  starts_at timestamptz,
  ends_at timestamptz,
  status text not null default 'upcoming' check (status in ('upcoming','active','finished')),
  created_at timestamptz not null default now()
);
create table if not exists public.competition_entries (
  id uuid primary key default gen_random_uuid(),
  competition_id uuid not null references public.competitions(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  submission_session_id uuid references public.practice_sessions(id) on delete set null,
  score numeric(5,2) check (score between 0 and 100),
  created_at timestamptz not null default now(),
  unique(competition_id,user_id)
);

create table if not exists public.rewards (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null default '',
  points_cost integer not null check (points_cost > 0),
  stock integer check (stock is null or stock >= 0),
  active boolean not null default true
);
create table if not exists public.reward_redemptions (
  id uuid primary key default gen_random_uuid(),
  reward_id uuid not null references public.rewards(id),
  user_id uuid not null references auth.users(id) on delete cascade,
  status text not null default 'pending' check (status in ('pending','approved','rejected','fulfilled')),
  created_at timestamptz not null default now()
);

create table if not exists public.feedback (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  email text,
  category text not null default 'general',
  message text not null check (char_length(message) between 5 and 5000),
  created_at timestamptz not null default now()
);

create index if not exists messages_conversation_created_idx on public.messages(conversation_key, created_at desc);
create index if not exists sessions_user_created_idx on public.practice_sessions(user_id, created_at desc);
create index if not exists evaluations_user_created_idx on public.evaluations(user_id, created_at desc);
create index if not exists competition_entries_score_idx on public.competition_entries(competition_id, score desc);

-- Create a profile automatically for each new account.
create or replace function public.handle_new_user() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, display_name, username)
  values (new.id, coalesce(new.raw_user_meta_data->>'display_name','Bạn Cicero'), nullif(new.raw_user_meta_data->>'username',''))
  on conflict (id) do nothing;
  return new;
end; $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute procedure public.handle_new_user();

alter table public.profiles enable row level security;
alter table public.practice_sessions enable row level security;
alter table public.evaluations enable row level security;
alter table public.friendships enable row level security;
alter table public.messages enable row level security;
alter table public.competitions enable row level security;
alter table public.competition_entries enable row level security;
alter table public.rewards enable row level security;
alter table public.reward_redemptions enable row level security;
alter table public.feedback enable row level security;

-- Policies are dropped first so this script can be safely re-run.
do $$ declare p record; begin
  for p in select schemaname, tablename, policyname from pg_policies where schemaname='public' loop
    execute format('drop policy if exists %I on %I.%I',p.policyname,p.schemaname,p.tablename);
  end loop;
end $$;
create policy "profiles visible to signed-in users" on public.profiles for select to authenticated using (true);
create policy "users update own profile" on public.profiles for update to authenticated using (auth.uid()=id) with check (auth.uid()=id);
create policy "users insert own sessions" on public.practice_sessions for insert to authenticated with check (auth.uid()=user_id);
create policy "users read own sessions" on public.practice_sessions for select to authenticated using (auth.uid()=user_id);
create policy "users update own sessions" on public.practice_sessions for update to authenticated using (auth.uid()=user_id) with check (auth.uid()=user_id);
create policy "users read own evaluations" on public.evaluations for select to authenticated using (auth.uid()=user_id);
create policy "users insert own evaluations" on public.evaluations for insert to authenticated with check (auth.uid()=user_id);
create policy "friendship participants read" on public.friendships for select to authenticated using (auth.uid() in (requester_id,addressee_id));
create policy "send friend request" on public.friendships for insert to authenticated with check (auth.uid()=requester_id);
create policy "recipient accepts request" on public.friendships for update to authenticated using (auth.uid()=addressee_id) with check (auth.uid()=addressee_id);
create policy "message participants read" on public.messages for select to authenticated using (auth.uid() in (sender_id,recipient_id));
create policy "sender sends message" on public.messages for insert to authenticated with check (auth.uid()=sender_id);
create policy "recipient marks message read" on public.messages for update to authenticated using (auth.uid()=recipient_id) with check (auth.uid()=recipient_id);
create policy "signed-in read competitions" on public.competitions for select to authenticated using (true);
create policy "signed-in read entries" on public.competition_entries for select to authenticated using (true);
create policy "users submit own entry" on public.competition_entries for insert to authenticated with check (auth.uid()=user_id);
create policy "signed-in read active rewards" on public.rewards for select to authenticated using (active=true);
create policy "users read own redemptions" on public.reward_redemptions for select to authenticated using (auth.uid()=user_id);
create policy "users request own redemption" on public.reward_redemptions for insert to authenticated with check (auth.uid()=user_id);
create policy "feedback can be submitted" on public.feedback for insert to anon,authenticated with check (user_id is null or user_id=auth.uid());
create policy "users read own feedback" on public.feedback for select to authenticated using (auth.uid()=user_id);

-- Private bucket for practice recordings. Keep files private; serve via signed URLs.
insert into storage.buckets (id,name,public,file_size_limit,allowed_mime_types)
values ('practice-recordings','practice-recordings',false,104857600,array['video/webm','video/mp4','audio/webm'])
on conflict (id) do nothing;
drop policy if exists "user uploads own practice files" on storage.objects;
drop policy if exists "user reads own practice files" on storage.objects;
create policy "user uploads own practice files" on storage.objects for insert to authenticated with check (bucket_id='practice-recordings' and (storage.foldername(name))[1]=auth.uid()::text);
create policy "user reads own practice files" on storage.objects for select to authenticated using (bucket_id='practice-recordings' and (storage.foldername(name))[1]=auth.uid()::text);
