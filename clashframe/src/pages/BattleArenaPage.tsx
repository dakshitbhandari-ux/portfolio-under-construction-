import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, Crown, Flame, Maximize2, ShieldAlert, Snowflake } from 'lucide-react';
import { useArena } from '../context/ArenaContext';
import { BattleVideoPlayer } from '../components/BattleVideoPlayer';
import { ConfettiBurst } from '../components/ConfettiBurst';
import type { BattleSide } from '../types';

function useCountdown(iso: string | undefined) {
  const [text, setText] = useState('--:--');
  const [expired, setExpired] = useState(false);

  useEffect(() => {
    if (!iso) return undefined;
    const tick = () => {
      const diff = new Date(iso).getTime() - Date.now();
      if (diff <= 0) {
        setText('00:00');
        setExpired(true);
        return;
      }
      setExpired(false);
      const hrs = Math.floor(diff / 3600_000);
      const mins = Math.floor((diff % 3600_000) / 60_000);
      const secs = Math.floor((diff % 60_000) / 1000);
      const pad = (n: number) => String(n).padStart(2, '0');
      setText(hrs > 0 ? `${pad(hrs)}:${pad(mins)}:${pad(secs)}` : `${pad(mins)}:${pad(secs)}`);
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [iso]);

  return { text, expired };
}

export function BattleArenaPage() {
  const { battleId } = useParams();
  const { state, getBattle, getClip, getProfile, getCompetition, castVote, hasVoted, completeBattle } = useArena();

  const battle = getBattle(battleId) ?? state.battles[0];
  const competition = getCompetition(battle?.competitionId);
  const orangeClip = getClip(battle?.orangeClipId);
  const blueClip = getClip(battle?.blueClipId);
  const orangeUser = getProfile(battle?.orangeCreatorId);
  const blueUser = getProfile(battle?.blueCreatorId);

  const [activePlayerSide, setActivePlayerSide] = useState<BattleSide | null>(null);
  const [pulseSide, setPulseSide] = useState<BattleSide | null>(null);
  const [cinemaMode, setCinemaMode] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const { text: countdown, expired } = useCountdown(battle?.endsAt);

  if (!battle || !orangeClip || !blueClip || !orangeUser || !blueUser) {
    return (
      <div className="max-w-[900px] mx-auto px-4 py-20 text-center">
        <p className="font-display text-3xl text-[#F5F5F5]">Battle Not Found</p>
        <Link to="/battles" className="inline-block mt-4 text-sm text-[#00D9FF] underline">
          Return to Battles
        </Link>
      </div>
    );
  }

  const votedSide = hasVoted(battle.id);
  const totalVotes = battle.orangeVotes + battle.blueVotes;
  const orangePct = totalVotes > 0 ? Math.round((battle.orangeVotes / totalVotes) * 100) : 50;
  const bluePct = 100 - orangePct;

  const currentIdx = state.battles.findIndex((b) => b.id === battle.id);
  const nextBattle = state.battles[(currentIdx + 1) % state.battles.length];
  const canModerate = state.role === 'creator' || state.role === 'moderator' || state.role === 'admin';
  const votingOpen = battle.status === 'active' && !expired;

  const handleVote = (side: BattleSide) => {
    const res = castVote(battle.id, side);
    if (res.ok) {
      setPulseSide(side);
      window.setTimeout(() => setPulseSide(null), 900);
    }
  };

  const handleCloseBattle = (overrideSide?: BattleSide) => {
    completeBattle(battle.id, overrideSide);
    if (overrideSide || battle.orangeVotes !== battle.blueVotes) {
      setShowConfetti(true);
      window.setTimeout(() => setShowConfetti(false), 2400);
    }
  };

  return (
    <div className={`${cinemaMode ? 'max-w-[1680px]' : 'max-w-[1440px]'} mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-6 transition-all`}>
      <ConfettiBurst active={showConfetti} />

      {/* Top Broadcast Meta Strip */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#282A30] pb-4">
        <div className="flex items-center gap-3">
          <Link
            to="/battles"
            className="min-w-[40px] min-h-[40px] flex items-center justify-center bg-[#17181B] border border-[#282A30] hover:border-[#FF5722] text-[#F5F5F5]"
            aria-label="Back to battles"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono-tech text-[11px] font-bold text-[#FF5722] tracking-[0.16em]">
                {battle.battleCode}
              </span>
              <span className="text-[#393C46]">/</span>
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#94979E]">
                {competition?.title ?? 'Arena Clash'}
              </span>
            </div>
            <h1 className="font-display text-2xl sm:text-4xl text-[#F5F5F5] mt-0.5">
              {battle.roundLabel}
            </h1>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center gap-2 px-3.5 py-2 bg-[#111214] border border-[#282A30] cf-cut-sm">
            <Clock className={`w-4 h-4 ${votingOpen ? 'text-[#00D9FF]' : 'text-[#94979E]'}`} />
            <span className="font-mono-tech text-sm font-semibold tabular-nums text-[#F5F5F5]">
              {battle.status === 'completed' ? 'FINAL' : battle.status === 'draw' ? 'DRAW' : countdown}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setCinemaMode((v) => !v)}
            className={`min-h-[40px] px-3.5 flex items-center gap-2 border font-mono-tech text-[10.5px] uppercase tracking-[0.12em] cursor-pointer transition-colors ${
              cinemaMode
                ? 'bg-[#00D9FF]/15 border-[#00D9FF] text-[#00D9FF]'
                : 'bg-[#17181B] border-[#282A30] text-[#94979E] hover:text-[#F5F5F5]'
            }`}
          >
            <Maximize2 className="w-3.5 h-3.5" />
            Cinema
          </button>

          {nextBattle && nextBattle.id !== battle.id && (
            <Link
              to={`/battles/${nextBattle.id}`}
              className="min-h-[40px] px-3.5 flex items-center gap-1.5 bg-[#17181B] border border-[#282A30] hover:border-[#FF5722] font-mono-tech text-[10.5px] uppercase tracking-[0.12em] text-[#F5F5F5]"
            >
              Next <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          )}
        </div>
      </div>

      {/* Winner / Draw Announcement Banner */}
      {battle.status === 'completed' && battle.winnerSide && (
        <div
          className="cf-cut px-5 py-4 border flex flex-wrap items-center justify-between gap-4"
          style={{
            borderColor: battle.winnerSide === 'orange' ? '#FF5722' : '#00D9FF',
            background:
              battle.winnerSide === 'orange'
                ? 'linear-gradient(90deg, rgba(255,87,34,0.2), #111214)'
                : 'linear-gradient(90deg, rgba(0,217,255,0.2), #111214)',
          }}
        >
          <div className="flex items-center gap-3">
            <Crown className="w-6 h-6 text-[#FF8A00]" />
            <div>
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#F5F5F5]">
                Official Battle Winner
              </p>
              <p className="font-display text-2xl sm:text-3xl text-[#F5F5F5]">
                {battle.winnerSide === 'orange' ? orangeUser.displayName : blueUser.displayName} takes {battle.battleCode}!
              </p>
            </div>
          </div>
          <Link
            to={`/tournaments?id=${battle.competitionId}`}
            className="px-4 py-2 bg-[#17181B] border border-[#393C46] font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#F5F5F5] hover:border-[#FF5722]"
          >
            View Updated Bracket
          </Link>
        </div>
      )}

      {battle.status === 'draw' && (
        <div className="cf-cut px-5 py-4 bg-[#17181B] border border-[#FF8A00] flex items-center gap-3">
          <ShieldAlert className="w-5 h-5 text-[#FF8A00] shrink-0" />
          <p className="text-sm text-[#F5F5F5]">
            This clash ended in a dead tie ({battle.orangeVotes}–{battle.blueVotes}). A moderator or creator must select the tie-break winner.
          </p>
        </div>
      )}

      {/* ORANGE vs CENTER VS vs BLUE STAGE */}
      <div className="grid grid-cols-1 xl:grid-cols-[1fr_92px_1fr] gap-5 items-stretch">
        {/* ORANGE TEAM */}
        <article
          className={`cf-cut bg-[#111214] border-2 p-4 flex flex-col gap-4 transition-colors ${
            pulseSide === 'orange' ? 'cf-pulse-orange border-[#FF8A00]' : votedSide === 'orange' ? 'border-[#FF5722]' : 'border-[#282A30]'
          }`}
        >
          <div className="flex items-center justify-between gap-3">
            <Link to={`/profile/${orangeUser.id}`} className="flex items-center gap-3 min-w-0">
              <span
                className="w-10 h-10 flex items-center justify-center font-heading text-sm font-bold text-[#090909] shrink-0 cf-cut-sm"
                style={{ backgroundColor: orangeUser.avatarTint }}
              >
                {orangeUser.avatarInitials}
              </span>
              <div className="min-w-0">
                <p className="font-heading text-sm font-bold text-[#F5F5F5] truncate">{orangeUser.displayName}</p>
                <p className="font-mono-tech text-[11px] text-[#FF8A00]">@{orangeUser.username}</p>
              </div>
            </Link>
            <div className="text-right shrink-0">
              <p className="font-display text-3xl text-[#FF5722] tabular-nums leading-none">{orangePct}%</p>
              <p className="font-mono-tech text-[10px] text-[#94979E] tabular-nums mt-0.5">
                {battle.orangeVotes.toLocaleString()} votes
              </p>
            </div>
          </div>

          <BattleVideoPlayer
            clip={orangeClip}
            side="orange"
            activeSide={activePlayerSide}
            onActivate={setActivePlayerSide}
            cinemaMode={cinemaMode}
          />

          <div className="flex-1">
            <h2 className="font-heading text-lg font-bold text-[#F5F5F5]">{orangeClip.title}</h2>
            <p className="text-xs text-[#94979E] mt-1 leading-relaxed">{orangeClip.description}</p>
          </div>

          <button
            type="button"
            disabled={!votingOpen || Boolean(votedSide)}
            onClick={() => handleVote('orange')}
            className={`min-h-[50px] w-full cf-cut-btn cf-streak-wrap font-heading text-sm font-bold uppercase tracking-[0.14em] flex items-center justify-center gap-2 transition-colors ${
              votedSide === 'orange'
                ? 'bg-[#FF5722]/20 border border-[#FF5722] text-[#FF8A00] cursor-default'
                : votingOpen && !votedSide
                ? 'bg-[#FF5722] hover:bg-[#FF8A00] text-[#090909] cursor-pointer'
                : 'bg-[#17181B] border border-[#282A30] text-[#94979E] cursor-not-allowed'
            }`}
          >
            {votedSide === 'orange' ? (
              <>
                <CheckCircle2 className="w-4 h-4" /> Vote Locked — Orange
              </>
            ) : (
              <>
                <Flame className="w-4 h-4" /> Vote Team Orange
              </>
            )}
          </button>
        </article>

        {/* CENTER VS EMBLEM */}
        <div className="flex xl:flex-col items-center justify-center gap-3 py-1">
          <div className="hidden xl:block w-[1px] flex-1 bg-gradient-to-b from-transparent via-[#393C46] to-[#FF5722]" />
          <div className="cf-vs-pulse w-16 h-16 sm:w-20 sm:h-20 cf-cut bg-gradient-to-br from-[#2b1008] via-[#17181B] to-[#06232c] border-2 border-[#F5F5F5]/80 flex flex-col items-center justify-center shadow-2xl shrink-0">
            <span className="font-display text-2xl sm:text-3xl text-[#F5F5F5] leading-none">VS</span>
            <span className="font-mono-tech text-[8.5px] tracking-[0.18em] text-[#94979E] mt-0.5">{battle.battleCode}</span>
          </div>
          <div className="hidden xl:block w-[1px] flex-1 bg-gradient-to-b from-[#00D9FF] via-[#393C46] to-transparent" />
        </div>

        {/* BLUE TEAM */}
        <article
          className={`cf-cut bg-[#111214] border-2 p-4 flex flex-col gap-4 transition-colors ${
            pulseSide === 'blue' ? 'cf-pulse-blue border-[#00D9FF]' : votedSide === 'blue' ? 'border-[#00D9FF]' : 'border-[#282A30]'
          }`}
        >
          <div className="flex items-center justify-between gap-3">
            <Link to={`/profile/${blueUser.id}`} className="flex items-center gap-3 min-w-0">
              <span
                className="w-10 h-10 flex items-center justify-center font-heading text-sm font-bold text-[#090909] shrink-0 cf-cut-sm"
                style={{ backgroundColor: blueUser.avatarTint }}
              >
                {blueUser.avatarInitials}
              </span>
              <div className="min-w-0">
                <p className="font-heading text-sm font-bold text-[#F5F5F5] truncate">{blueUser.displayName}</p>
                <p className="font-mono-tech text-[11px] text-[#00D9FF]">@{blueUser.username}</p>
              </div>
            </Link>
            <div className="text-right shrink-0">
              <p className="font-display text-3xl text-[#00D9FF] tabular-nums leading-none">{bluePct}%</p>
              <p className="font-mono-tech text-[10px] text-[#94979E] tabular-nums mt-0.5">
                {battle.blueVotes.toLocaleString()} votes
              </p>
            </div>
          </div>

          <BattleVideoPlayer
            clip={blueClip}
            side="blue"
            activeSide={activePlayerSide}
            onActivate={setActivePlayerSide}
            cinemaMode={cinemaMode}
          />

          <div className="flex-1">
            <h2 className="font-heading text-lg font-bold text-[#F5F5F5]">{blueClip.title}</h2>
            <p className="text-xs text-[#94979E] mt-1 leading-relaxed">{blueClip.description}</p>
          </div>

          <button
            type="button"
            disabled={!votingOpen || Boolean(votedSide)}
            onClick={() => handleVote('blue')}
            className={`min-h-[50px] w-full cf-cut-btn cf-streak-wrap font-heading text-sm font-bold uppercase tracking-[0.14em] flex items-center justify-center gap-2 transition-colors ${
              votedSide === 'blue'
                ? 'bg-[#00D9FF]/20 border border-[#00D9FF] text-[#00D9FF] cursor-default'
                : votingOpen && !votedSide
                ? 'bg-[#00D9FF] hover:bg-[#66e7ff] text-[#090909] cursor-pointer'
                : 'bg-[#17181B] border border-[#282A30] text-[#94979E] cursor-not-allowed'
            }`}
          >
            {votedSide === 'blue' ? (
              <>
                <CheckCircle2 className="w-4 h-4" /> Vote Locked — Blue
              </>
            ) : (
              <>
                <Snowflake className="w-4 h-4" /> Vote Team Blue
              </>
            )}
          </button>
        </article>
      </div>

      {/* LIVE ORANGE VS BLUE PERCENTAGE BAR */}
      <section className="cf-cut bg-[#111214] border border-[#282A30] p-5 flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono-tech text-xs text-[#FF8A00] uppercase tabular-nums">
            Orange {orangePct}% · {battle.orangeVotes.toLocaleString()}
          </span>
          <span className="font-mono-tech text-[11px] text-[#94979E] uppercase tracking-[0.16em] tabular-nums">
            {totalVotes.toLocaleString()} Total Votes · {votedSide ? 'Duplicate Votes Blocked' : '1 Vote Per Profile'}
          </span>
          <span className="font-mono-tech text-xs text-[#00D9FF] uppercase tabular-nums">
            {battle.blueVotes.toLocaleString()} · {bluePct}% Blue
          </span>
        </div>

        <div className="relative h-5 w-full bg-[#17181B] overflow-hidden flex border border-[#282A30]">
          <div
            className="h-full bg-gradient-to-r from-[#FF5722] to-[#FF8A00] transition-all duration-500 ease-out"
            style={{ width: `${orangePct}%` }}
          />
          <div
            className="h-full bg-gradient-to-r from-[#00A8CC] to-[#00D9FF] transition-all duration-500 ease-out"
            style={{ width: `${bluePct}%` }}
          />
          <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[2px] bg-[#090909]/80" />
        </div>

        <p className="font-mono-tech text-[10.5px] text-[#94979E]">
          Shortcuts: <span className="text-[#F5F5F5]">Space</span> play/pause · <span className="text-[#F5F5F5]">M</span> mute ·{' '}
          <span className="text-[#F5F5F5]">F</span> fullscreen · Playing one clip automatically pauses the opposing clip.
          Backend SQL enforces <span className="text-[#00D9FF]">UNIQUE(battle_id, voter_id)</span>; Demo Mode mirrors that guard locally + syncs open tabs live.
        </p>
      </section>

      {/* Moderator / Creator Live Match Controls */}
      {canModerate && battle.status !== 'completed' && (
        <div className="bg-[#111214] border border-[#282A30] p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#94979E]">
            <ShieldAlert className="w-4 h-4 text-[#FF8A00]" />
            <span>Creator / Moderator Controls</span>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => handleCloseBattle()}
              className="min-h-[38px] px-3.5 bg-[#17181B] border border-[#42FF87]/60 text-[#42FF87] hover:bg-[#42FF87]/15 font-mono-tech text-[10.5px] uppercase cursor-pointer"
            >
              Close &amp; Crown Leader
            </button>
            <button
              type="button"
              onClick={() => handleCloseBattle('orange')}
              className="min-h-[38px] px-3.5 bg-[#17181B] border border-[#FF5722]/60 text-[#FF8A00] hover:bg-[#FF5722]/15 font-mono-tech text-[10.5px] uppercase cursor-pointer"
            >
              Award Orange
            </button>
            <button
              type="button"
              onClick={() => handleCloseBattle('blue')}
              className="min-h-[38px] px-3.5 bg-[#17181B] border border-[#00D9FF]/60 text-[#00D9FF] hover:bg-[#00D9FF]/15 font-mono-tech text-[10.5px] uppercase cursor-pointer"
            >
              Award Blue
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
