import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Crown } from 'lucide-react';
import { useArena } from '../context/ArenaContext';

/**
 * Standalone public read-only OBS Browser Source overlay route (/overlay/:competitionId).
 * Transparent background (`body.obs-transparent`), zero private/admin controls,
 * real-time synchronized via BroadcastChannel (Demo Mode) and Supabase Realtime (Connected Mode).
 */
export function OverlayPage() {
  const { competitionId } = useParams();
  const { state, getCompetition, getProfile } = useArena();
  const [countdown, setCountdown] = useState('--:--');

  const comp = getCompetition(competitionId) ?? state.competitions[0];
  const battle =
    state.battles.find((b) => b.competitionId === comp?.id && b.status === 'active') ??
    state.battles.find((b) => b.competitionId === comp?.id) ??
    state.battles[0];

  const cfg = (comp && state.overlaySettings[comp.id]) || {
    competitionId: comp?.id ?? 'default',
    layoutMode: 'bottom_bar' as const,
    orangeColor: '#FF5722',
    blueColor: '#00D9FF',
    position: 'bottom' as const,
    scale: 1,
    opacity: 0.94,
    fontStyle: 'anton' as const,
    showTimer: true,
    showRound: true,
    showBranding: true,
    showCounts: true,
    canvasResolution: '1920x1080' as const,
  };

  useEffect(() => {
    document.body.classList.add('obs-transparent');
    return () => document.body.classList.remove('obs-transparent');
  }, []);

  useEffect(() => {
    if (!battle?.endsAt) return undefined;
    const tick = () => {
      const diff = new Date(battle.endsAt).getTime() - Date.now();
      if (diff <= 0) {
        setCountdown('00:00');
        return;
      }
      const m = Math.floor(diff / 60_000);
      const s = Math.floor((diff % 60_000) / 1000);
      setCountdown(`${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`);
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [battle?.endsAt]);

  if (!battle || !comp) return null;

  const orangeUser = getProfile(battle.orangeCreatorId);
  const blueUser = getProfile(battle.blueCreatorId);
  const total = battle.orangeVotes + battle.blueVotes;
  const orangePct = total > 0 ? Math.round((battle.orangeVotes / total) * 100) : 50;
  const bluePct = 100 - orangePct;
  const winner =
    battle.winnerSide === 'orange'
      ? orangeUser
      : battle.winnerSide === 'blue'
      ? blueUser
      : orangePct >= bluePct
      ? orangeUser
      : blueUser;

  const alignClass = cfg.position === 'top' ? 'items-start pt-6' : 'items-end pb-6';
  const fontClass = cfg.fontStyle === 'mono' ? 'font-mono-tech' : cfg.fontStyle === 'grotesk' ? 'font-heading' : 'font-display';

  return (
    <div
      className={`min-h-screen w-full flex justify-center px-6 ${alignClass} bg-transparent select-none pointer-events-none`}
      data-canvas={cfg.canvasResolution}
    >
      <div
        className="w-full max-w-[1040px] origin-center transition-all"
        style={{ transform: `scale(${cfg.scale})`, opacity: cfg.opacity }}
      >
        {/* 01: MINIMAL BOTTOM BAR */}
        {cfg.layoutMode === 'bottom_bar' && (
          <div className="cf-cut bg-[#090909]/92 border border-[#393C46] shadow-2xl overflow-hidden">
            <div className="px-5 py-3 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-2.5 h-8 shrink-0" style={{ backgroundColor: cfg.orangeColor }} />
                <div className="min-w-0">
                  <p className={`${fontClass} text-xl sm:text-2xl text-[#F5F5F5] leading-none truncate`}>
                    {orangeUser?.displayName ?? 'Orange'}
                  </p>
                  {cfg.showCounts && (
                    <p className="font-mono-tech text-xs tabular-nums mt-0.5" style={{ color: cfg.orangeColor }}>
                      {orangePct}% · {battle.orangeVotes.toLocaleString()}
                    </p>
                  )}
                </div>
              </div>

              <div className="text-center shrink-0 px-3">
                {cfg.showBranding && (
                  <p className="font-mono-tech text-[9.5px] tracking-[0.22em] text-[#94979E] uppercase">
                    CLASHFRAME · {battle.battleCode}
                  </p>
                )}
                {cfg.showRound && (
                  <p className="font-heading text-xs font-bold uppercase text-[#F5F5F5]">{battle.roundLabel}</p>
                )}
                {cfg.showTimer && (
                  <p className="font-mono-tech text-sm font-bold text-[#00D9FF] tabular-nums">{countdown}</p>
                )}
              </div>

              <div className="flex items-center gap-3 min-w-0 text-right">
                <div className="min-w-0">
                  <p className={`${fontClass} text-xl sm:text-2xl text-[#F5F5F5] leading-none truncate`}>
                    {blueUser?.displayName ?? 'Blue'}
                  </p>
                  {cfg.showCounts && (
                    <p className="font-mono-tech text-xs tabular-nums mt-0.5" style={{ color: cfg.blueColor }}>
                      {battle.blueVotes.toLocaleString()} · {bluePct}%
                    </p>
                  )}
                </div>
                <span className="w-2.5 h-8 shrink-0" style={{ backgroundColor: cfg.blueColor }} />
              </div>
            </div>
            <div className="h-2.5 w-full flex bg-[#17181B]">
              <div className="h-full transition-all duration-500" style={{ width: `${orangePct}%`, backgroundColor: cfg.orangeColor }} />
              <div className="h-full transition-all duration-500" style={{ width: `${bluePct}%`, backgroundColor: cfg.blueColor }} />
            </div>
          </div>
        )}

        {/* 02: FULL BATTLE OVERLAY */}
        {cfg.layoutMode === 'full_battle' && (
          <div className="cf-cut bg-[#090909]/92 border-2 border-[#393C46] p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <span className="font-mono-tech text-xs tracking-[0.2em] uppercase text-[#F5F5F5]">
                {comp.title} · {battle.battleCode}
              </span>
              {cfg.showTimer && (
                <span className="font-mono-tech text-lg font-bold text-[#FF8A00] tabular-nums">{countdown}</span>
              )}
            </div>
            <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-6">
              <div>
                <p className={`${fontClass} text-4xl text-[#F5F5F5]`}>{orangeUser?.displayName}</p>
                <p className="font-display text-5xl tabular-nums mt-1" style={{ color: cfg.orangeColor }}>
                  {orangePct}%
                </p>
              </div>
              <span className="font-display text-4xl text-[#F5F5F5] px-4 py-2 border border-[#393C46] bg-[#17181B]">VS</span>
              <div className="text-right">
                <p className={`${fontClass} text-4xl text-[#F5F5F5]`}>{blueUser?.displayName}</p>
                <p className="font-display text-5xl tabular-nums mt-1" style={{ color: cfg.blueColor }}>
                  {bluePct}%
                </p>
              </div>
            </div>
            <div className="h-4 w-full flex mt-5 bg-[#17181B]">
              <div className="h-full transition-all duration-500" style={{ width: `${orangePct}%`, backgroundColor: cfg.orangeColor }} />
              <div className="h-full transition-all duration-500" style={{ width: `${bluePct}%`, backgroundColor: cfg.blueColor }} />
            </div>
          </div>
        )}

        {/* 03: FLOATING SCOREBOARD */}
        {cfg.layoutMode === 'floating_scoreboard' && (
          <div className="inline-flex items-center gap-4 cf-cut-sm bg-[#090909]/92 border border-[#393C46] px-5 py-3 shadow-2xl mx-auto">
            <span className={`${fontClass} text-lg text-[#F5F5F5]`}>@{orangeUser?.username}</span>
            <span className="font-mono-tech text-xl font-bold tabular-nums" style={{ color: cfg.orangeColor }}>{orangePct}%</span>
            <span className="font-mono-tech text-xs px-2 py-0.5 bg-[#17181B] text-[#94979E]">{countdown}</span>
            <span className="font-mono-tech text-xl font-bold tabular-nums" style={{ color: cfg.blueColor }}>{bluePct}%</span>
            <span className={`${fontClass} text-lg text-[#F5F5F5]`}>@{blueUser?.username}</span>
          </div>
        )}

        {/* 04: WINNER ANNOUNCEMENT */}
        {cfg.layoutMode === 'winner' && (
          <div className="cf-cut bg-gradient-to-r from-[#241008]/95 via-[#090909]/95 to-[#06222c]/95 border-2 border-[#FF8A00] px-8 py-6 text-center shadow-2xl">
            <Crown className="w-8 h-8 text-[#FF8A00] mx-auto mb-2" />
            <p className="font-mono-tech text-xs tracking-[0.26em] uppercase text-[#00D9FF]">
              {comp.title} · Winner Locked
            </p>
            <p className={`${fontClass} text-5xl text-[#F5F5F5] mt-1`}>
              {winner?.displayName ?? 'Champion'}
            </p>
            <p className="font-mono-tech text-sm text-[#94979E] mt-2 tabular-nums">
              {battle.battleCode} · {total.toLocaleString()} Total Votes
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
