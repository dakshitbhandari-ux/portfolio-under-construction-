import React, { useMemo, useState } from 'react';
import { CheckCircle2, Clock, Flame, Play, SearchCheck, TrendingUp } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';

interface HuntEntry {
  id: string;
  challenge: string;
  studio: string;
  entryCost: number;
  multiplier: number | null; // null = not yet opened
}

const INITIAL_HUNT: HuntEntry[] = [
  { id: 'bh-1', challenge: 'Cyber Surge Overdrive', studio: 'Nova Studios', entryCost: 500, multiplier: 184.5 },
  { id: 'bh-2', challenge: 'Midnight Volt Arena', studio: 'Apex Interactive', entryCost: 500, multiplier: 62.0 },
  { id: 'bh-3', challenge: 'Neon Horizon Rush', studio: 'Pulse Labs', entryCost: 500, multiplier: 312.4 },
  { id: 'bh-4', challenge: 'Starlight Vault Run', studio: 'Nova Studios', entryCost: 500, multiplier: 95.0 },
  { id: 'bh-5', challenge: 'Quantum Drift Challenge', studio: 'Vortex Works', entryCost: 500, multiplier: null },
  { id: 'bh-6', challenge: 'Obsidian Crown Finale', studio: 'Apex Interactive', entryCost: 500, multiplier: null },
  { id: 'bh-7', challenge: 'Cobalt Reactor Sprint', studio: 'Pulse Labs', entryCost: 500, multiplier: null },
  { id: 'bh-8', challenge: 'Solaris Hyper Drop', studio: 'Nova Studios', entryCost: 500, multiplier: null },
];

export const BonusHuntsSection: React.FC = () => {
  const { pushToast } = usePlatform();
  const [entries, setEntries] = useState<HuntEntry[]>(INITIAL_HUNT);

  const stats = useMemo(() => {
    const startPool = entries.reduce((s, e) => s + e.entryCost, 0);
    const opened = entries.filter((e) => e.multiplier !== null);
    const totalReturn = opened.reduce((s, e) => s + Math.round((e.entryCost / 100) * (e.multiplier ?? 0)), 0);
    const remaining = entries.length - opened.length;
    const avgMult =
      opened.length > 0
        ? opened.reduce((s, e) => s + (e.multiplier ?? 0), 0) / opened.length
        : 0;
    const pct = Math.round((opened.length / entries.length) * 100);
    return { startPool, openedCount: opened.length, totalReturn, remaining, avgMult, pct };
  }, [entries]);

  const revealNext = () => {
    const nextIdx = entries.findIndex((e) => e.multiplier === null);
    if (nextIdx === -1) {
      setEntries(INITIAL_HUNT);
      pushToast('info', 'Demo Bonus Hunt Reset', 'Reloaded Hunt #42 opening tracker.');
      return;
    }
    const mult = Number((35 + Math.random() * 290).toFixed(1));
    const target = entries[nextIdx];
    setEntries((prev) =>
      prev.map((item, i) => (i === nextIdx ? { ...item, multiplier: mult } : item))
    );
    pushToast(
      'success',
      `Revealed: ${target.challenge}`,
      `Simulated result: ${mult}× demo score multiplier.`
    );
  };

  return (
    <section className="px-4 py-6 sm:px-6 lg:px-7">
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Header */}
        <div className="nw-bokeh-bg flex flex-col justify-between gap-5 rounded-[20px] border border-[#29436a] bg-[#060c1a] p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#0099ff]">
              <SearchCheck className="h-3.5 w-3.5" />
              LIVESTREAM BONUS HUNTS
            </span>
            <h1 className="mt-2 font-display text-3xl font-extrabold italic uppercase text-white sm:text-4xl">
              Stream Hunt #42
            </h1>
            <p className="mt-1.5 max-w-xl text-xs text-[#a1abbc] sm:text-sm">
              Live community challenge opening tracker, payout progression, and running average
              multipliers.
            </p>
          </div>

          <button
            type="button"
            onClick={revealNext}
            className="nw-btn-primary inline-flex shrink-0 items-center gap-2 px-5 py-3 text-xs sm:text-sm"
          >
            <Play className="h-4 w-4 fill-current" />
            {stats.remaining > 0 ? 'Reveal Next Bonus' : 'Reset Hunt #42'}
          </button>
        </div>

        {/* 4 KPI Summary Cards */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { label: 'Starting Pool', val: `${stats.startPool.toLocaleString()} pts`, tone: 'text-white' },
            { label: 'Total Return', val: `${stats.totalReturn.toLocaleString()} pts`, tone: 'text-[#37ff00]' },
            { label: 'Opened Progress', val: `${stats.openedCount} / ${entries.length}`, tone: 'text-[#68c0fc]' },
            { label: 'Avg Multiplier', val: `${stats.avgMult.toFixed(1)}×`, tone: 'text-[#f4b740]' },
          ].map((k) => (
            <div key={k.label} className="nw-card p-4">
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#8a96ab]">
                {k.label}
              </p>
              <p className={`mt-1.5 font-mono text-xl font-extrabold ${k.tone}`}>{k.val}</p>
            </div>
          ))}
        </div>

        {/* Opening Progress Bar */}
        <div className="nw-card p-4">
          <div className="flex items-center justify-between text-xs">
            <span className="inline-flex items-center gap-1.5 font-semibold text-white">
              <Flame className="h-4 w-4 text-[#0099ff]" />
              Hunt Opening Progress
            </span>
            <span className="font-mono font-bold text-[#68c0fc]">{stats.pct}% Opened</span>
          </div>
          <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[#050a16]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#2077f8] to-[#37ff00] transition-all duration-500"
              style={{ width: `${stats.pct}%` }}
            />
          </div>
        </div>

        {/* Hunt Entries Table */}
        <div className="nw-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[580px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[#29436a]/75 bg-[#050a16] font-mono text-[10px] uppercase tracking-wider text-[#8a96ab]">
                  <th className="px-5 py-3.5">#</th>
                  <th className="px-4 py-3.5">Challenge Title</th>
                  <th className="px-4 py-3.5">Studio</th>
                  <th className="px-4 py-3.5 text-right">Entry Pts</th>
                  <th className="px-4 py-3.5 text-right">Multiplier</th>
                  <th className="px-5 py-3.5 text-right">Demo Return</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#29436a]/45">
                {entries.map((e, i) => {
                  const payout =
                    e.multiplier !== null ? Math.round((e.entryCost / 100) * e.multiplier) : null;
                  return (
                    <tr key={e.id} className="hover:bg-[#0c1930]/50">
                      <td className="px-5 py-3.5 font-mono text-[#8a96ab]">{i + 1}</td>
                      <td className="px-4 py-3.5 font-semibold text-white">{e.challenge}</td>
                      <td className="px-4 py-3.5 text-[#a1abbc]">{e.studio}</td>
                      <td className="px-4 py-3.5 text-right font-mono text-white">
                        {e.entryCost.toLocaleString()}
                      </td>
                      <td className="px-4 py-3.5 text-right font-mono">
                        {e.multiplier !== null ? (
                          <span className="inline-flex items-center gap-1 font-bold text-[#68c0fc]">
                            <TrendingUp className="h-3.5 w-3.5" />
                            {e.multiplier.toFixed(1)}×
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[#8a96ab]">
                            <Clock className="h-3 w-3" /> Pending
                          </span>
                        )}
                      </td>
                      <td className="px-5 py-3.5 text-right font-mono font-extrabold">
                        {payout !== null ? (
                          <span className="inline-flex items-center gap-1 text-[#37ff00]">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            {payout.toLocaleString()} pts
                          </span>
                        ) : (
                          <span className="text-[#8a96ab]">—</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};
