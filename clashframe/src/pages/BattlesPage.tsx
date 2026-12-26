import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowUpRight, Flame, Swords } from 'lucide-react';
import { useArena } from '../context/ArenaContext';
import { formatScheduledDate, getBattleStatusMeta, getVotePercentages } from '../lib/battleStatus';

const STATUS_TABS = [
  { id: 'all', label: 'All' },
  { id: 'active', label: 'Live' },
  { id: 'scheduled', label: 'Scheduled' },
  { id: 'completed', label: 'Completed' },
  { id: 'draw', label: 'Overtime' },
  { id: 'cancelled', label: 'Cancelled' },
] as const;

export function BattlesPage() {
  const { state, getClip, getProfile } = useArena();
  const [params, setParams] = useSearchParams();
  const initial = (params.get('filter') ?? 'all') as (typeof STATUS_TABS)[number]['id'];
  const [filter, setFilter] = useState<(typeof STATUS_TABS)[number]['id']>(
    STATUS_TABS.some((t) => t.id === initial) ? initial : 'all'
  );

  useEffect(() => {
    const q = params.get('filter');
    if (q && STATUS_TABS.some((t) => t.id === q)) setFilter(q as typeof filter);
  }, [params]);

  const battles = state.battles.filter((b) => filter === 'all' || b.status === filter);

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col gap-8">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#282A30] pb-6">
        <div>
          <p className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#FF8A00]">Head-to-Head Voting</p>
          <h1 className="font-display text-4xl sm:text-6xl text-[#F5F5F5] mt-1">Battles</h1>
        </div>
        <div className="flex flex-wrap gap-2">
          {STATUS_TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                setFilter(t.id);
                setParams(t.id === 'all' ? {} : { filter: t.id });
              }}
              className={`min-h-[40px] px-4 font-heading text-xs font-semibold uppercase tracking-[0.08em] border transition-colors cursor-pointer ${
                filter === t.id
                  ? 'bg-[#FF5722] text-[#090909] border-[#FF5722] font-bold'
                  : 'bg-[#17181B] text-[#B2B6C0] border-[#282A30] hover:text-[#F5F5F5]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {battles.map((b) => {
          const oClip = getClip(b.orangeClipId);
          const bClip = getClip(b.blueClipId);
          const oUser = getProfile(b.orangeCreatorId);
          const bUser = getProfile(b.blueCreatorId);
          const meta = getBattleStatusMeta(b);
          const votes = getVotePercentages(b.orangeVotes, b.blueVotes);

          return (
            <Link
              key={b.id}
              to={`/battles/${b.id}`}
              className="group cf-cut bg-[#111214] border border-[#282A30] hover:border-[#FF5722] transition-colors overflow-hidden flex flex-col"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 bg-[#17181B] border-b border-[#282A30]">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono-tech text-xs text-[#FF8A00] font-semibold">{b.battleCode}</span>
                  <span className="text-sm text-[#F5F5F5] font-medium">{b.roundLabel}</span>
                  <span className="hidden sm:inline text-xs text-[#B2B6C0]">· {b.category}</span>
                </div>
                <span className={`inline-flex items-center gap-1 font-mono-tech text-xs px-2.5 py-0.5 border ${meta.toneClass}`}>
                  {b.status === 'active' && <Flame className="w-3.5 h-3.5" />}
                  {meta.badgeLabel}
                </span>
              </div>

              <div className="grid grid-cols-2 relative">
                <div className="aspect-video relative bg-black overflow-hidden">
                  <img src={oClip?.posterUrl} alt={oClip?.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/88 via-transparent to-transparent" />
                  <div className="absolute bottom-2.5 left-3 right-3">
                    <p className="font-mono-tech text-xs text-[#FF8A00]">{oUser?.displayName}</p>
                    <p className="font-heading text-sm font-bold text-[#F5F5F5] truncate">{oClip?.title}</p>
                  </div>
                </div>
                <div className="aspect-video relative bg-black overflow-hidden border-l border-[#282A30]">
                  <img src={bClip?.posterUrl} alt={bClip?.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/88 via-transparent to-transparent" />
                  <div className="absolute bottom-2.5 left-3 right-3">
                    <p className="font-mono-tech text-xs text-[#00D9FF]">{bUser?.displayName}</p>
                    <p className="font-heading text-sm font-bold text-[#F5F5F5] truncate">{bClip?.title}</p>
                  </div>
                </div>
                <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-[#090909] border border-[#F5F5F5]/80 flex items-center justify-center font-display text-base">
                  VS
                </span>
              </div>

              {/* Honest split bar — never show fake 50/50 on scheduled/cancelled battles */}
              {meta.showPercentages && votes.total > 0 ? (
                <div className="h-2 w-full flex bg-[#17181B]">
                  <div className="h-full bg-[#FF5722]" style={{ width: `${votes.orangePct}%` }} />
                  <div className="h-full bg-[#00D9FF]" style={{ width: `${votes.bluePct}%` }} />
                </div>
              ) : (
                <div className="h-1.5 w-full bg-[#22252D]" />
              )}

              <div className="px-4 py-3.5 flex flex-wrap items-center justify-between gap-2 text-sm">
                <span className="text-[#B2B6C0] tabular-nums">
                  {b.status === 'scheduled'
                    ? `Starts ${formatScheduledDate(b.scheduledAt)} · No votes yet`
                    : meta.showPercentages
                    ? `${meta.summaryText} (${votes.orangePct}% / ${votes.bluePct}%)`
                    : meta.summaryText}
                </span>
                <span className="inline-flex items-center gap-1 font-heading font-bold uppercase tracking-[0.06em] text-[#FF8A00]">
                  {meta.ctaLabel}
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          );
        })}
      </div>

      {battles.length === 0 && (
        <div className="py-16 text-center border border-[#282A30] bg-[#111214]">
          <Swords className="w-8 h-8 text-[#B2B6C0] mx-auto mb-3" />
          <p className="text-base text-[#B2B6C0]">No battles currently match this status.</p>
        </div>
      )}
    </div>
  );
}
