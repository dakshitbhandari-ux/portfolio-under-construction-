import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Swords, Trophy, X } from 'lucide-react';
import { useArena } from '../context/ArenaContext';
import { getBattleStatusMeta } from '../lib/battleStatus';
import { Avatar } from './Avatar';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
}

export function SearchModal({ open, onClose }: SearchModalProps) {
  const { state } = useArena();
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const battles = state.battles
      .filter((b) => !q || b.battleCode.toLowerCase().includes(q) || b.roundLabel.toLowerCase().includes(q) || b.category.toLowerCase().includes(q))
      .slice(0, 5);
    const competitions = state.competitions
      .filter((c) => !q || c.title.toLowerCase().includes(q) || c.category.toLowerCase().includes(q))
      .slice(0, 3);
    const profiles = state.profiles
      .filter((p) => !q || p.username.toLowerCase().includes(q) || p.displayName.toLowerCase().includes(q))
      .slice(0, 6);
    return { battles, competitions, profiles };
  }, [query, state.battles, state.competitions, state.profiles]);

  if (!open) return null;

  const go = (path: string) => {
    navigate(path);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[75] bg-black/78 backdrop-blur-sm flex items-start justify-center pt-20 px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Search Clashframe"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[640px] cf-cut bg-[#111214] border border-[#3F434F] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#282A30] bg-[#17181B]">
          <Search className="w-4 h-4 text-[#FF5722] shrink-0" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search battles, tournaments, or competitors..."
            className="w-full bg-transparent text-base text-[#F5F5F5] placeholder-[#B2B6C0] focus:outline-none"
          />
          <button type="button" onClick={onClose} className="p-1.5 text-[#B2B6C0] hover:text-[#F5F5F5] cursor-pointer" aria-label="Close search">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 max-h-[62vh] overflow-y-auto flex flex-col gap-5">
          {results.battles.length > 0 && (
            <div>
              <p className="font-heading text-xs font-bold tracking-[0.14em] uppercase text-[#B2B6C0] mb-2">Battles</p>
              <div className="flex flex-col gap-1.5">
                {results.battles.map((b) => {
                  const meta = getBattleStatusMeta(b);
                  return (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => go(`/battles/${b.id}`)}
                      className="flex items-center justify-between px-3.5 py-2.5 bg-[#17181B] border border-[#282A30] hover:border-[#FF5722] text-left transition-colors cursor-pointer"
                    >
                      <span className="flex items-center gap-2.5 text-sm text-[#F5F5F5]">
                        <Swords className="w-4 h-4 text-[#FF5722]" />
                        <span className="font-mono-tech text-xs text-[#FF8A00]">{b.battleCode}</span>
                        <span>{b.roundLabel}</span>
                      </span>
                      <span className="font-mono-tech text-xs uppercase text-[#B2B6C0]">{meta.badgeLabel}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {results.competitions.length > 0 && (
            <div>
              <p className="font-heading text-xs font-bold tracking-[0.14em] uppercase text-[#B2B6C0] mb-2">Tournaments</p>
              <div className="flex flex-col gap-1.5">
                {results.competitions.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => go(`/tournaments?id=${c.id}`)}
                    className="flex items-center justify-between px-3.5 py-2.5 bg-[#17181B] border border-[#282A30] hover:border-[#00D9FF] text-left transition-colors cursor-pointer"
                  >
                    <span className="flex items-center gap-2.5 text-sm text-[#F5F5F5]">
                      <Trophy className="w-4 h-4 text-[#00D9FF]" />
                      <span>{c.title}</span>
                    </span>
                    <span className="font-mono-tech text-xs text-[#B2B6C0]">{c.maxParticipants} Competitors</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {results.profiles.length > 0 && (
            <div>
              <p className="font-heading text-xs font-bold tracking-[0.14em] uppercase text-[#B2B6C0] mb-2">Competitors</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {results.profiles.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => go(`/profile/${p.id}`)}
                    className="flex items-center gap-3 px-3 py-2 bg-[#17181B] border border-[#282A30] hover:border-[#42FF87] text-left transition-colors cursor-pointer"
                  >
                    <Avatar profile={p} sizeClass="w-8 h-8" />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#F5F5F5] truncate">{p.displayName}</p>
                      <p className="font-mono-tech text-xs text-[#B2B6C0]">@{p.username}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
