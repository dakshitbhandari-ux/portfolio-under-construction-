import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUp, Award, Flame, Minus, Search, Trophy } from 'lucide-react';
import { useArena } from '../context/ArenaContext';

type RankTab = 'all_time' | 'monthly' | 'weekly' | 'wins' | 'active' | 'clips';

const TABS: { id: RankTab; label: string }[] = [
  { id: 'all_time', label: 'All-Time' },
  { id: 'monthly', label: 'Monthly' },
  { id: 'weekly', label: 'Weekly' },
  { id: 'wins', label: 'Most Wins' },
  { id: 'active', label: 'Most Active' },
  { id: 'clips', label: 'Most Voted Clips' },
];

export function RankingsPage() {
  const { state, getProfile } = useArena();
  const [tab, setTab] = useState<RankTab>('all_time');
  const [search, setSearch] = useState('');
  const [sortAsc, setSortAsc] = useState(false);

  const rankedProfiles = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = state.profiles.filter(
      (p) => !q || p.username.toLowerCase().includes(q) || p.displayName.toLowerCase().includes(q)
    );
    return [...list].sort((a, b) => {
      const val = (p: typeof a) => {
        if (tab === 'weekly') return p.weeklyPoints;
        if (tab === 'monthly') return p.monthlyPoints;
        if (tab === 'wins') return p.wins;
        if (tab === 'active') return p.competitionsEntered;
        return p.communityPoints;
      };
      return sortAsc ? val(a) - val(b) : val(b) - val(a);
    });
  }, [state.profiles, tab, search, sortAsc]);

  const rankedClips = useMemo(() => {
    const q = search.trim().toLowerCase();
    return [...state.clips]
      .filter((c) => !q || c.title.toLowerCase().includes(q) || c.category.toLowerCase().includes(q))
      .sort((a, b) => (sortAsc ? a.totalVotesReceived - b.totalVotesReceived : b.totalVotesReceived - a.totalVotesReceived));
  }, [state.clips, search, sortAsc]);

  const podium = tab === 'clips' ? [] : rankedProfiles.slice(0, 3);
  const scoreFor = (p: (typeof state.profiles)[number]) =>
    tab === 'weekly'
      ? `${p.weeklyPoints.toLocaleString()} PTS`
      : tab === 'monthly'
      ? `${p.monthlyPoints.toLocaleString()} PTS`
      : tab === 'wins'
      ? `${p.wins} Wins`
      : tab === 'active'
      ? `${p.competitionsEntered} Events`
      : `${p.communityPoints.toLocaleString()} PTS`;

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col gap-8">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#282A30] pb-6">
        <div>
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#FF5722]">
            Community Leaderboard · Demo Data
          </p>
          <h1 className="font-display text-4xl sm:text-6xl text-[#F5F5F5] mt-1">Rankings</h1>
        </div>
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-[#94979E] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={tab === 'clips' ? 'Filter clips...' : 'Search @creator...'}
            className="w-full pl-9 pr-3 py-2.5 bg-[#111214] border border-[#282A30] text-sm text-[#F5F5F5] focus:border-[#00D9FF] focus:outline-none"
          />
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`min-h-[40px] px-4 font-mono-tech text-[11px] uppercase tracking-[0.12em] border transition-colors cursor-pointer ${
                tab === t.id
                  ? 'bg-[#FF5722] text-[#090909] border-[#FF5722] font-bold'
                  : 'bg-[#17181B] text-[#94979E] border-[#282A30] hover:text-[#F5F5F5]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setSortAsc((v) => !v)}
          className="min-h-[40px] px-3.5 bg-[#111214] border border-[#282A30] hover:border-[#00D9FF] font-mono-tech text-[10.5px] uppercase text-[#94979E] hover:text-[#F5F5F5] cursor-pointer"
        >
          Sort: {sortAsc ? 'Ascending ↑' : 'Descending ↓'}
        </button>
      </div>

      {/* TOP 3 PODIUM */}
      {podium.length === 3 && !search.trim() && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
          {[podium[1], podium[0], podium[2]].map((p, idx) => {
            const rankNum = idx === 0 ? 2 : idx === 1 ? 1 : 3;
            const accent = rankNum === 1 ? '#FF8A00' : rankNum === 2 ? '#00D9FF' : '#CD7F32';
            return (
              <Link
                key={p.id}
                to={`/profile/${p.id}`}
                className={`cf-cut bg-[#111214] border-2 p-6 flex flex-col items-center text-center gap-3 transition-transform hover:-translate-y-1 ${
                  rankNum === 1 ? 'md:py-9' : ''
                }`}
                style={{ borderColor: accent }}
              >
                <span
                  className="font-mono-tech text-[10.5px] font-bold uppercase tracking-[0.2em] px-2.5 py-0.5 text-[#090909]"
                  style={{ backgroundColor: accent }}
                >
                  #{rankNum} Seed
                </span>
                <div
                  className="w-16 h-16 cf-cut-sm flex items-center justify-center font-display text-2xl text-[#090909]"
                  style={{ backgroundColor: p.avatarTint }}
                >
                  {p.avatarInitials}
                </div>
                <div>
                  <p className="font-heading text-lg font-bold text-[#F5F5F5]">{p.displayName}</p>
                  <p className="font-mono-tech text-xs text-[#94979E]">@{p.username}</p>
                </div>
                <p className="font-display text-3xl tabular-nums" style={{ color: accent }}>
                  {scoreFor(p)}
                </p>
                <div className="flex items-center gap-4 text-[11px] font-mono-tech text-[#94979E]">
                  <span className="flex items-center gap-1"><Trophy className="w-3.5 h-3.5 text-[#FF8A00]" /> {p.wins}W</span>
                  <span className="flex items-center gap-1"><Flame className="w-3.5 h-3.5 text-[#00D9FF]" /> {p.votesReceived.toLocaleString()}</span>
                </div>
              </Link>
            );
          })}
        </div>
      )}

      {/* TABLE: COMPETITORS OR CLIPS */}
      {tab === 'clips' ? (
        <div className="overflow-x-auto border border-[#282A30] bg-[#111214]">
          <table className="w-full text-left border-collapse min-w-[640px]">
            <thead>
              <tr className="border-b border-[#282A30] bg-[#17181B] font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#94979E]">
                <th className="py-3.5 px-4">Rank</th>
                <th className="py-3.5 px-4">Clip</th>
                <th className="py-3.5 px-4">Creator</th>
                <th className="py-3.5 px-4">Category</th>
                <th className="py-3.5 px-4 text-right">Votes</th>
              </tr>
            </thead>
            <tbody>
              {rankedClips.map((c, idx) => {
                const owner = getProfile(c.ownerId);
                return (
                  <tr key={c.id} className="border-b border-[#1E2026] hover:bg-[#17181B]/60">
                    <td className="py-3 px-4 font-mono-tech text-xs text-[#FF8A00] tabular-nums">#{idx + 1}</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <img src={c.posterUrl} alt={c.title} className="w-16 h-9 object-cover border border-[#282A30] shrink-0" />
                        <span className="font-heading text-sm font-semibold text-[#F5F5F5]">{c.title}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-xs text-[#00D9FF] font-mono-tech">@{owner?.username}</td>
                    <td className="py-3 px-4 text-xs text-[#94979E]">{c.category}</td>
                    <td className="py-3 px-4 text-right font-mono-tech text-sm font-semibold text-[#F5F5F5] tabular-nums">
                      {c.totalVotesReceived.toLocaleString()}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="overflow-x-auto border border-[#282A30] bg-[#111214]">
          <table className="w-full text-left border-collapse min-w-[740px]">
            <thead>
              <tr className="border-b border-[#282A30] bg-[#17181B] font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#94979E]">
                <th className="py-3.5 px-4">Rank</th>
                <th className="py-3.5 px-4">Competitor</th>
                <th className="py-3.5 px-4 text-right">Events</th>
                <th className="py-3.5 px-4 text-right">Wins</th>
                <th className="py-3.5 px-4 text-right">Votes</th>
                <th className="py-3.5 px-4 text-right">Points</th>
                <th className="py-3.5 px-4 text-right">Trend</th>
              </tr>
            </thead>
            <tbody>
              {rankedProfiles.map((p, idx) => (
                <tr key={p.id} className="border-b border-[#1E2026] hover:bg-[#17181B]/70 transition-colors">
                  <td className="py-3.5 px-4 font-mono-tech text-sm font-semibold text-[#FF8A00] tabular-nums">
                    #{idx + 1}
                  </td>
                  <td className="py-3.5 px-4">
                    <Link to={`/profile/${p.id}`} className="flex items-center gap-3 group">
                      <span
                        className="w-8 h-8 flex items-center justify-center text-[11px] font-bold text-[#090909] shrink-0 cf-cut-sm"
                        style={{ backgroundColor: p.avatarTint }}
                      >
                        {p.avatarInitials}
                      </span>
                      <div>
                        <p className="font-heading text-sm font-semibold text-[#F5F5F5] group-hover:text-[#FF5722] transition-colors">
                          {p.displayName}
                        </p>
                        <p className="font-mono-tech text-[10.5px] text-[#94979E]">@{p.username}</p>
                      </div>
                    </Link>
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono-tech text-xs text-[#94979E] tabular-nums">
                    {p.competitionsEntered}
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono-tech text-xs text-[#F5F5F5] tabular-nums">
                    {p.wins}
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono-tech text-xs text-[#00D9FF] tabular-nums">
                    {p.votesReceived.toLocaleString()}
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono-tech text-sm font-bold text-[#F5F5F5] tabular-nums">
                    {scoreFor(p)}
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    {p.rankMove > 0 ? (
                      <span className="inline-flex items-center gap-0.5 font-mono-tech text-xs text-[#42FF87]">
                        <ArrowUp className="w-3.5 h-3.5" /> {p.rankMove}
                      </span>
                    ) : p.rankMove < 0 ? (
                      <span className="inline-flex items-center gap-0.5 font-mono-tech text-xs text-[#FF3547]">
                        <ArrowDown className="w-3.5 h-3.5" /> {Math.abs(p.rankMove)}
                      </span>
                    ) : (
                      <span className="inline-flex items-center font-mono-tech text-xs text-[#94979E]">
                        <Minus className="w-3.5 h-3.5" />
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Points Formula Documentation */}
      <section className="cf-cut bg-[#111214] border border-[#282A30] p-6">
        <div className="flex items-center gap-2 mb-3">
          <Award className="w-4 h-4 text-[#00D9FF]" />
          <h2 className="font-heading text-sm font-bold uppercase tracking-[0.14em] text-[#F5F5F5]">
            Transparent Points Calculation
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 font-mono-tech text-xs">
          <div className="p-3 bg-[#17181B] border border-[#282A30]">
            <span className="text-[#FF5722]">+15 PTS</span>
            <p className="text-[#94979E] mt-1">Casting a verified vote in an active battle</p>
          </div>
          <div className="p-3 bg-[#17181B] border border-[#282A30]">
            <span className="text-[#00D9FF]">+100 PTS</span>
            <p className="text-[#94979E] mt-1">Approved clip selection into a tournament bracket</p>
          </div>
          <div className="p-3 bg-[#17181B] border border-[#282A30]">
            <span className="text-[#42FF87]">+250 PTS</span>
            <p className="text-[#94979E] mt-1">Winning a head-to-head knockout battle</p>
          </div>
          <div className="p-3 bg-[#17181B] border border-[#282A30]">
            <span className="text-[#FF8A00]">+1,000 PTS</span>
            <p className="text-[#94979E] mt-1">Tournament Champion engraving &amp; crown</p>
          </div>
        </div>
      </section>
    </div>
  );
}
