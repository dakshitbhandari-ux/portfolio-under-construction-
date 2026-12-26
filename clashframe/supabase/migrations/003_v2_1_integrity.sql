-- =============================================================================
-- CLASHFRAME — Migration 003: V2.1 Status Parity & Double-Advance Guard
-- =============================================================================

alter type public.battle_status add value if not exists 'cancelled';

alter table public.battles
  add column if not exists cancellation_reason text;

-- Harden advance_match_winner against accidental double advancement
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

  if v_match.winner_profile_id is not null then
    raise exception 'Match already has a recorded winner';
  end if;

  if v_match.status = 'cancelled' then
    raise exception 'Cannot advance a cancelled match';
  end if;

  if v_match.battle_id is not null then
    select * into v_battle from public.battles where id = v_match.battle_id for update;
  end if;

  if p_override_side is not null then
    v_winner_side := p_override_side;
  elsif v_battle.id is not null then
    if v_battle.status = 'scheduled' then
      raise exception 'Battle has not started yet';
    end if;
    if v_battle.orange_votes > v_battle.blue_votes then
      v_winner_side := 'orange';
    elsif v_battle.blue_votes > v_battle.orange_votes then
      v_winner_side := 'blue';
    else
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

  if v_winner_profile is null then
    raise exception 'Selected winning slot has no assigned participant';
  end if;

  if v_battle.id is not null then
    update public.battles
    set status = 'completed', winner_side = v_winner_side, completed_at = now()
    where id = v_battle.id;
  end if;

  update public.tournament_matches
  set status = 'completed', winner_profile_id = v_winner_profile
  where id = p_match_id;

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
    set community_points = community_points + 1000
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
