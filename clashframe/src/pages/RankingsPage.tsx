import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUp, Award, Flame, Minus, Search, Trophy } from 'lucide-react';
import { useArena } from '../context/ArenaContext';
import { Avatar } from '../components/Avatar';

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
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col gap-8">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#282A30] pb-6">
        <div>
          <p className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#FF8A00]">
            Sample Season Standings
          </p>
          <h1 className="font-display text-4xl sm:text-6xl text-[#F5F5F5] mt-1">Rankings</h1>
        </div>
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-[#B2B6C0] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={tab === 'clips' ? 'Search clips...' : 'Search competitors...'}
            className="w-full pl-10 pr-3.5 py-2.5 bg-[#111214] border border-[#3F434F] text-sm text-[#F5F5F5] placeholder-[#B2B6C0] focus:border-[#00D9FF] focus:outline-none"
          />
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`min-h-[40px] px-4 font-heading text-xs font-semibold uppercase tracking-[0.08em] border transition-colors cursor-pointer ${
                tab === t.id
                  ? 'bg-[#FF5722] text-[#090909] border-[#FF5722] font-bold'
                  : 'bg-[#17181B] text-[#B2B6C0] border-[#282A30] hover:text-[#F5F5F5]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setSortAsc((v) => !v)}
          className="min-h-[40px] px-4 bg-[#111214] border border-[#3F434F] hover:border-[#00D9FF] font-heading text-xs font-semibold uppercase text-[#F5F5F5] cursor-pointer"
        >
          Order: {sortAsc ? 'Low to High ↑' : 'High to Low ↓'}
        </button>
      </div>

      {/* TOP 3 PODIUM */}
      {podium.length === 3 && !search.trim() && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-end">
          {[podium[1], podium[0], podium[2]].map((p, idx) => {
            const rankNum = idx === 0 ? 2 : idx === 1 ? 1 : 3;
            const accent = rankNum === 1 ? '#FF8A00' : rankNum === 2 ? '#00D9FF' : '#CD7F32';
            return (
              <Link
                key={p.id}
                to={`/profile/${p.id}`}
                className={`cf-cut bg-[#111214] border-2 p-6 flex flex-col items-center text-center gap-3.5 transition-transform hover:-translate-y-1 ${
                  rankNum === 1 ? 'md:py-9' : ''
                }`}
                style={{ borderColor: accent }}
              >
                <span className="font-mono-tech text-xs font-bold uppercase tracking-[0.14em] px-3 py-0.5 text-[#090909]" style={{ backgroundColor: accent }}>
                  #{rankNum} Rank
                </span>
                <Avatar profile={p} sizeClass="w-20 h-20" />
                <div>
                  <p className="font-heading text-xl font-bold text-[#F5F5F5]">{p.displayName}</p>
                  <p className="font-mono-tech text-xs text-[#B2B6C0]">@{p.username}</p>
                </div>
                <p className="font-display text-3xl sm:text-4xl tabular-nums" style={{ color: accent }}>
                  {scoreFor(p)}
                </p>
                <div className="flex items-center gap-5 text-xs font-mono-tech text-[#B2B6C0]">
                  <span className="flex items-center gap-1.5"><Trophy className="w-3.5 h-3.5 text-[#FF8A00]" /> {p.wins} Wins</span>
                  <span className="flex items-center gap-1.5"><Flame className="w-3.5 h-3.5 text-[#00D9FF]" /> {p.votesReceived.toLocaleString()} Votes</span>
                </div>
              </Link>
            );
          })}
        </div>
      )}

      {/* TABLE */}
      {tab === 'clips' ? (
        <div className="overflow-x-auto border border-[#282A30] bg-[#111214]">
          <table className="w-full text-left border-collapse min-w-[660px]">
            <thead>
              <tr className="border-b border-[#282A30] bg-[#17181B] font-heading text-xs font-bold uppercase tracking-[0.1em] text-[#B2B6C0]">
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
                    <td className="py-3.5 px-4 font-mono-tech text-sm text-[#FF8A00] tabular-nums">#{idx + 1}</td>
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <img src={c.posterUrl} alt={c.title} className="w-20 h-11 object-cover border border-[#3F434F] shrink-0" />
                        <span className="font-heading text-sm font-semibold text-[#F5F5F5]">{c.title}</span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-sm text-[#00D9FF]">{owner?.displayName}</td>
                    <td className="py-3.5 px-4 text-sm text-[#B2B6C0]">{c.category}</td>
                    <td className="py-3.5 px-4 text-right font-mono-tech text-sm font-semibold text-[#F5F5F5] tabular-nums">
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
          <table className="w-full text-left border-collapse min-w-[760px]">
            <thead>
              <tr className="border-b border-[#282A30] bg-[#17181B] font-heading text-xs font-bold uppercase tracking-[0.1em] text-[#B2B6C0]">
                <th className="py-3.5 px-4">Rank</th>
                <th className="py-3.5 px-4">Competitor</th>
                <th className="py-3.5 px-4 text-right">Events</th>
                <th className="py-3.5 px-4 text-right">Wins</th>
                <th className="py-3.5 px-4 text-right">Votes</th>
                <th className="py-3.5 px-4 text-right">Score</th>
                <th className="py-3.5 px-4 text-right">Change</th>
              </tr>
            </thead>
            <tbody>
              {rankedProfiles.map((p, idx) => (
                <tr key={p.id} className="border-b border-[#1E2026] hover:bg-[#17181B]/70 transition-colors">
                  <td className="py-3.5 px-4 font-mono-tech text-sm font-semibold text-[#FF8A00] tabular-nums">#{idx + 1}</td>
                  <td className="py-3.5 px-4">
                    <Link to={`/profile/${p.id}`} className="flex items-center gap-3 group">
                      <Avatar profile={p} sizeClass="w-10 h-10" />
                      <div>
                        <p className="font-heading text-sm sm:text-base font-semibold text-[#F5F5F5] group-hover:text-[#FF5722] transition-colors">
                          {p.displayName}
                        </p>
                        <p className="font-mono-tech text-xs text-[#B2B6C0]">@{p.username} · {p.favoriteCategory}</p>
                      </div>
                    </Link>
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono-tech text-sm text-[#B2B6C0] tabular-nums">{p.competitionsEntered}</td>
                  <td className="py-3.5 px-4 text-right font-mono-tech text-sm text-[#F5F5F5] tabular-nums">{p.wins}</td>
                  <td className="py-3.5 px-4 text-right font-mono-tech text-sm text-[#00D9FF] tabular-nums">{p.votesReceived.toLocaleString()}</td>
                  <td className="py-3.5 px-4 text-right font-mono-tech text-sm font-bold text-[#F5F5F5] tabular-nums">{scoreFor(p)}</td>
                  <td className="py-3.5 px-4 text-right">
                    {p.rankMove > 0 ? (
                      <span className="inline-flex items-center gap-1 font-mono-tech text-xs text-[#42FF87]">
                        <ArrowUp className="w-3.5 h-3.5" /> {p.rankMove}
                      </span>
                    ) : p.rankMove < 0 ? (
                      <span className="inline-flex items-center gap-1 font-mono-tech text-xs text-[#FF6B78]">
                        <ArrowDown className="w-3.5 h-3.5" /> {Math.abs(p.rankMove)}
                      </span>
                    ) : (
                      <span className="inline-flex items-center text-[#B2B6C0]">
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

      {/* Points Formula */}
      <section className="cf-cut bg-[#111214] border border-[#282A30] p-6">
        <div className="flex items-center gap-2 mb-4">
          <Award className="w-5 h-5 text-[#00D9FF]" />
          <h2 className="font-heading text-sm font-bold uppercase tracking-[0.12em] text-[#F5F5F5]">
            How Points Work
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-sm">
          <div className="p-4 bg-[#17181B] border border-[#282A30]">
            <span className="font-mono-tech text-sm font-bold text-[#FF8A00]">+15 PTS</span>
            <p className="text-[#B2B6C0] mt-1">Voting in an active head-to-head battle</p>
          </div>
          <div className="p-4 bg-[#17181B] border border-[#282A30]">
            <span className="font-mono-tech text-sm font-bold text-[#00D9FF]">+100 PTS</span>
            <p className="text-[#B2B6C0] mt-1">Having a clip selected for a bracket</p>
          </div>
          <div className="p-4 bg-[#17181B] border border-[#282A30]">
            <span className="font-mono-tech text-sm font-bold text-[#42FF87]">+250 PTS</span>
            <p className="text-[#B2B6C0] mt-1">Winning a knockout match</p>
          </div>
          <div className="p-4 bg-[#17181B] border border-[#282A30]">
            <span className="font-mono-tech text-sm font-bold text-[#F5BD4F]">+1,000 PTS</span>
            <p className="text-[#B2B6C0] mt-1">Crowned Tournament Champion</p>
          </div>
        </div>
      </section>
    </div>
  );
}
