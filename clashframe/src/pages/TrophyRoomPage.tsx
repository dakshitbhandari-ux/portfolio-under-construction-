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
      : '#B2B6C0';

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col gap-12">
      <div className="border-b border-[#282A30] pb-6">
        <p className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#FF8A00]">
          Six Original 3D Championship Awards
        </p>
        <h1 className="font-display text-4xl sm:text-6xl text-[#F5F5F5] mt-1">Trophy Room</h1>
      </div>

      {/* Main 3D Inspection Showcase */}
      {trophy && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center cf-cut bg-[#111214] border border-[#282A30] p-6 lg:p-8 cf-grid-bg">
          <div className="lg:col-span-6">
            <Trophy3D
              key={trophy.id}
              variant={trophy.variant}
              metal={trophy.metal}
              engravedText={trophy.title}
              heightClass="h-[360px] sm:h-[460px]"
              showInspectToggle
            />
          </div>
          <div className="lg:col-span-6 flex flex-col gap-5">
            <div>
              <span className="font-mono-tech text-xs uppercase tracking-[0.14em] px-3 py-1 bg-[#17181B] border border-[#3F434F] text-[#FF8A00]">
                {trophy.seasonLabel} · {trophy.awardLabel}
              </span>
              <h2 className="font-display text-3xl sm:text-5xl text-[#F5F5F5] mt-3">{trophy.title}</h2>
              <p className="font-heading text-lg text-[#00D9FF] mt-1">Awarded to {trophy.winnerName}</p>
            </div>

            <blockquote className="border-l-2 border-[#FF5722] pl-4 italic text-base text-[#B2B6C0]">
              “{trophy.engravedQuote}”
            </blockquote>

            <div className="grid grid-cols-3 gap-3">
              <div className="p-3.5 bg-[#17181B] border border-[#282A30]">
                <Vote className="w-4 h-4 text-[#00D9FF] mb-1.5" />
                <p className="font-mono-tech text-base text-[#F5F5F5] tabular-nums">{trophy.totalVotes.toLocaleString()}</p>
                <p className="font-mono-tech text-xs text-[#B2B6C0]">Votes</p>
              </div>
              <div className="p-3.5 bg-[#17181B] border border-[#282A30]">
                <Users className="w-4 h-4 text-[#FF8A00] mb-1.5" />
                <p className="font-mono-tech text-base text-[#F5F5F5] tabular-nums">{trophy.participantsCount}</p>
                <p className="font-mono-tech text-xs text-[#B2B6C0]">Competitors</p>
              </div>
              <div className="p-3.5 bg-[#17181B] border border-[#282A30]">
                <Calendar className="w-4 h-4 text-[#42FF87] mb-1.5" />
                <p className="font-mono-tech text-sm text-[#F5F5F5] tabular-nums">{trophy.awardedDate}</p>
                <p className="font-mono-tech text-xs text-[#B2B6C0]">Awarded</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                to={`/profile/${trophy.winnerProfileId}`}
                className="min-h-[46px] px-5 flex items-center cf-cut-btn bg-[#FF5722] hover:bg-[#FF8A00] text-[#090909] font-heading text-sm font-bold uppercase tracking-[0.08em]"
              >
                View Winner Profile
              </Link>
              <Link
                to={`/tournaments?id=${trophy.competitionId}`}
                className="min-h-[46px] px-5 flex items-center border border-[#3F434F] hover:border-[#00D9FF] text-sm font-heading font-semibold uppercase tracking-[0.08em] text-[#F5F5F5]"
              >
                Open Tournament
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* 6 Distinct Awards Selector */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {state.trophies.map((t) => {
          const active = t.id === trophy?.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setSelectedId(t.id)}
              className={`cf-cut-sm p-5 text-left border transition-colors cursor-pointer flex flex-col gap-2 ${
                active ? 'bg-[#17181B] border-[#FF5722]' : 'bg-[#111214] border-[#282A30] hover:border-[#3F434F]'
              }`}
            >
              <div className="flex items-center justify-between">
                <Trophy
                  className="w-5 h-5"
                  style={{
                    color:
                      t.metal === 'chrome'
                        ? '#DCE6F0'
                        : t.metal === 'obsidian'
                        ? '#00D9FF'
                        : t.metal === 'orange'
                        ? '#FF6B35'
                        : '#F5BD4F',
                  }}
                />
                <span className="font-mono-tech text-xs uppercase text-[#B2B6C0]">{t.seasonLabel}</span>
              </div>
              <p className="font-display text-2xl text-[#F5F5F5]">{t.title}</p>
              <p className="text-xs text-[#00D9FF]">{t.awardLabel}</p>
              <p className="text-sm text-[#B2B6C0] truncate">{t.winnerName}</p>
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
                  className="font-mono-tech text-xs uppercase px-2.5 py-0.5 bg-[#090909] border"
                  style={{ color: rarityColor(ach.rarity), borderColor: rarityColor(ach.rarity) }}
                >
                  {ach.rarity}
                </span>
                <span className="font-mono-tech text-xs text-[#42FF87]">+{ach.pointsBonus} PTS</span>
              </div>
              <h3 className="font-display text-2xl text-[#F5F5F5] mt-1">{ach.title}</h3>
              <p className="text-sm text-[#B2B6C0] leading-relaxed">{ach.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
