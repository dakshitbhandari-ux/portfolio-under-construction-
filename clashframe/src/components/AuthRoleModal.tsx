import { useState } from 'react';
import { Eye, RotateCcw, ShieldCheck, Radio, X } from 'lucide-react';
import { useArena } from '../context/ArenaContext';
import { supabase } from '../lib/supabase';
import type { UserRole } from '../types';

interface AuthRoleModalProps {
  open: boolean;
  onClose: () => void;
}

const ROLE_CARDS: { role: UserRole; label: string; desc: string; icon: typeof Eye; accent: string }[] = [
  {
    role: 'viewer',
    label: 'Explore as Viewer',
    desc: 'Watch gameplay clips, vote in live battles, explore brackets, and view competitor profiles.',
    icon: Eye,
    accent: '#00D9FF',
  },
  {
    role: 'creator',
    label: 'Explore as Creator',
    desc: 'Create new tournaments, review clip submissions, manage live rounds, and customize stream overlays.',
    icon: Radio,
    accent: '#FF5722',
  },
  {
    role: 'moderator',
    label: 'Explore as Moderator',
    desc: 'Approve or reject clip submissions, resolve tied battles, and keep tournament brackets moving.',
    icon: ShieldCheck,
    accent: '#42FF87',
  },
];

export function AuthRoleModal({ open, onClose }: AuthRoleModalProps) {
  const { state, isConnectedMode, switchRole, resetDemo, pushToast } = useArena();
  const [email, setEmail] = useState('');
  const [busy, setBusy] = useState(false);

  if (!open) return null;

  const handleMagicLink = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase || !email.trim()) return;
    setBusy(true);
    const { error } = await supabase.auth.signInWithOtp({ email: email.trim() });
    setBusy(false);
    if (error) {
      pushToast('red', 'Sign-In Error', error.message);
    } else {
      pushToast('green', 'Magic Link Sent', `Check ${email.trim()} to finish signing in.`);
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-[75] bg-black/78 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Demo Mode Role Selector"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[540px] cf-cut bg-[#111214] border border-[#3F434F] shadow-2xl p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#282A30]">
          <div>
            <p className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#FF8A00]">
              {isConnectedMode ? 'Account Sign In' : 'Interactive Demo Mode'}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl text-[#F5F5F5] mt-1">
              {isConnectedMode ? 'Sign In to Clashframe' : 'Choose Your View'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-[#B2B6C0] hover:text-[#F5F5F5] cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {isConnectedMode ? (
          <form onSubmit={handleMagicLink} className="mt-5 flex flex-col gap-3">
            <p className="text-sm text-[#B2B6C0]">
              Enter your email to receive a passwordless sign-in link.
            </p>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="creator@example.com"
              className="px-4 py-3 bg-[#17181B] border border-[#3F434F] text-base text-[#F5F5F5] focus:border-[#00D9FF] focus:outline-none"
            />
            <button
              type="submit"
              disabled={busy}
              className="min-h-[46px] cf-cut-btn bg-[#FF5722] hover:bg-[#FF8A00] text-[#090909] font-heading text-sm font-bold uppercase tracking-[0.1em] disabled:opacity-60 cursor-pointer"
            >
              {busy ? 'Sending...' : 'Send Sign-In Link'}
            </button>
          </form>
        ) : (
          <div className="mt-5 flex flex-col gap-3">
            <p className="text-sm text-[#B2B6C0] leading-relaxed">
              Demo mode uses sample competition data stored inside your browser so you can safely test voting,
              tournament setup, moderation, and stream overlays. Changes stay private to your browser.
            </p>
            {ROLE_CARDS.map((card) => {
              const Icon = card.icon;
              const active = state.role === card.role;
              return (
                <button
                  key={card.role}
                  type="button"
                  onClick={() => {
                    switchRole(card.role);
                    onClose();
                  }}
                  className={`flex items-start gap-3.5 p-4 border text-left transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#17181B] border-[#F5F5F5]'
                      : 'bg-[#0D0E11] border-[#282A30] hover:border-[#3F434F]'
                  }`}
                >
                  <span
                    className="w-10 h-10 flex items-center justify-center shrink-0 cf-cut-sm bg-[#090909] border"
                    style={{ borderColor: card.accent }}
                  >
                    <Icon className="w-5 h-5" style={{ color: card.accent }} />
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-heading text-base font-bold text-[#F5F5F5]">{card.label}</span>
                      {active && (
                        <span className="font-mono-tech text-xs uppercase px-2 py-0.5 bg-[#42FF87]/15 text-[#42FF87]">
                          Active
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-[#B2B6C0] mt-1 leading-snug">{card.desc}</p>
                  </div>
                </button>
              );
            })}
          </div>
        )}

        <div className="mt-5 pt-4 border-t border-[#282A30] flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              resetDemo();
              onClose();
            }}
            className="inline-flex items-center gap-2 min-h-[42px] px-3.5 border border-[#3F434F] hover:border-[#FF4655] text-xs font-heading font-semibold uppercase tracking-[0.08em] text-[#B2B6C0] hover:text-[#FF4655] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            Reset Demo
          </button>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[42px] px-5 text-sm font-heading font-semibold uppercase tracking-[0.08em] text-[#F5F5F5] hover:text-[#FF5722] cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
