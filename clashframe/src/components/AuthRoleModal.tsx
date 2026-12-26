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
    desc: 'Watch head-to-head clips, cast live votes with duplicate protection, and climb community points.',
    icon: Eye,
    accent: '#00D9FF',
  },
  {
    role: 'creator',
    label: 'Explore as Creator',
    desc: 'Full Control Room access: launch tournaments, seed brackets, approve clips, and customize OBS overlays.',
    icon: Radio,
    accent: '#FF5722',
  },
  {
    role: 'moderator',
    label: 'Explore as Moderator',
    desc: 'Review clip submissions, force-close expired battles, and resolve tie-break draws.',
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
      pushToast('green', 'Magic Link Sent', `Check ${email.trim()} to sign in.`);
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-[75] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Session & Demo Role Switcher"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[540px] cf-cut bg-[#111214] border border-[#393C46] shadow-2xl p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#282A30]">
          <div>
            <p className="font-mono-tech text-[10.5px] uppercase tracking-[0.2em] text-[#FF5722]">
              {isConnectedMode ? 'Supabase Auth' : 'Portfolio Demonstration Mode'}
            </p>
            <h2 className="font-display text-2xl text-[#F5F5F5] mt-1">
              {isConnectedMode ? 'Sign In to Clashframe' : 'Choose Active Role'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-[#94979E] hover:text-[#F5F5F5] cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {isConnectedMode ? (
          <form onSubmit={handleMagicLink} className="mt-5 flex flex-col gap-3">
            <p className="text-sm text-[#94979E]">
              Enter your email to receive a passwordless sign-in link backed by Supabase Auth.
            </p>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="creator@example.com"
              className="px-4 py-3 bg-[#17181B] border border-[#282A30] text-sm text-[#F5F5F5] focus:border-[#00D9FF] focus:outline-none"
            />
            <button
              type="submit"
              disabled={busy}
              className="min-h-[44px] cf-cut-btn bg-[#FF5722] hover:bg-[#FF8A00] text-[#090909] font-heading text-xs font-bold uppercase tracking-[0.14em] disabled:opacity-60 cursor-pointer"
            >
              {busy ? 'Sending...' : 'Send Sign-In Link'}
            </button>
          </form>
        ) : (
          <div className="mt-5 flex flex-col gap-3">
            <p className="text-xs text-[#94979E] leading-relaxed">
              Supabase environment variables are not configured in this preview build, so Clashframe runs in an
              isolated <span className="text-[#F5F5F5]">Demo Mode</span> synced live across tabs via{' '}
              <span className="font-mono-tech text-[#00D9FF]">BroadcastChannel</span>. No fake authentication occurs.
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
                      : 'bg-[#0D0E11] border-[#282A30] hover:border-[#393C46]'
                  }`}
                >
                  <span
                    className="w-9 h-9 flex items-center justify-center shrink-0 cf-cut-sm bg-[#090909] border"
                    style={{ borderColor: card.accent }}
                  >
                    <Icon className="w-4 h-4" style={{ color: card.accent }} />
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-heading text-sm font-bold text-[#F5F5F5]">{card.label}</span>
                      {active && (
                        <span className="font-mono-tech text-[9.5px] uppercase tracking-[0.14em] px-2 py-0.5 bg-[#42FF87]/15 text-[#42FF87]">
                          Active
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#94979E] mt-1 leading-relaxed">{card.desc}</p>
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
            className="inline-flex items-center gap-2 px-3 py-2 border border-[#282A30] hover:border-[#FF3547] text-xs font-mono-tech uppercase tracking-[0.12em] text-[#94979E] hover:text-[#FF3547] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Demo
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-heading font-semibold uppercase tracking-[0.12em] text-[#F5F5F5] hover:text-[#FF5722] cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
