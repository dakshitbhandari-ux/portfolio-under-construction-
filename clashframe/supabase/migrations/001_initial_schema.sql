-- =============================================================================
-- CLASHFRAME — Migration 001: Complete Relational Schema & Row Level Security
-- Never expose Supabase service_role credentials in frontend code.
-- =============================================================================

create extension if not exists "pgcrypto";

-- Custom enums
create type public.user_role as enum ('viewer', 'participant', 'creator', 'moderator', 'admin');
create type public.competition_status as enum ('draft', 'registration', 'live', 'completed', 'archived');
create type public.clip_category as enum (
  'Funniest Moment',
  'Best Gameplay',
  'Epic Fail',
  'Unbelievable Comeback',
  'Creative Edit',
  'Community Favourite'
);
create type public.submission_status as enum ('pending', 'approved', 'rejected', 'selected', 'eliminated', 'champion');
create type public.battle_status as enum ('scheduled', 'active', 'completed', 'draw');
create type public.battle_side as enum ('orange', 'blue');

-- 1. profiles
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique not null check (char_length(username) between 3 and 28),
  display_name text not null check (char_length(display_name) between 2 and 48),
  role public.user_role not null default 'viewer',
  avatar_url text,
  banner_url text,
  bio text not null default '' check (char_length(bio) <= 400),
  social_links jsonb not null default '{}'::jsonb,
  community_points integer not null default 0 check (community_points >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. competitions
create table public.competitions (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  creator_id uuid not null references public.profiles(id) on delete cascade,
  title text not null check (char_length(title) between 3 and 90),
  description text not null default '' check (char_length(description) <= 1200),
  banner_url text,
  category public.clip_category not null default 'Best Gameplay',
  status public.competition_status not null default 'draft',
  max_participants integer not null default 8 check (max_participants in (4, 8, 16, 32)),
  submission_deadline timestamptz,
  clip_max_seconds integer not null default 60 check (clip_max_seconds between 5 and 300),
  voting_duration_minutes integer not null default 15 check (voting_duration_minutes between 1 and 10080),
  tie_break_rule text not null default 'moderator_overtime' check (tie_break_rule in ('moderator_overtime', 'higher_seed', 'earliest_submission')),
  branding jsonb not null default '{"orange":"#FF5722","blue":"#00D9FF","background":"grid"}'::jsonb,
  champion_profile_id uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 3. competition_members
create table public.competition_members (
  competition_id uuid not null references public.competitions(id) on delete cascade,
  profile_id uuid not null references public.profiles(id) on delete cascade,
  role public.user_role not null default 'participant',
  seed integer check (seed > 0),
  joined_at timestamptz not null default now(),
  primary key (competition_id, profile_id)
);

-- 4. clips
create table public.clips (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles(id) on delete cascade,
  title text not null check (char_length(title) between 3 and 80),
  description text not null default '' check (char_length(description) <= 600),
  category public.clip_category not null,
  video_url text not null,
  thumbnail_url text,
  duration_seconds integer not null default 30 check (duration_seconds between 1 and 300),
  attribution text not null check (char_length(attribution) between 2 and 80),
  rights_confirmed boolean not null default false check (rights_confirmed = true),
  total_votes_received integer not null default 0 check (total_votes_received >= 0),
  created_at timestamptz not null default now()
);

-- 5. submissions
create table public.submissions (
  id uuid primary key default gen_random_uuid(),
  competition_id uuid not null references public.competitions(id) on delete cascade,
  clip_id uuid not null references public.clips(id) on delete cascade,
  submitter_id uuid not null references public.profiles(id) on delete cascade,
  status public.submission_status not null default 'pending',
  reviewer_id uuid references public.profiles(id) on delete set null,
  review_feedback text not null default '' check (char_length(review_feedback) <= 400),
  created_at timestamptz not null default now(),
  reviewed_at timestamptz,
  unique (competition_id, clip_id)
);

-- 6. tournament_rounds
create table public.tournament_rounds (
  id uuid primary key default gen_random_uuid(),
  competition_id uuid not null references public.competitions(id) on delete cascade,
  round_index integer not null check (round_index >= 1),
  label text not null,
  unique (competition_id, round_index)
);

-- 7. battles
create table public.battles (
  id uuid primary key default gen_random_uuid(),
  battle_code text unique not null,
  competition_id uuid not null references public.competitions(id) on delete cascade,
  round_label text not null,
  orange_clip_id uuid not null references public.clips(id) on delete restrict,
  blue_clip_id uuid not null references public.clips(id) on delete restrict,
  orange_votes integer not null default 0 check (orange_votes >= 0),
  blue_votes integer not null default 0 check (blue_votes >= 0),
  status public.battle_status not null default 'scheduled',
  winner_side public.battle_side,
  starts_at timestamptz,
  ends_at timestamptz,
  completed_at timestamptz,
  created_at timestamptz not null default now(),
  check (orange_clip_id <> blue_clip_id)
);

-- 8. tournament_matches
create table public.tournament_matches (
  id uuid primary key default gen_random_uuid(),
  competition_id uuid not null references public.competitions(id) on delete cascade,
  round_id uuid not null references public.tournament_rounds(id) on delete cascade,
  slot_index integer not null check (slot_index >= 1),
  battle_id uuid references public.battles(id) on delete set null,
  orange_profile_id uuid references public.profiles(id) on delete set null,
  blue_profile_id uuid references public.profiles(id) on delete set null,
  orange_clip_id uuid references public.clips(id) on delete set null,
  blue_clip_id uuid references public.clips(id) on delete set null,
  winner_profile_id uuid references public.profiles(id) on delete set null,
  next_match_id uuid references public.tournament_matches(id) on delete set null,
  next_match_slot public.battle_side,
  status public.battle_status not null default 'scheduled',
  unique (round_id, slot_index)
);

-- 9. votes (UNIQUE constraint strictly prevents duplicate voting!)
create table public.votes (
  id uuid primary key default gen_random_uuid(),
  battle_id uuid not null references public.battles(id) on delete cascade,
  voter_id uuid not null references public.profiles(id) on delete cascade,
  side public.battle_side not null,
  created_at timestamptz not null default now(),
  unique (battle_id, voter_id)
);

-- 10. achievements
create table public.achievements (
  id text primary key,
  title text not null,
  description text not null,
  rarity text not null check (rarity in ('common', 'rare', 'epic', 'legendary')),
  points_bonus integer not null default 0
);

-- 11. user_achievements
create table public.user_achievements (
  profile_id uuid not null references public.profiles(id) on delete cascade,
  achievement_id text not null references public.achievements(id) on delete cascade,
  unlocked_at timestamptz not null default now(),
  primary key (profile_id, achievement_id)
);

-- 12. notifications
create table public.notifications (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  body text not null,
  link_path text,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

-- 13. overlay_settings (read-only public endpoint reads non-sensitive config only)
create table public.overlay_settings (
  competition_id uuid primary key references public.competitions(id) on delete cascade,
  layout_mode text not null default 'bottom_bar' check (layout_mode in ('bottom_bar', 'full_battle', 'floating_scoreboard', 'winner')),
  orange_color text not null default '#FF5722',
  blue_color text not null default '#00D9FF',
  position text not null default 'bottom' check (position in ('top', 'bottom', 'top-left', 'top-right')),
  scale numeric(3,2) not null default 1.00 check (scale between 0.60 and 1.40),
  opacity numeric(3,2) not null default 0.92 check (opacity between 0.10 and 1.00),
  font_style text not null default 'anton' check (font_style in ('anton', 'grotesk', 'mono')),
  show_timer boolean not null default true,
  show_round boolean not null default true,
  show_branding boolean not null default true,
  show_counts boolean not null default true,
  canvas_resolution text not null default '1920x1080' check (canvas_resolution in ('1920x1080', '1280x720')),
  updated_at timestamptz not null default now()
);

-- 14. activity_logs
create table public.activity_logs (
  id uuid primary key default gen_random_uuid(),
  competition_id uuid references public.competitions(id) on delete cascade,
  actor_id uuid references public.profiles(id) on delete set null,
  event_type text not null,
  summary text not null,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

-- Useful indexes
create index idx_battles_comp_status on public.battles (competition_id, status);
create index idx_votes_battle on public.votes (battle_id);
create index idx_submissions_comp_status on public.submissions (competition_id, status);
create index idx_notifications_profile_unread on public.notifications (profile_id, is_read, created_at desc);
create index idx_activity_comp_created on public.activity_logs (competition_id, created_at desc);

-- =============================================================================
-- Enable Row Level Security (RLS) on every table
-- =============================================================================
alter table public.profiles enable row level security;
alter table public.competitions enable row level security;
alter table public.competition_members enable row level security;
alter table public.clips enable row level security;
alter table public.submissions enable row level security;
alter table public.tournament_rounds enable row level security;
alter table public.battles enable row level security;
alter table public.tournament_matches enable row level security;
alter table public.votes enable row level security;
alter table public.achievements enable row level security;
alter table public.user_achievements enable row level security;
alter table public.notifications enable row level security;
alter table public.overlay_settings enable row level security;
alter table public.activity_logs enable row level security;

-- Helper: check caller role cleanly
create or replace function public.has_any_role(allowed public.user_role[])
returns boolean language sql stable security definer as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = any(allowed)
  );
$$;

-- Public read policies (read-only arena & OBS overlay support)
create policy "profiles_read_all" on public.profiles for select using (true);
create policy "profiles_update_own" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id and role = (select role from public.profiles where id = auth.uid()));

create policy "competitions_read_public" on public.competitions for select using (status <> 'draft' or creator_id = auth.uid() or public.has_any_role(array['admin']::public.user_role[]));
create policy "competitions_create_creator" on public.competitions for insert with check (auth.uid() = creator_id and public.has_any_role(array['creator','moderator','admin']::public.user_role[]));
create policy "competitions_update_owner" on public.competitions for update using (creator_id = auth.uid() or public.has_any_role(array['admin']::public.user_role[]));

create policy "members_read_all" on public.competition_members for select using (true);
create policy "members_join_self" on public.competition_members for insert with check (auth.uid() = profile_id);

create policy "clips_read_all" on public.clips for select using (true);
create policy "clips_insert_own" on public.clips for insert with check (auth.uid() = owner_id and rights_confirmed = true);
create policy "clips_update_own" on public.clips for update using (auth.uid() = owner_id);

create policy "submissions_read_visible" on public.submissions for select using (
  status in ('approved','selected','eliminated','champion')
  or submitter_id = auth.uid()
  or public.has_any_role(array['creator','moderator','admin']::public.user_role[])
);
create policy "submissions_insert_own" on public.submissions for insert with check (auth.uid() = submitter_id);
create policy "submissions_review_mod" on public.submissions for update using (
  public.has_any_role(array['creator','moderator','admin']::public.user_role[])
);

create policy "rounds_read_all" on public.tournament_rounds for select using (true);
create policy "battles_read_all" on public.battles for select using (true);
create policy "matches_read_all" on public.tournament_matches for select using (true);

-- Votes: readers see counts via battles; users see only their own ballot
create policy "votes_read_own" on public.votes for select using (auth.uid() = voter_id);
-- Direct insert blocked in favour of RPC `cast_vote` for deadline & rate-limit enforcement

create policy "achievements_read_all" on public.achievements for select using (true);
create policy "user_achievements_read_all" on public.user_achievements for select using (true);

create policy "notifications_read_own" on public.notifications for select using (auth.uid() = profile_id);
create policy "notifications_mark_own" on public.notifications for update using (auth.uid() = profile_id);

create policy "overlay_read_public" on public.overlay_settings for select using (true);
create policy "overlay_write_owner" on public.overlay_settings for all using (
  exists (select 1 from public.competitions c where c.id = competition_id and (c.creator_id = auth.uid() or public.has_any_role(array['admin']::public.user_role[])))
);

create policy "activity_read_public" on public.activity_logs for select using (true);

-- Supabase Realtime publication (safe for public battle & overlay updates)
alter publication supabase_realtime add table public.battles;
alter publication supabase_realtime add table public.tournament_matches;
alter publication supabase_realtime add table public.overlay_settings;

-- Storage bucket policy template (execute in Supabase Dashboard SQL Editor)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'clashframe-clips',
  'clashframe-clips',
  true,
  52428800,
  array['video/mp4', 'video/webm', 'image/jpeg', 'image/png', 'image/webp']
) on conflict (id) do nothing;

create policy "clips_bucket_public_read" on storage.objects for select using (bucket_id = 'clashframe-clips');
create policy "clips_bucket_auth_upload" on storage.objects for insert with check (
  bucket_id = 'clashframe-clips' and auth.role() = 'authenticated' and (storage.foldername(name))[1] = auth.uid()::text
);
