import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Calendar, Trophy, Upload, UserPlus, Users } from 'lucide-react';
import { useArena } from '../context/ArenaContext';
import { BracketView } from '../components/BracketView';
import { SubmitClipModal } from '../components/SubmitClipModal';

export function TournamentsPage() {
  const { state, activeProfile, registerForTournament } = useArena();
  const [params, setParams] = useSearchParams();
  const selectedId = params.get('id') ?? state.competitions[0]?.id ?? '';
  const [activeId, setActiveId] = useState(selectedId);
  const [submitOpen, setSubmitOpen] = useState(false);

  useEffect(() => {
    if (selectedId && selectedId !== activeId) {
      setActiveId(selectedId);
    }
  }, [selectedId, activeId]);

  const activeComp = state.competitions.find((c) => c.id === activeId) ?? state.competitions[0];
  const isRegistered = activeComp?.participantIds.includes(activeProfile.id) ?? false;

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col gap-8">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#282A30] pb-6">
        <div>
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#00D9FF]">
            Single-Elimination Engine (4 · 8 · 16 · 32)
          </p>
          <h1 className="font-display text-4xl sm:text-6xl text-[#F5F5F5] mt-1">Tournaments</h1>
        </div>
        <button
          type="button"
          onClick={() => setSubmitOpen(true)}
          className="min-h-[46px] px-5 cf-cut-btn cf-streak-wrap bg-[#FF5722] hover:bg-[#FF8A00] text-[#090909] font-heading text-xs font-bold uppercase tracking-[0.14em] inline-flex items-center gap-2 cursor-pointer"
        >
          <Upload className="w-4 h-4" />
          Submit Clip
        </button>
      </div>

      {/* Tournament Cards Selector */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {state.competitions.map((c) => {
          const active = c.id === activeComp?.id;
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => {
                setActiveId(c.id);
                setParams({ id: c.id });
              }}
              className={`cf-cut p-5 text-left border transition-colors cursor-pointer flex flex-col gap-3 ${
                active
                  ? 'bg-[#17181B] border-[#FF5722]'
                  : 'bg-[#111214] border-[#282A30] hover:border-[#393C46]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] px-2 py-0.5 bg-[#090909] border border-[#282A30] text-[#FF8A00]">
                  {c.branding.badgeText}
                </span>
                <span
                  className={`font-mono-tech text-[10px] uppercase tracking-[0.14em] ${
                    c.status === 'live'
                      ? 'text-[#42FF87]'
                      : c.status === 'registration'
                      ? 'text-[#00D9FF]'
                      : 'text-[#94979E]'
                  }`}
                >
                  {c.status}
                </span>
              </div>
              <h2 className="font-display text-2xl text-[#F5F5F5]">{c.title}</h2>
              <p className="text-xs text-[#94979E] line-clamp-2">{c.description}</p>
              <div className="flex items-center gap-4 pt-2 border-t border-[#282A30] font-mono-tech text-[10.5px] text-[#94979E]">
                <span className="flex items-center gap-1">
                  <Users className="w-3.5 h-3.5 text-[#00D9FF]" />
                  {c.participantIds.length}/{c.maxParticipants}
                </span>
                <span className="flex items-center gap-1">
                  <Trophy className="w-3.5 h-3.5 text-[#FF5722]" />
                  {c.category}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Tournament Detail + Bracket */}
      {activeComp && (
        <section className="flex flex-col gap-5">
          <div className="cf-cut bg-[#111214] border border-[#282A30] p-6 flex flex-wrap items-center justify-between gap-4">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-3 font-mono-tech text-[10.5px] uppercase text-[#94979E]">
                <span className="text-[#FF8A00]">{activeComp.maxParticipants}-Seed Single Elimination</span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" /> Clip Max {activeComp.clipMaxSeconds}s
                </span>
                <span>Tie-break: {activeComp.tieBreakRule.replace('_', ' ')}</span>
              </div>
              <h2 className="font-display text-3xl text-[#F5F5F5] mt-1">{activeComp.title}</h2>
              <p className="text-sm text-[#94979E] mt-1">{activeComp.description}</p>
            </div>

            {activeComp.status === 'registration' && (
              <button
                type="button"
                disabled={isRegistered || activeComp.participantIds.length >= activeComp.maxParticipants}
                onClick={() => registerForTournament(activeComp.id)}
                className={`min-h-[44px] px-5 cf-cut-btn font-heading text-xs font-bold uppercase tracking-[0.12em] inline-flex items-center gap-2 ${
                  isRegistered
                    ? 'bg-[#42FF87]/15 border border-[#42FF87] text-[#42FF87] cursor-default'
                    : 'bg-[#00D9FF] hover:bg-[#66e7ff] text-[#090909] cursor-pointer'
                }`}
              >
                <UserPlus className="w-4 h-4" />
                {isRegistered ? 'Registered' : activeComp.participantIds.length >= activeComp.maxParticipants ? 'Bracket Full' : 'Register Spot'}
              </button>
            )}
          </div>

          <BracketView competition={activeComp} />
        </section>
      )}

      <SubmitClipModal open={submitOpen} defaultCompetitionId={activeComp?.id} onClose={() => setSubmitOpen(false)} />
    </div>
  );
}
