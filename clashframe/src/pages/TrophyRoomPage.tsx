import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, Calendar, Trophy, Users, Vote } from 'lucide-react';
import { useArena } from '../context/ArenaContext';
import { ACHIEVEMENTS_CATALOG } from '../data/seedData';
import { Trophy3D } from '../components/Trophy3D';

export function TrophyRoomPage() {
  const { state } = useArena();
  const [selectedId, setSelectedId] = useState(state.trophies[0]?.id ?? '');

  const trophy = state.trophies.find((t) => t.id === selectedId) ?? state.trophies[0];

  const rarityColor = (rarity: string) =>
    rarity === 'legendary'
      ? '#FF8A00'
      : rarity === 'epic'
      ? '#00D9FF'
      : rarity === 'rare'
      ? '#42FF87'
      : '#94979E';

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col gap-12">
      <div className="border-b border-[#282A30] pb-6">
        <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#FF8A00]">
          Interactive 3D Championship Gallery
        </p>
        <h1 className="font-display text-4xl sm:text-6xl text-[#F5F5F5] mt-1">Trophy Room</h1>
      </div>

      {/* Main 3D Showcase */}
      {trophy && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center cf-cut bg-[#111214] border border-[#282A30] p-6 lg:p-8 cf-grid-bg">
          <div className="lg:col-span-6">
            <Trophy3D
              metal={trophy.metal}
              engravedText={trophy.title}
              heightClass="h-[340px] sm:h-[420px]"
            />
          </div>
          <div className="lg:col-span-6 flex flex-col gap-5">
            <div>
              <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.2em] px-2.5 py-1 bg-[#17181B] border border-[#393C46] text-[#FF8A00]">
                {trophy.seasonLabel} · {trophy.metal.toUpperCase()} EDITION
              </span>
              <h2 className="font-display text-3xl sm:text-5xl text-[#F5F5F5] mt-3">
                {trophy.title}
              </h2>
              <p className="font-heading text-lg text-[#00D9FF] mt-1">
                Champion: {trophy.winnerName}
              </p>
            </div>

            <blockquote className="border-l-2 border-[#FF5722] pl-4 italic text-sm text-[#94979E]">
              “{trophy.engravedQuote}”
            </blockquote>

            <div className="grid grid-cols-3 gap-3">
              <div className="p-3 bg-[#17181B] border border-[#282A30]">
                <Vote className="w-4 h-4 text-[#00D9FF] mb-1" />
                <p className="font-mono-tech text-base text-[#F5F5F5] tabular-nums">{trophy.totalVotes.toLocaleString()}</p>
                <p className="font-mono-tech text-[9.5px] uppercase text-[#94979E]">Total Votes</p>
              </div>
              <div className="p-3 bg-[#17181B] border border-[#282A30]">
                <Users className="w-4 h-4 text-[#FF5722] mb-1" />
                <p className="font-mono-tech text-base text-[#F5F5F5] tabular-nums">{trophy.participantsCount}</p>
                <p className="font-mono-tech text-[9.5px] uppercase text-[#94979E]">Competitors</p>
              </div>
              <div className="p-3 bg-[#17181B] border border-[#282A30]">
                <Calendar className="w-4 h-4 text-[#42FF87] mb-1" />
                <p className="font-mono-tech text-sm text-[#F5F5F5] tabular-nums">{trophy.awardedDate}</p>
                <p className="font-mono-tech text-[9.5px] uppercase text-[#94979E]">Awarded</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                to={`/profile/${trophy.winnerProfileId}`}
                className="min-h-[44px] px-5 flex items-center cf-cut-btn bg-[#FF5722] hover:bg-[#FF8A00] text-[#090909] font-heading text-xs font-bold uppercase tracking-[0.12em]"
              >
                Inspect Champion Profile
              </Link>
              <Link
                to={`/tournaments?id=${trophy.competitionId}`}
                className="min-h-[44px] px-5 flex items-center border border-[#393C46] hover:border-[#00D9FF] text-xs font-heading font-semibold uppercase tracking-[0.12em] text-[#F5F5F5]"
              >
                Open Bracket Archive
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Trophy Selector Shelf */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {state.trophies.map((t) => {
          const active = t.id === trophy?.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setSelectedId(t.id)}
              className={`cf-cut-sm p-4 text-left border transition-colors cursor-pointer flex flex-col gap-2 ${
                active
                  ? 'bg-[#17181B] border-[#FF5722]'
                  : 'bg-[#111214] border-[#282A30] hover:border-[#393C46]'
              }`}
            >
              <div className="flex items-center justify-between">
                <Trophy
                  className="w-5 h-5"
                  style={{
                    color:
                      t.metal === 'chrome'
                        ? '#D0D9E2'
                        : t.metal === 'obsidian'
                        ? '#00D9FF'
                        : t.metal === 'orange'
                        ? '#FF5722'
                        : '#E5A93B',
                  }}
                />
                <span className="font-mono-tech text-[10px] uppercase text-[#94979E]">{t.seasonLabel}</span>
              </div>
              <p className="font-heading text-sm font-bold text-[#F5F5F5]">{t.title}</p>
              <p className="font-mono-tech text-[10.5px] text-[#94979E] truncate">{t.winnerName}</p>
            </button>
          );
        })}
      </div>

      {/* Achievements Catalog */}
      <section className="flex flex-col gap-5">
        <div className="flex items-center gap-2">
          <Award className="w-5 h-5 text-[#00D9FF]" />
          <h2 className="font-display text-3xl text-[#F5F5F5]">Achievement Badges</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {ACHIEVEMENTS_CATALOG.map((ach) => (
            <div key={ach.id} className="cf-cut-sm bg-[#111214] border border-[#282A30] p-5 flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span
                  className="font-mono-tech text-[10px] uppercase tracking-[0.16em] px-2 py-0.5 bg-[#090909] border"
                  style={{ color: rarityColor(ach.rarity), borderColor: rarityColor(ach.rarity) }}
                >
                  {ach.rarity}
                </span>
                <span className="font-mono-tech text-[10.5px] text-[#42FF87]">+{ach.pointsBonus} PTS</span>
              </div>
              <h3 className="font-display text-xl text-[#F5F5F5] mt-1">{ach.title}</h3>
              <p className="text-xs text-[#94979E] leading-relaxed">{ach.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
