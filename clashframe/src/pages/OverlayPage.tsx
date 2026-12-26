import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Crown } from 'lucide-react';
import { useArena } from '../context/ArenaContext';
import { getBattleStatusMeta, getVotePercentages } from '../lib/battleStatus';

/**
 * Standalone public read-only OBS Browser Source overlay (/overlay/:competitionId).
 * Zero admin controls, transparent canvas, synchronized live with arena updates.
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
    testWinnerPreview: false,
  };

  const meta = battle ? getBattleStatusMeta(battle) : null;

  useEffect(() => {
    document.body.classList.add('obs-transparent');
    return () => document.body.classList.remove('obs-transparent');
  }, []);

  useEffect(() => {
    const targetIso = meta?.targetIso ?? battle?.endsAt;
    if (!targetIso) return undefined;
    const tick = () => {
      const diff = new Date(targetIso).getTime() - Date.now();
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
  }, [meta?.targetIso, battle?.endsAt]);

  if (!battle || !comp || !meta) return null;

  const orangeUser = getProfile(battle.orangeCreatorId);
  const blueUser = getProfile(battle.blueCreatorId);
  const votes = getVotePercentages(battle.orangeVotes, battle.blueVotes);
  const effectiveLayout = cfg.testWinnerPreview ? 'winner' : cfg.layoutMode;
  const winner =
    battle.winnerSide === 'orange'
      ? orangeUser
      : battle.winnerSide === 'blue'
      ? blueUser
      : votes.orangePct >= votes.bluePct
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
        {effectiveLayout === 'bottom_bar' && (
          <div className="cf-cut bg-[#090909]/92 border border-[#3F434F] shadow-2xl overflow-hidden">
            <div className="px-5 py-3 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-2.5 h-9 shrink-0" style={{ backgroundColor: cfg.orangeColor }} />
                <div className="min-w-0">
                  <p className={`${fontClass} text-xl sm:text-2xl text-[#F5F5F5] leading-none truncate`}>
                    {orangeUser?.displayName ?? 'Team Orange'}
                  </p>
                  {cfg.showCounts && (
                    <p className="font-mono-tech text-xs tabular-nums mt-1" style={{ color: cfg.orangeColor }}>
                      {meta.showPercentages && votes.total > 0 ? `${votes.orangePct}% · ${battle.orangeVotes.toLocaleString()}` : 'No votes yet'}
                    </p>
                  )}
                </div>
              </div>

              <div className="text-center shrink-0 px-3">
                {cfg.showBranding && (
                  <p className="font-mono-tech text-[10px] tracking-[0.18em] text-[#B2B6C0] uppercase">
                    CLASHFRAME · {battle.battleCode}
                  </p>
                )}
                {cfg.showRound && (
                  <p className="font-heading text-xs font-bold uppercase text-[#F5F5F5]">{battle.roundLabel}</p>
                )}
                {cfg.showTimer && (
                  <p className="font-mono-tech text-sm font-bold text-[#00D9FF] tabular-nums">
                    {battle.status === 'completed' ? 'FINAL' : battle.status === 'cancelled' ? 'CANCELLED' : countdown}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-3 min-w-0 text-right">
                <div className="min-w-0">
                  <p className={`${fontClass} text-xl sm:text-2xl text-[#F5F5F5] leading-none truncate`}>
                    {blueUser?.displayName ?? 'Team Blue'}
                  </p>
                  {cfg.showCounts && (
                    <p className="font-mono-tech text-xs tabular-nums mt-1" style={{ color: cfg.blueColor }}>
                      {meta.showPercentages && votes.total > 0 ? `${battle.blueVotes.toLocaleString()} · ${votes.bluePct}%` : 'No votes yet'}
                    </p>
                  )}
                </div>
                <span className="w-2.5 h-9 shrink-0" style={{ backgroundColor: cfg.blueColor }} />
              </div>
            </div>
            {meta.showPercentages && votes.total > 0 ? (
              <div className="h-2.5 w-full flex bg-[#17181B]">
                <div className="h-full transition-all duration-500" style={{ width: `${votes.orangePct}%`, backgroundColor: cfg.orangeColor }} />
                <div className="h-full transition-all duration-500" style={{ width: `${votes.bluePct}%`, backgroundColor: cfg.blueColor }} />
              </div>
            ) : (
              <div className="h-2 w-full bg-[#22252D]" />
            )}
          </div>
        )}

        {effectiveLayout === 'full_battle' && (
          <div className="cf-cut bg-[#090909]/92 border-2 border-[#3F434F] p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <span className="font-mono-tech text-xs tracking-[0.16em] uppercase text-[#F5F5F5]">
                {comp.title} · {battle.battleCode}
              </span>
              {cfg.showTimer && (
                <span className="font-mono-tech text-lg font-bold text-[#FF8A00] tabular-nums">{countdown}</span>
              )}
            </div>
            <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-6">
              <div>
                <p className={`${fontClass} text-3xl sm:text-4xl text-[#F5F5F5]`}>{orangeUser?.displayName}</p>
                <p className="font-display text-4xl sm:text-5xl tabular-nums mt-1" style={{ color: cfg.orangeColor }}>
                  {meta.showPercentages && votes.total > 0 ? `${votes.orangePct}%` : '—'}
                </p>
              </div>
              <span className="font-display text-3xl sm:text-4xl text-[#F5F5F5] px-4 py-2 border border-[#3F434F] bg-[#17181B]">VS</span>
              <div className="text-right">
                <p className={`${fontClass} text-3xl sm:text-4xl text-[#F5F5F5]`}>{blueUser?.displayName}</p>
                <p className="font-display text-4xl sm:text-5xl tabular-nums mt-1" style={{ color: cfg.blueColor }}>
                  {meta.showPercentages && votes.total > 0 ? `${votes.bluePct}%` : '—'}
                </p>
              </div>
            </div>
            {meta.showPercentages && votes.total > 0 && (
              <div className="h-4 w-full flex mt-5 bg-[#17181B]">
                <div className="h-full transition-all duration-500" style={{ width: `${votes.orangePct}%`, backgroundColor: cfg.orangeColor }} />
                <div className="h-full transition-all duration-500" style={{ width: `${votes.bluePct}%`, backgroundColor: cfg.blueColor }} />
              </div>
            )}
          </div>
        )}

        {effectiveLayout === 'floating_scoreboard' && (
          <div className="inline-flex items-center gap-4 cf-cut-sm bg-[#090909]/92 border border-[#3F434F] px-5 py-3 shadow-2xl mx-auto">
            <span className={`${fontClass} text-lg text-[#F5F5F5]`}>{orangeUser?.displayName}</span>
            <span className="font-mono-tech text-xl font-bold tabular-nums" style={{ color: cfg.orangeColor }}>
              {meta.showPercentages && votes.total > 0 ? `${votes.orangePct}%` : '—'}
            </span>
            <span className="font-mono-tech text-xs px-2 py-0.5 bg-[#17181B] text-[#B2B6C0]">{countdown}</span>
            <span className="font-mono-tech text-xl font-bold tabular-nums" style={{ color: cfg.blueColor }}>
              {meta.showPercentages && votes.total > 0 ? `${votes.bluePct}%` : '—'}
            </span>
            <span className={`${fontClass} text-lg text-[#F5F5F5]`}>{blueUser?.displayName}</span>
          </div>
        )}

        {effectiveLayout === 'winner' && (
          <div className="cf-cut bg-gradient-to-r from-[#241008]/95 via-[#090909]/95 to-[#06222c]/95 border-2 border-[#FF8A00] px-8 py-6 text-center shadow-2xl">
            <Crown className="w-8 h-8 text-[#FF8A00] mx-auto mb-2" />
            <p className="font-mono-tech text-xs tracking-[0.22em] uppercase text-[#00D9FF]">
              {comp.title} · {cfg.testWinnerPreview ? 'Winner Preview' : 'Winner Confirmed'}
            </p>
            <p className={`${fontClass} text-4xl sm:text-5xl text-[#F5F5F5] mt-1`}>
              {winner?.displayName ?? 'Champion'}
            </p>
            <p className="font-mono-tech text-sm text-[#B2B6C0] mt-2 tabular-nums">
              {battle.battleCode} · {votes.total.toLocaleString()} Total Votes
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
