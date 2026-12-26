-- =============================================================================
-- CLASHFRAME — Migration 002: Server-Authoritative Transactional RPCs
-- Enforces deadlines, duplicate-vote blocking, rate-limiting & bracket advance
-- =============================================================================

-- 1. Authoritative Vote Casting with duplicate prevention, deadline & rate limit
create or replace function public.cast_vote(p_battle_id uuid, p_side public.battle_side)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_battle public.battles%rowtype;
  v_recent_votes integer;
begin
  if v_uid is null then
    raise exception 'Authentication required to vote';
  end if;

  -- Simple per-user burst rate limit (max 20 votes / minute across battles)
  select count(*) into v_recent_votes
  from public.votes
  where voter_id = v_uid and created_at > now() - interval '1 minute';

  if v_recent_votes >= 20 then
    raise exception 'Rate limit exceeded — please wait a moment before voting again';
  end if;

  select * into v_battle
  from public.battles
  where id = p_battle_id
  for update;

  if not found then
    raise exception 'Battle not found';
  end if;

  if v_battle.status <> 'active' then
    raise exception 'Battle is not currently accepting votes';
  end if;

  if v_battle.ends_at is not null and now() > v_battle.ends_at then
    raise exception 'Voting window has closed';
  end if;

  -- Enforce unique (battle_id, voter_id) constraint
  insert into public.votes (battle_id, voter_id, side)
  values (p_battle_id, v_uid, p_side);

  if p_side = 'orange' then
    update public.battles set orange_votes = orange_votes + 1 where id = p_battle_id;
    update public.clips set total_votes_received = total_votes_received + 1 where id = v_battle.orange_clip_id;
  else
    update public.battles set blue_votes = blue_votes + 1 where id = p_battle_id;
    update public.clips set total_votes_received = total_votes_received + 1 where id = v_battle.blue_clip_id;
  end if;

  -- Reward voter community points
  update public.profiles set community_points = community_points + 15 where id = v_uid;

  return jsonb_build_object(
    'ok', true,
    'battle_id', p_battle_id,
    'side', p_side
  );
exception
  when unique_violation then
    raise exception 'Duplicate vote blocked: you already voted in this battle';
end;
$$;

-- 2. Server-Authoritative Match Completion & Transactional Bracket Advancement
create or replace function public.advance_match_winner(
  p_match_id uuid,
  p_override_side public.battle_side default null
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_match public.tournament_matches%rowtype;
  v_battle public.battles%rowtype;
  v_winner_side public.battle_side;
  v_winner_profile uuid;
  v_winner_clip uuid;
begin
  if v_uid is null or not public.has_any_role(array['creator','moderator','admin']::public.user_role[]) then
    raise exception 'Insufficient permissions to advance bracket match';
  end if;

  select * into v_match from public.tournament_matches where id = p_match_id for update;
  if not found then
    raise exception 'Match not found';
  end if;

  if v_match.battle_id is not null then
    select * into v_battle from public.battles where id = v_match.battle_id for update;
  end if;

  if p_override_side is not null then
    v_winner_side := p_override_side;
  elsif v_battle.id is not null then
    if v_battle.orange_votes > v_battle.blue_votes then
      v_winner_side := 'orange';
    elsif v_battle.blue_votes > v_battle.orange_votes then
      v_winner_side := 'blue';
    else
      -- Draw: mark battle draw and await moderator tie-break override
      update public.battles set status = 'draw', completed_at = now() where id = v_battle.id;
      update public.tournament_matches set status = 'draw' where id = p_match_id;
      return jsonb_build_object('ok', true, 'result', 'draw');
    end if;
  else
    raise exception 'No battle attached and no tie-break override supplied';
  end if;

  if v_winner_side = 'orange' then
    v_winner_profile := v_match.orange_profile_id;
    v_winner_clip := v_match.orange_clip_id;
  else
    v_winner_profile := v_match.blue_profile_id;
    v_winner_clip := v_match.blue_clip_id;
  end if;

  if v_battle.id is not null then
    update public.battles
    set status = 'completed', winner_side = v_winner_side, completed_at = now()
    where id = v_battle.id;
  end if;

  update public.tournament_matches
  set status = 'completed', winner_profile_id = v_winner_profile
  where id = p_match_id;

  -- Advance winner into next match slot OR crown champion
  if v_match.next_match_id is not null then
    if v_match.next_match_slot = 'orange' then
      update public.tournament_matches
      set orange_profile_id = v_winner_profile, orange_clip_id = v_winner_clip
      where id = v_match.next_match_id;
    else
      update public.tournament_matches
      set blue_profile_id = v_winner_profile, blue_clip_id = v_winner_clip
      where id = v_match.next_match_id;
    end if;
  else
    update public.competitions
    set status = 'completed', champion_profile_id = v_winner_profile, updated_at = now()
    where id = v_match.competition_id;

    update public.profiles
    set community_points = community_points + 500
    where id = v_winner_profile;
  end if;

  insert into public.activity_logs (competition_id, actor_id, event_type, summary)
  values (v_match.competition_id, v_uid, 'match_advanced', 'Winner advanced in tournament bracket');

  return jsonb_build_object(
    'ok', true,
    'winner_side', v_winner_side,
    'winner_profile_id', v_winner_profile,
    'is_champion', v_match.next_match_id is null
  );
end;
$$;
