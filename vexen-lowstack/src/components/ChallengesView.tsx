import { useMemo, useState } from 'react';
import { Box, CheckCircle2, Crosshair, Search, Sparkles } from 'lucide-react';
import type { ChallengeItem } from '../data/mockData';

interface ChallengesViewProps {
  challenges: ChallengeItem[];
  submittedIds: string[];
  onSelectChallenge: (challenge: ChallengeItem) => void;
}

export function ChallengesView({
  challenges,
  submittedIds,
  onSelectChallenge,
}: ChallengesViewProps) {
  const [tab, setTab] = useState<'Active' | 'Ended'>('Active');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return challenges.filter((c) => {
      if (c.status !== tab) return false;
      if (
        q &&
        !c.title.toLowerCase().includes(q) &&
        !c.crateName.toLowerCase().includes(q) &&
        !c.targetItem.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [challenges, tab, search]);

  return (
    <div className="space-y-12">
      {/* Header */}
      <div className="text-center max-w-[680px] mx-auto pt-4">
        <h1 className="font-display text-[52px] sm:text-[62px] leading-none text-white tracking-[0.05em]">
          CHALLENGES
        </h1>
        <div className="w-16 h-[3px] rounded-full ls-grad-brand mx-auto my-3" />
        <p className="text-sm sm:text-[15px] text-white/65">
          Hit specific collector drops or stream lobby milestones first to claim community bounties and bonus club points.
        </p>
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-[460px]">
          <Search className="w-4 h-4 text-white/45 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            id="challenges-search"
            name="challenges-search"
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search challenges, crates, or target items..."
            className="w-full h-11 pl-10 pr-4 rounded-xl bg-[#0a0a0a]/85 border border-white/10 focus:border-[#7c3aed] focus:outline-none text-sm text-white placeholder:text-white/40"
          />
        </div>

        <div className="inline-flex p-1 rounded-xl bg-[#0a0a0a]/90 border border-white/10 self-start sm:self-auto">
          {(['Active', 'Ended'] as const).map((status) => (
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

      {/* 4-Column Challenges Grid */}
      {filtered.length === 0 ? (
        <div className="ls-card p-12 text-center text-white/60 text-sm">
          No {tab.toLowerCase()} challenges match your search.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filtered.map((ch) => {
            const isEnded = ch.status === 'Ended';
            const alreadySubmitted = submittedIds.includes(ch.id);

            return (
              <div
                key={ch.id}
                className="ls-card flex flex-col justify-between group hover:-translate-y-0.5"
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden bg-black">
                    <img
                      src={ch.image}
                      alt={ch.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-black/35" />
                    <span
                      className={`absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded text-[10.5px] font-bold uppercase tracking-[0.08em] text-white ${
                        isEnded ? 'bg-[#8c0a52]' : 'bg-[#7c3aed]'
                      }`}
                    >
                      {ch.status}
                    </span>
                    <span className="absolute bottom-2.5 left-3 px-2.5 py-0.5 rounded bg-black/80 border border-[#7c3aed]/50 text-xs font-extrabold text-[#ff6cb7]">
                      {ch.reward}
                    </span>
                  </div>

                  <div className="p-4 space-y-3">
                    <h2 className="font-display text-[23px] leading-[1.08] text-white tracking-[0.04em]">
                      {ch.title}
                    </h2>

                    {/* Structured violet-icon metadata rows */}
                    <div className="space-y-2">
                      <div className="flex items-start gap-2 text-xs">
                        <Box className="w-4 h-4 text-[#7c3aed] shrink-0 mt-0.5" />
                        <div>
                          <span className="text-white/45 uppercase font-bold tracking-[0.08em] block text-[10px]">
                            Crate / Event
                          </span>
                          <span className="text-white/90 font-semibold">
                            {ch.crateName}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-start gap-2 text-xs">
                        <Crosshair className="w-4 h-4 text-[#7c3aed] shrink-0 mt-0.5" />
                        <div>
                          <span className="text-white/45 uppercase font-bold tracking-[0.08em] block text-[10px]">
                            Target Item
                          </span>
                          <span className="text-white/90 font-semibold">
                            {ch.targetItem}
                          </span>
                        </div>
                      </div>
                    </div>

                    <p className="text-[12px] text-white/60 leading-relaxed">
                      {ch.rules}
                    </p>
                  </div>
                </div>

                {/* Lower band */}
                <div
                  className={`${
                    isEnded ? 'ls-card-band-magenta' : 'ls-card-band-violet'
                  } p-4`}
                >
                  {isEnded ? (
                    <div className="rounded-lg bg-black/55 border border-white/10 px-3 py-2 flex items-center justify-between text-xs">
                      <span className="text-white/50 font-bold uppercase tracking-[0.1em]">
                        CLAIMED BY
                      </span>
                      <span className="font-extrabold text-[#f6c453]">
                        {ch.claimedBy}
                      </span>
                    </div>
                  ) : alreadySubmitted ? (
                    <div className="w-full py-2.5 rounded-lg bg-[#09ae28]/20 border border-[#09ae28]/50 text-[#4ade80] text-xs font-bold uppercase tracking-[0.1em] inline-flex items-center justify-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>CLAIM SUBMITTED</span>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onSelectChallenge(ch)}
                      className="w-full py-2.5 rounded-lg bg-[#240037] hover:bg-[#380056] border border-[#7c3aed]/50 text-white text-xs font-bold uppercase tracking-[0.1em] inline-flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-[#a78bfa]" />
                      <span>SUBMIT CLAIM</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* 4-Column How Challenges Work Strip */}
      <section className="pt-4">
        <h2 className="font-display text-[28px] tracking-[0.05em] text-white mb-4">
          HOW CHALLENGES WORK
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { num: '1', title: 'CHECK BOUNTIES', desc: 'Review active target items and stream lobby goals before playing.' },
            { num: '2', title: 'HIT THE TARGET', desc: 'Complete the listed objective using creator code VEXEN or in viewer lobbies.' },
            { num: '3', title: 'SEND PROOF', desc: 'Paste your clip URL or round ID right here or in Discord #challenge-claims.' },
            { num: '4', title: 'COLLECT REWARD', desc: 'First verified community member locks the bounty and appears on the hall.' },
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
