import { useMemo, useState } from 'react';
import { Coins, Search, Ticket, Trophy } from 'lucide-react';
import type { RaffleItem } from '../data/mockData';

interface RafflesViewProps {
  raffles: RaffleItem[];
  userEntries: Record<string, number>;
  userPoints: number | null;
  onEnterRaffle: (raffle: RaffleItem) => void;
  onRequireLogin: () => void;
}

export function RafflesView({
  raffles,
  userEntries,
  userPoints,
  onEnterRaffle,
  onRequireLogin,
}: RafflesViewProps) {
  const [tab, setTab] = useState<'Ongoing' | 'Ended'>('Ongoing');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return raffles.filter((r) => {
      if (r.status !== tab) return false;
      if (q && !r.title.toLowerCase().includes(q) && !r.prizeValue.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [raffles, tab, search]);

  return (
    <div className="space-y-12">
      {/* Header */}
      <div className="text-center max-w-[680px] mx-auto pt-4">
        <h1 className="font-display text-[52px] sm:text-[62px] leading-none text-white tracking-[0.05em]">
          RAFFLES
        </h1>
        <div className="w-16 h-[3px] rounded-full ls-grad-brand mx-auto my-3" />
        <p className="text-sm sm:text-[15px] text-white/65">
          Enter weekly community giveaways using free stream points. Winners are drawn transparently live on broadcast.
        </p>
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-[460px]">
          <Search className="w-4 h-4 text-white/45 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            id="raffles-search"
            name="raffles-search"
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search raffles..."
            className="w-full h-11 pl-10 pr-4 rounded-xl bg-[#0a0a0a]/85 border border-white/10 focus:border-[#7c3aed] focus:outline-none text-sm text-white placeholder:text-white/40"
          />
        </div>

        <div className="inline-flex p-1 rounded-xl bg-[#0a0a0a]/90 border border-white/10 self-start sm:self-auto">
          {(['Ongoing', 'Ended'] as const).map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setTab(status)}
              className={`px-5 py-2 rounded-lg text-xs font-bold uppercase tracking-[0.1em] transition-all cursor-pointer ${
                tab === status
                  ? 'bg-[#8c0a52] text-white shadow-[0_0_16px_rgba(140,10,82,0.5)]'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* 4-Column Raffle Cards */}
      {filtered.length === 0 ? (
        <div className="ls-card p-12 text-center text-white/60 text-sm">
          No {tab.toLowerCase()} raffles match your search.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filtered.map((raffle) => {
            const pct = Math.min(
              100,
              Math.round((raffle.totalEntries / raffle.maxEntries) * 100),
            );
            const myCount = userEntries[raffle.id] ?? 0;
            const isEnded = raffle.status === 'Ended';

            return (
              <div
                key={raffle.id}
                className="ls-card flex flex-col justify-between group hover:-translate-y-0.5"
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden bg-black">
                    <img
                      src={raffle.image}
                      alt={raffle.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-black/35" />
                    <span
                      className={`absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded text-[10.5px] font-bold uppercase tracking-[0.08em] text-white ${
                        isEnded ? 'bg-[#8c0a52]' : 'bg-[#7c3aed]'
                      }`}
                    >
                      {raffle.status}
                    </span>
                    {myCount > 0 && (
                      <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded bg-[#0082c3] text-[10.5px] font-bold uppercase tracking-[0.08em] text-white">
                        {myCount} TICKET{myCount > 1 ? 'S' : ''}
                      </span>
                    )}
                  </div>

                  <div className="p-4">
                    <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#ff6cb7] mb-1">
                      {raffle.prizeValue}
                    </p>
                    <h2 className="font-display text-[22px] leading-[1.08] text-white tracking-[0.04em]">
                      {raffle.title}
                    </h2>

                    {/* Entries progress */}
                    <div className="mt-3.5">
                      <div className="flex items-center justify-between text-[11px] text-white/60 mb-1.5 tabular-nums">
                        <span>
                          {raffle.totalEntries} / {raffle.maxEntries} entries
                        </span>
                        <span>{raffle.endsLabel}</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                        <div
                          className="h-full rounded-full ls-grad-brand transition-all duration-300"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Lower split-tone chamber */}
                <div
                  className={`${
                    isEnded ? 'ls-card-band-magenta' : 'ls-card-band-violet'
                  } p-4 space-y-3`}
                >
                  <div className="rounded-lg bg-black/60 border border-white/[0.08] px-3 py-2 flex items-center justify-between">
                    <span className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-white/50">
                      {isEnded ? 'WINNER' : 'TICKET COST'}
                    </span>
                    {isEnded ? (
                      <span className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#f6c453]">
                        <Trophy className="w-3.5 h-3.5" />
                        {raffle.winner}
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-[15px] font-black tabular-nums text-[#00a6f4]">
                        <Coins className="w-4 h-4 text-[#0082c3]" />
                        {raffle.ticketCost.toLocaleString()}
                      </span>
                    )}
                  </div>

                  {isEnded ? (
                    <div className="w-full py-2.5 rounded-lg bg-black/45 border border-white/10 text-center text-xs font-bold uppercase tracking-[0.1em] text-white/60">
                      DRAW COMPLETED
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        if (userPoints === null) {
                          onRequireLogin();
                          return;
                        }
                        onEnterRaffle(raffle);
                      }}
                      className="w-full py-2.5 rounded-lg bg-[#7c3aed] hover:bg-[#6d28d9] text-white text-xs font-bold uppercase tracking-[0.1em] inline-flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-[0_0_18px_rgba(124,58,237,0.35)]"
                    >
                      <Ticket className="w-3.5 h-3.5" />
                      <span>ENTER RAFFLE</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* 4-Column How Raffles Work Strip */}
      <section className="pt-4">
        <h2 className="font-display text-[28px] tracking-[0.05em] text-white mb-4">
          HOW RAFFLES WORK
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { num: '1', title: 'PICK A DRAW', desc: 'Choose any ongoing weekly gear, supply crate, or VIP pass giveaway.' },
            { num: '2', title: 'GRAB TICKETS', desc: 'Spend free channel points to add verified entries before the cap fills.' },
            { num: '3', title: 'LIVE STREAM ROLL', desc: 'Every completed raffle is rolled transparently live on stream.' },
            { num: '4', title: 'INSTANT PING', desc: 'Winners are announced in Discord #raffle-winners right after the draw.' },
          ].map((s) => (
            <div key={s.num} className="ls-card flex flex-col">
              <div className="px-4 py-3.5 flex items-center justify-between">
                <span className="font-display text-[40px] leading-none text-[#7c3aed]">
                  {s.num}
                </span>
                <span className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-white/40">
                  STEP 0{s.num}
                </span>
              </div>
              <div className="ls-card-band-violet p-4 flex-1">
                <h3 className="font-display text-[21px] text-white tracking-[0.04em] mb-1">
                  {s.title}
                </h3>
                <p className="text-xs text-white/70 leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
