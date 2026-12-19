import { useState } from 'react';
import { Coins, Play, Sparkles, UserCheck, X } from 'lucide-react';
import type { ChallengeItem, VideoHighlight } from '../data/mockData';

interface LoginModalProps {
  open: boolean;
  onClose: () => void;
  onLogin: (username: string) => void;
}

export function LoginModal({ open, onClose, onLogin }: LoginModalProps) {
  const [handle, setHandle] = useState('milo99');

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="ls-card w-full max-w-[420px] border-[#7c3aed]/60 shadow-[0_0_40px_rgba(124,58,237,0.35)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-5 flex items-center justify-between border-b border-white/[0.08]">
          <div>
            <h2 className="font-display text-[28px] leading-none text-white tracking-[0.05em]">
              COMMUNITY LOGIN
            </h2>
            <p className="text-xs text-white/55 mt-1">
              Sign in with a local demo handle — no password needed
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close login modal"
            className="p-1.5 rounded-lg bg-white/[0.05] text-white/70 hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            onLogin(handle.trim() || 'milo99');
          }}
          className="ls-card-band-violet p-5 space-y-4"
        >
          <div>
            <label
              htmlFor="ls-handle"
              className="block text-[11px] font-bold uppercase tracking-[0.12em] text-white/65 mb-1.5"
            >
              Creator Hub Handle
            </label>
            <input
              id="ls-handle"
              type="text"
              value={handle}
              onChange={(e) => setHandle(e.target.value)}
              maxLength={20}
              className="w-full h-11 px-3.5 rounded-lg bg-black/70 border border-white/15 focus:border-[#7c3aed] focus:outline-none text-sm text-white"
            />
          </div>

          <div className="rounded-lg bg-black/50 border border-[#0082c3]/35 px-3.5 py-2.5 flex items-center justify-between text-xs">
            <span className="text-white/70">Starter Demo Balance</span>
            <span className="inline-flex items-center gap-1.5 font-extrabold text-[#00a6f4] tabular-nums">
              <Coins className="w-3.5 h-3.5 text-[#0082c3]" />
              24,500 PTS
            </span>
          </div>

          <button
            type="submit"
            className="w-full h-11 rounded-lg bg-[#7c3aed] hover:bg-[#6d28d9] text-white text-xs font-bold uppercase tracking-[0.1em] inline-flex items-center justify-center gap-2 transition-all cursor-pointer shadow-[0_0_20px_rgba(124,58,237,0.4)]"
          >
            <UserCheck className="w-4 h-4" />
            <span>ENTER HUB</span>
          </button>
        </form>
      </div>
    </div>
  );
}

interface VideoModalProps {
  video: VideoHighlight | null;
  onClose: () => void;
}

export function VideoModal({ video, onClose }: VideoModalProps) {
  if (!video) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="ls-card w-full max-w-[720px] border-[#7c3aed]/55"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-video bg-black overflow-hidden">
          <img
            src={video.image}
            alt={video.title}
            className="w-full h-full object-cover opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close video preview"
            className="absolute top-3 right-3 w-9 h-9 rounded-lg bg-black/75 border border-white/15 flex items-center justify-center text-white hover:bg-black cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
            <div className="w-16 h-16 rounded-full ls-grad-brand flex items-center justify-center shadow-[0_0_32px_rgba(124,58,237,0.75)] mb-3">
              <Play className="w-7 h-7 fill-white text-white ml-1" />
            </div>
            <span className="px-3 py-1 rounded-full bg-black/75 border border-white/15 text-[11px] font-bold uppercase tracking-[0.12em] text-white/85">
              {video.platform} Highlight Preview · {video.duration}
            </span>
          </div>
        </div>

        <div className="ls-card-band-violet p-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-[26px] leading-tight text-white">
              {video.title}
            </h3>
            <p className="text-xs text-white/60 mt-1">
              {video.views} · Published {video.published}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-[#240037] border border-[#7c3aed]/50 text-xs font-bold uppercase tracking-[0.1em] text-white cursor-pointer"
          >
            CLOSE
          </button>
        </div>
      </div>
    </div>
  );
}

interface ChallengeModalProps {
  challenge: ChallengeItem | null;
  onClose: () => void;
  onSubmit: (challengeId: string, proofUrl: string) => void;
}

export function ChallengeModal({
  challenge,
  onClose,
  onSubmit,
}: ChallengeModalProps) {
  const [proof, setProof] = useState('https://clips.vexen.gg/round-89412');

  if (!challenge) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="ls-card w-full max-w-[460px] border-[#7c3aed]/60"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-5 flex items-center justify-between border-b border-white/[0.08]">
          <div>
            <span className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#ff6cb7]">
              {challenge.reward}
            </span>
            <h2 className="font-display text-[28px] leading-none text-white mt-0.5">
              {challenge.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close claim modal"
            className="p-1.5 rounded-lg bg-white/[0.05] text-white/70 hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSubmit(challenge.id, proof.trim());
          }}
          className="ls-card-band-violet p-5 space-y-4"
        >
          <div className="text-xs text-white/75 space-y-1 bg-black/45 rounded-lg p-3 border border-white/10">
            <p>
              <strong className="text-white">Crate / Event:</strong> {challenge.crateName}
            </p>
            <p>
              <strong className="text-white">Target:</strong> {challenge.targetItem}
            </p>
          </div>

          <div>
            <label
              htmlFor="ch-proof"
              className="block text-[11px] font-bold uppercase tracking-[0.12em] text-white/65 mb-1.5"
            >
              Clip URL or Round Replay ID
            </label>
            <input
              id="ch-proof"
              type="text"
              value={proof}
              onChange={(e) => setProof(e.target.value)}
              required
              className="w-full h-11 px-3.5 rounded-lg bg-black/70 border border-white/15 focus:border-[#7c3aed] focus:outline-none text-sm text-white"
            />
          </div>

          <button
            type="submit"
            className="w-full h-11 rounded-lg bg-[#7c3aed] hover:bg-[#6d28d9] text-white text-xs font-bold uppercase tracking-[0.1em] inline-flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            <span>SUBMIT BOUNTY CLAIM</span>
          </button>
        </form>
      </div>
    </div>
  );
}
