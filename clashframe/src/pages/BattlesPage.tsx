import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Flame, Swords } from 'lucide-react';
import { useArena } from '../context/ArenaContext';

const STATUS_TABS = ['all', 'active', 'scheduled', 'completed'] as const;

export function BattlesPage() {
  const { state, getClip, getProfile } = useArena();
  const [filter, setFilter] = useState<(typeof STATUS_TABS)[number]>('all');

  const battles = state.battles.filter((b) => filter === 'all' || b.status === filter);

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col gap-8">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#282A30] pb-6">
        <div>
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#FF5722]">
            Head-to-Head Voting
          </p>
          <h1 className="font-display text-4xl sm:text-6xl text-[#F5F5F5] mt-1">Battle Arena</h1>
        </div>
        <div className="flex flex-wrap gap-2">
          {STATUS_TABS.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setFilter(t)}
              className={`min-h-[40px] px-4 font-mono-tech text-[11px] uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
                filter === t
                  ? 'bg-[#FF5722] text-[#090909] border-[#FF5722] font-bold'
                  : 'bg-[#17181B] text-[#94979E] border-[#282A30] hover:text-[#F5F5F5]'
              }`}
            >
              {t}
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
          const total = b.orangeVotes + b.blueVotes;
          const orangePct = total > 0 ? Math.round((b.orangeVotes / total) * 100) : 50;

          return (
            <Link
              key={b.id}
              to={`/battles/${b.id}`}
              className="group cf-cut bg-[#111214] border border-[#282A30] hover:border-[#FF5722] transition-colors overflow-hidden flex flex-col"
            >
              <div className="flex items-center justify-between px-4 py-2.5 bg-[#17181B] border-b border-[#282A30]">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono-tech text-xs text-[#FF8A00] font-semibold">{b.battleCode}</span>
                  <span className="text-xs text-[#94979E]">{b.roundLabel}</span>
                </div>
                <span
                  className={`inline-flex items-center gap-1 font-mono-tech text-[10px] uppercase tracking-[0.14em] px-2 py-0.5 ${
                    b.status === 'active'
                      ? 'bg-[#42FF87]/15 text-[#42FF87]'
                      : b.status === 'completed'
                      ? 'bg-[#282A30] text-[#F5F5F5]'
                      : 'bg-[#00D9FF]/15 text-[#00D9FF]'
                  }`}
                >
                  {b.status === 'active' && <Flame className="w-3 h-3" />}
                  {b.status}
                </span>
              </div>

              <div className="grid grid-cols-2 relative">
                <div className="aspect-video relative bg-black overflow-hidden">
                  <img src={oClip?.posterUrl} alt={oClip?.title} className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />
                  <div className="absolute bottom-2.5 left-3 right-3">
                    <p className="font-mono-tech text-[10px] text-[#FF8A00]">@{oUser?.username}</p>
                    <p className="font-heading text-xs sm:text-sm font-bold text-[#F5F5F5] truncate">{oClip?.title}</p>
                  </div>
                </div>
                <div className="aspect-video relative bg-black overflow-hidden border-l border-[#282A30]">
                  <img src={bClip?.posterUrl} alt={bClip?.title} className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />
                  <div className="absolute bottom-2.5 left-3 right-3">
                    <p className="font-mono-tech text-[10px] text-[#00D9FF]">@{bUser?.username}</p>
                    <p className="font-heading text-xs sm:text-sm font-bold text-[#F5F5F5] truncate">{bClip?.title}</p>
                  </div>
                </div>
                <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-[#090909] border border-[#F5F5F5]/80 flex items-center justify-center font-display text-base">
                  VS
                </span>
              </div>

              <div className="h-2 w-full flex bg-[#17181B]">
                <div className="h-full bg-[#FF5722]" style={{ width: `${orangePct}%` }} />
                <div className="h-full bg-[#00D9FF]" style={{ width: `${100 - orangePct}%` }} />
              </div>

              <div className="px-4 py-3 flex items-center justify-between text-xs">
                <span className="font-mono-tech text-[#94979E] tabular-nums">
                  {total.toLocaleString()} total votes ({orangePct}% / {100 - orangePct}%)
                </span>
                <span className="inline-flex items-center gap-1 font-heading font-semibold uppercase tracking-[0.12em] text-[#FF5722]">
                  {b.status === 'active' ? 'Vote Now' : 'View Result'}
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          );
        })}
      </div>

      {battles.length === 0 && (
        <div className="py-16 text-center border border-[#282A30] bg-[#111214]">
          <Swords className="w-8 h-8 text-[#94979E] mx-auto mb-3" />
          <p className="text-sm text-[#94979E]">No battles match this filter.</p>
        </div>
      )}
    </div>
  );
}
