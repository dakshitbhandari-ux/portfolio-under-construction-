import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Ban,
  CalendarClock,
  CheckCircle2,
  Clock,
  Crown,
  Flame,
  Keyboard,
  Maximize2,
  Minimize2,
  ShieldAlert,
  Snowflake,
} from 'lucide-react';
import { useArena } from '../context/ArenaContext';
import { formatScheduledDate, getBattleStatusMeta, getVotePercentages } from '../lib/battleStatus';
import { Avatar } from '../components/Avatar';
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
  const { state, getBattle, getClip, getProfile, getCompetition, castVote, hasVoted, markClipWatched, completeBattle } = useArena();

  const battle = getBattle(battleId) ?? state.battles[0];
  const competition = getCompetition(battle?.competitionId);
  const orangeClip = getClip(battle?.orangeClipId);
  const blueClip = getClip(battle?.blueClipId);
  const orangeUser = getProfile(battle?.orangeCreatorId);
  const blueUser = getProfile(battle?.blueCreatorId);

  const [activePlayerSide, setActivePlayerSide] = useState<BattleSide | null>(null);
  const [pulseSide, setPulseSide] = useState<BattleSide | null>(null);
  const [cinemaMode, setCinemaMode] = useState(false);
  const [showShortcuts, setShowShortcuts] = useState(false);
  const [mobileSide, setMobileSide] = useState<BattleSide>('orange');
  const [showConfetti, setShowConfetti] = useState(false);

  const statusMeta = battle ? getBattleStatusMeta(battle) : null;
  const { text: countdown, expired } = useCountdown(statusMeta?.targetIso);

  // Escape exits Cinema Mode
  useEffect(() => {
    if (!cinemaMode) return undefined;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCinemaMode(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [cinemaMode]);

  if (!battle || !orangeClip || !blueClip || !orangeUser || !blueUser || !statusMeta) {
    return (
      <div className="max-w-[900px] mx-auto px-4 py-20 text-center">
        <p className="font-display text-3xl text-[#F5F5F5]">Battle Not Found</p>
        <Link to="/battles" className="inline-block mt-4 text-base text-[#00D9FF] underline">
          Return to Battles
        </Link>
      </div>
    );
  }

  const votedSide = hasVoted(battle.id);
  const votes = getVotePercentages(battle.orangeVotes, battle.blueVotes);
  const currentIdx = state.battles.findIndex((b) => b.id === battle.id);
  const nextBattle = state.battles[(currentIdx + 1) % state.battles.length];
  const canModerate = state.role === 'creator' || state.role === 'moderator' || state.role === 'admin';
  const votingOpen = statusMeta.canVote && !expired;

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

  const wrapperCls = cinemaMode
    ? 'fixed inset-0 z-[70] bg-[#060608] overflow-y-auto px-4 sm:px-8 py-6 flex flex-col gap-5'
    : 'max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-6';

  return (
    <div className={wrapperCls}>
      <ConfettiBurst active={showConfetti} />

      {/* Header / Cinema Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#282A30] pb-4">
        <div className="flex items-center gap-3">
          {!cinemaMode && (
            <Link
              to="/battles"
              className="min-w-[42px] min-h-[42px] flex items-center justify-center bg-[#17181B] border border-[#282A30] hover:border-[#FF5722] text-[#F5F5F5]"
              aria-label="Back to battles"
            >
              <ArrowLeft className="w-4 h-4" />
            </Link>
          )}
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tech">
              <span className="font-bold text-[#FF8A00]">{battle.battleCode}</span>
              <span className="text-[#525766]">·</span>
              <span className="text-[#B2B6C0]">{competition?.title ?? 'Arena Clash'}</span>
              <span className="text-[#525766]">·</span>
              <span className="text-[#00D9FF]">{battle.category}</span>
            </div>
            <h1 className="font-display text-2xl sm:text-4xl text-[#F5F5F5] mt-0.5 flex flex-wrap items-center gap-3">
              {battle.roundLabel}
              <span className={`font-mono-tech text-xs px-2.5 py-0.5 border font-normal tracking-[0.06em] ${statusMeta.toneClass}`}>
                {statusMeta.badgeLabel}
              </span>
            </h1>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Contextual Timer */}
          <div className="flex items-center gap-2.5 px-3.5 py-2 bg-[#111214] border border-[#3F434F] cf-cut-sm">
            {battle.status === 'scheduled' ? (
              <CalendarClock className="w-4 h-4 text-[#00D9FF]" />
            ) : (
              <Clock className={`w-4 h-4 ${votingOpen ? 'text-[#42FF87]' : 'text-[#B2B6C0]'}`} />
            )}
            <div className="leading-none">
              <p className="font-mono-tech text-[10px] uppercase text-[#B2B6C0]">{statusMeta.timerLabel}</p>
              <p className="font-mono-tech text-sm font-bold tabular-nums text-[#F5F5F5] mt-0.5">
                {battle.status === 'completed'
                  ? 'Final'
                  : battle.status === 'draw'
                  ? 'Tied'
                  : battle.status === 'cancelled'
                  ? 'Cancelled'
                  : countdown}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowShortcuts((v) => !v)}
            className="hidden sm:flex min-h-[42px] px-3 items-center gap-1.5 bg-[#17181B] border border-[#282A30] hover:border-[#3F434F] text-xs font-heading font-semibold uppercase text-[#B2B6C0] hover:text-[#F5F5F5] cursor-pointer"
          >
            <Keyboard className="w-4 h-4" /> Shortcuts
          </button>

          <button
            type="button"
            onClick={() => setCinemaMode((v) => !v)}
            className={`min-h-[42px] px-4 flex items-center gap-2 border font-heading text-xs font-bold uppercase tracking-[0.08em] cursor-pointer transition-colors ${
              cinemaMode
                ? 'bg-[#FF5722] border-[#FF5722] text-[#090909]'
                : 'bg-[#17181B] border-[#3F434F] text-[#F5F5F5] hover:border-[#00D9FF]'
            }`}
          >
            {cinemaMode ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            {cinemaMode ? 'Exit Cinema (Esc)' : 'Cinema Mode'}
          </button>

          {!cinemaMode && nextBattle && nextBattle.id !== battle.id && (
            <Link
              to={`/battles/${nextBattle.id}`}
              className="min-h-[42px] px-3.5 flex items-center gap-1.5 bg-[#17181B] border border-[#282A30] hover:border-[#FF5722] font-heading text-xs font-semibold uppercase text-[#F5F5F5]"
            >
              Next <ArrowRight className="w-4 h-4" />
            </Link>
          )}
        </div>
      </div>

      {/* Keyboard Shortcuts Bar */}
      {showShortcuts && (
        <div className="bg-[#111214] border border-[#3F434F] px-4 py-3 text-sm text-[#B2B6C0] flex flex-wrap gap-5">
          <span><strong className="text-[#F5F5F5]">Space</strong> Play / Pause focused clip</span>
          <span><strong className="text-[#F5F5F5]">M</strong> Mute / Unmute</span>
          <span><strong className="text-[#F5F5F5]">F</strong> Fullscreen video</span>
          <span><strong className="text-[#F5F5F5]">Esc</strong> Exit Cinema Mode</span>
        </div>
      )}

      {/* Status-Specific Contextual Banners */}
      {battle.status === 'scheduled' && (
        <div className="cf-cut px-5 py-4 bg-[#0B1C24] border border-[#00D9FF]/60 flex flex-wrap items-center gap-3">
          <CalendarClock className="w-5 h-5 text-[#00D9FF] shrink-0" />
          <p className="text-sm sm:text-base text-[#F5F5F5]">
            This battle is scheduled to begin on <strong>{formatScheduledDate(battle.scheduledAt)}</strong>. You can preview both clips now; voting opens automatically when the countdown reaches zero.
          </p>
        </div>
      )}

      {battle.status === 'cancelled' && (
        <div className="cf-cut px-5 py-4 bg-[#241013] border border-[#FF4655]/60 flex items-center gap-3">
          <Ban className="w-5 h-5 text-[#FF6B78] shrink-0" />
          <p className="text-sm sm:text-base text-[#F5F5F5]">
            This battle has been cancelled. {battle.cancellationReason || 'Voting is disabled.'}
          </p>
        </div>
      )}

      {battle.status === 'completed' && battle.winnerSide && (
        <div
          className="cf-cut px-5 py-4 border flex flex-wrap items-center justify-between gap-4"
          style={{
            borderColor: battle.winnerSide === 'orange' ? '#FF5722' : '#00D9FF',
            background: battle.winnerSide === 'orange'
              ? 'linear-gradient(90deg, rgba(255,87,34,0.22), #111214)'
              : 'linear-gradient(90deg, rgba(0,217,255,0.22), #111214)',
          }}
        >
          <div className="flex items-center gap-3">
            <Crown className="w-6 h-6 text-[#FF8A00]" />
            <div>
              <p className="font-mono-tech text-xs uppercase text-[#F5F5F5]">Final Winner</p>
              <p className="font-display text-2xl sm:text-3xl text-[#F5F5F5]">
                {battle.winnerSide === 'orange' ? orangeUser.displayName : blueUser.displayName} won {battle.battleCode}
              </p>
            </div>
          </div>
          <Link
            to={`/tournaments?id=${battle.competitionId}`}
            className="min-h-[42px] px-4 flex items-center bg-[#17181B] border border-[#3F434F] text-sm font-heading font-semibold uppercase text-[#F5F5F5] hover:border-[#FF5722]"
          >
            View Bracket
          </Link>
        </div>
      )}

      {battle.status === 'draw' && (
        <div className="cf-cut px-5 py-4 bg-[#1E160C] border border-[#FF8A00] flex items-center gap-3">
          <ShieldAlert className="w-5 h-5 text-[#FFBA5A] shrink-0" />
          <p className="text-sm sm:text-base text-[#F5F5F5]">
            This battle ended in a tie ({battle.orangeVotes}–{battle.blueVotes}). Awaiting tie-break decision according to tournament rules.
          </p>
        </div>
      )}

      {/* Mobile Single-Player Comparison Switcher */}
      <div className="grid grid-cols-2 gap-2 xl:hidden">
        <button
          type="button"
          onClick={() => setMobileSide('orange')}
          className={`min-h-[44px] font-heading text-xs font-bold uppercase tracking-[0.08em] border cursor-pointer ${
            mobileSide === 'orange' ? 'bg-[#FF5722] border-[#FF5722] text-[#090909]' : 'bg-[#17181B] border-[#282A30] text-[#F5F5F5]'
          }`}
        >
          Orange: {orangeUser.displayName}
        </button>
        <button
          type="button"
          onClick={() => setMobileSide('blue')}
          className={`min-h-[44px] font-heading text-xs font-bold uppercase tracking-[0.08em] border cursor-pointer ${
            mobileSide === 'blue' ? 'bg-[#00D9FF] border-[#00D9FF] text-[#090909]' : 'bg-[#17181B] border-[#282A30] text-[#F5F5F5]'
          }`}
        >
          Blue: {blueUser.displayName}
        </button>
      </div>

      {/* ORANGE vs VS vs BLUE STAGE */}
      <div className="grid grid-cols-1 xl:grid-cols-[1fr_98px_1fr] gap-5 items-stretch">
        {/* TEAM ORANGE */}
        <article
          className={`${mobileSide === 'orange' ? 'flex' : 'hidden xl:flex'} cf-cut bg-[#111214] border-2 p-4 sm:p-5 flex-col gap-4 transition-colors ${
            pulseSide === 'orange' ? 'cf-pulse-orange border-[#FF8A00]' : votedSide === 'orange' ? 'border-[#FF5722]' : 'border-[#282A30]'
          }`}
        >
          <div className="flex items-center justify-between gap-3">
            <Link to={`/profile/${orangeUser.id}`} className="flex items-center gap-3 min-w-0">
              <Avatar profile={orangeUser} sizeClass="w-12 h-12" />
              <div className="min-w-0">
                <p className="font-heading text-base font-bold text-[#F5F5F5] truncate">{orangeUser.displayName}</p>
                <p className="font-mono-tech text-xs text-[#FF8A00]">@{orangeUser.username}</p>
              </div>
            </Link>
            {statusMeta.showPercentages ? (
              <div className="text-right shrink-0">
                <p className="font-display text-3xl sm:text-4xl text-[#FF5722] tabular-nums leading-none">{votes.orangePct}%</p>
                <p className="font-mono-tech text-xs text-[#B2B6C0] tabular-nums mt-0.5">{battle.orangeVotes.toLocaleString()} votes</p>
              </div>
            ) : (
              <span className="font-mono-tech text-xs text-[#B2B6C0]">No votes yet</span>
            )}
          </div>

          <BattleVideoPlayer
            clip={orangeClip}
            side="orange"
            activeSide={activePlayerSide}
            watched={state.watchedClipIds.includes(orangeClip.id)}
            onActivate={setActivePlayerSide}
            onWatched={markClipWatched}
            cinemaMode={cinemaMode}
          />

          <div className="flex-1">
            <h2 className="font-heading text-lg sm:text-xl font-bold text-[#F5F5F5]">{orangeClip.title}</h2>
            <p className="text-sm text-[#B2B6C0] mt-1 leading-relaxed">{orangeClip.description}</p>
          </div>

          <button
            type="button"
            disabled={!votingOpen || Boolean(votedSide)}
            onClick={() => handleVote('orange')}
            className={`min-h-[52px] w-full cf-cut-btn cf-streak-wrap font-heading text-sm sm:text-base font-bold uppercase tracking-[0.08em] flex items-center justify-center gap-2 transition-colors ${
              votedSide === 'orange'
                ? 'bg-[#FF5722]/20 border border-[#FF5722] text-[#FF8A00] cursor-default'
                : votingOpen && !votedSide
                ? 'bg-[#FF5722] hover:bg-[#FF8A00] text-[#090909] cursor-pointer'
                : 'bg-[#17181B] border border-[#282A30] text-[#B2B6C0] cursor-not-allowed'
            }`}
          >
            {votedSide === 'orange' ? (
              <><CheckCircle2 className="w-5 h-5" /> Your Vote: Team Orange</>
            ) : (
              <><Flame className="w-5 h-5" /> {votingOpen ? 'Vote Team Orange' : statusMeta.badgeLabel}</>
            )}
          </button>
        </article>

        {/* CENTER METALLIC VS */}
        <div className="hidden xl:flex flex-col items-center justify-center gap-3">
          <div className="w-[2px] flex-1 bg-gradient-to-b from-transparent via-[#3F434F] to-[#FF5722]" />
          <div className="cf-vs-pulse w-20 h-20 cf-cut bg-gradient-to-br from-[#351308] via-[#181A22] to-[#062a36] border-2 border-[#F5F5F5]/85 flex flex-col items-center justify-center shadow-[0_0_40px_rgba(255,87,34,0.22)]">
            <span className="font-display text-3xl text-[#F5F5F5] leading-none">VS</span>
            <span className="font-mono-tech text-[10px] tracking-[0.12em] text-[#B2B6C0] mt-0.5">{battle.battleCode}</span>
          </div>
          <div className="w-[2px] flex-1 bg-gradient-to-b from-[#00D9FF] via-[#3F434F] to-transparent" />
        </div>

        {/* TEAM BLUE */}
        <article
          className={`${mobileSide === 'blue' ? 'flex' : 'hidden xl:flex'} cf-cut bg-[#111214] border-2 p-4 sm:p-5 flex-col gap-4 transition-colors ${
            pulseSide === 'blue' ? 'cf-pulse-blue border-[#00D9FF]' : votedSide === 'blue' ? 'border-[#00D9FF]' : 'border-[#282A30]'
          }`}
        >
          <div className="flex items-center justify-between gap-3">
            <Link to={`/profile/${blueUser.id}`} className="flex items-center gap-3 min-w-0">
              <Avatar profile={blueUser} sizeClass="w-12 h-12" />
              <div className="min-w-0">
                <p className="font-heading text-base font-bold text-[#F5F5F5] truncate">{blueUser.displayName}</p>
                <p className="font-mono-tech text-xs text-[#00D9FF]">@{blueUser.username}</p>
              </div>
            </Link>
            {statusMeta.showPercentages ? (
              <div className="text-right shrink-0">
                <p className="font-display text-3xl sm:text-4xl text-[#00D9FF] tabular-nums leading-none">{votes.bluePct}%</p>
                <p className="font-mono-tech text-xs text-[#B2B6C0] tabular-nums mt-0.5">{battle.blueVotes.toLocaleString()} votes</p>
              </div>
            ) : (
              <span className="font-mono-tech text-xs text-[#B2B6C0]">No votes yet</span>
            )}
          </div>

          <BattleVideoPlayer
            clip={blueClip}
            side="blue"
            activeSide={activePlayerSide}
            watched={state.watchedClipIds.includes(blueClip.id)}
            onActivate={setActivePlayerSide}
            onWatched={markClipWatched}
            cinemaMode={cinemaMode}
          />

          <div className="flex-1">
            <h2 className="font-heading text-lg sm:text-xl font-bold text-[#F5F5F5]">{blueClip.title}</h2>
            <p className="text-sm text-[#B2B6C0] mt-1 leading-relaxed">{blueClip.description}</p>
          </div>

          <button
            type="button"
            disabled={!votingOpen || Boolean(votedSide)}
            onClick={() => handleVote('blue')}
            className={`min-h-[52px] w-full cf-cut-btn cf-streak-wrap font-heading text-sm sm:text-base font-bold uppercase tracking-[0.08em] flex items-center justify-center gap-2 transition-colors ${
              votedSide === 'blue'
                ? 'bg-[#00D9FF]/20 border border-[#00D9FF] text-[#00D9FF] cursor-default'
                : votingOpen && !votedSide
                ? 'bg-[#00D9FF] hover:bg-[#66e7ff] text-[#090909] cursor-pointer'
                : 'bg-[#17181B] border border-[#282A30] text-[#B2B6C0] cursor-not-allowed'
            }`}
          >
            {votedSide === 'blue' ? (
              <><CheckCircle2 className="w-5 h-5" /> Your Vote: Team Blue</>
            ) : (
              <><Snowflake className="w-5 h-5" /> {votingOpen ? 'Vote Team Blue' : statusMeta.badgeLabel}</>
            )}
          </button>
        </article>
      </div>

      {/* LIVE VOTE DISTRIBUTION BAR */}
      <section className="cf-cut bg-[#111214] border border-[#282A30] p-5 flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
          {statusMeta.showPercentages && votes.total > 0 ? (
            <>
              <span className="font-mono-tech text-[#FF8A00] tabular-nums">
                Team Orange {votes.orangePct}% ({battle.orangeVotes.toLocaleString()})
              </span>
              <span className="font-heading font-semibold text-[#F5F5F5] tabular-nums">
                {votes.total.toLocaleString()} votes · One vote per participant
              </span>
              <span className="font-mono-tech text-[#00D9FF] tabular-nums">
                ({battle.blueVotes.toLocaleString()}) {votes.bluePct}% Team Blue
              </span>
            </>
          ) : (
            <span className="font-heading text-[#B2B6C0]">{statusMeta.summaryText}</span>
          )}
        </div>

        {statusMeta.showPercentages && votes.total > 0 ? (
          <div className="relative h-5 w-full bg-[#17181B] overflow-hidden flex border border-[#282A30]">
            <div className="h-full bg-gradient-to-r from-[#FF5722] to-[#FF8A00] transition-all duration-500 ease-out" style={{ width: `${votes.orangePct}%` }} />
            <div className="h-full bg-gradient-to-r from-[#00A8CC] to-[#00D9FF] transition-all duration-500 ease-out" style={{ width: `${votes.bluePct}%` }} />
            <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[2px] bg-[#090909]/80" />
          </div>
        ) : (
          <div className="h-3 w-full bg-[#17181B] border border-[#282A30]" />
        )}

        <p className="text-sm text-[#B2B6C0]">
          {votedSide
            ? 'Your vote has been recorded. Voting closes when the countdown reaches zero.'
            : 'Playing one clip automatically pauses the other. Demo mode uses sample competition data.'}
        </p>
      </section>

      {/* Organizer Controls — Strictly hidden from Viewers */}
      {canModerate && battle.status !== 'completed' && battle.status !== 'cancelled' && (
        <div className="bg-[#111214] border border-[#3F434F] p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 font-heading text-sm font-semibold uppercase tracking-[0.06em] text-[#FFBA5A]">
            <ShieldAlert className="w-4 h-4" />
            <span>Organizer Controls</span>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => handleCloseBattle()}
              className="min-h-[40px] px-4 bg-[#17181B] border border-[#42FF87]/60 text-[#42FF87] hover:bg-[#42FF87]/15 font-heading text-xs font-bold uppercase cursor-pointer"
            >
              Close &amp; Crown Leader
            </button>
            <button
              type="button"
              onClick={() => handleCloseBattle('orange')}
              className="min-h-[40px] px-4 bg-[#17181B] border border-[#FF5722]/60 text-[#FF8A00] hover:bg-[#FF5722]/15 font-heading text-xs font-bold uppercase cursor-pointer"
            >
              Award Orange
            </button>
            <button
              type="button"
              onClick={() => handleCloseBattle('blue')}
              className="min-h-[40px] px-4 bg-[#17181B] border border-[#00D9FF]/60 text-[#00D9FF] hover:bg-[#00D9FF]/15 font-heading text-xs font-bold uppercase cursor-pointer"
            >
              Award Blue
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
