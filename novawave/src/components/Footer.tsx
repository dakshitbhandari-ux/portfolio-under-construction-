import React, { useState } from 'react';
import {
  ExternalLink,
  Globe,
  MessageSquare,
  Radio,
  ShieldCheck,
  Tv,
  X,
  Youtube,
} from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import type { ViewMode } from '../types';
import { BrandLogo } from './BrandLogo';

type LegalDocKey = 'terms' | 'privacy' | 'responsible';

const LEGAL_DOCS: Record<LegalDocKey, { title: string; paragraphs: string[] }> = {
  terms: {
    title: 'Terms & Conditions (Portfolio Demo)',
    paragraphs: [
      'NOVAWAVE — The Creator Club is a self-initiated portfolio concept and interactive software demonstration designed and developed by Dakshit Bhandari.',
      'All points, reward pools, prize valuations, leaderboard standings, giveaway entries, and account balances are fictional demonstration values stored locally in your browser. No real-money deposits, purchases, gambling, or monetary redemptions are offered or supported.',
      'By interacting with this demo interface, you acknowledge that all claims, raffle tickets, and admin modifications exist solely to demonstrate full-stack UI/UX product architecture.',
    ],
  },
  privacy: {
    title: 'Privacy Policy (Zero-Tracking Demo)',
    paragraphs: [
      'This demonstration application does not collect real passwords, government IDs, credit cards, or personal financial information.',
      'Any custom demo username, profile settings, reward claims, or admin adjustments you make are saved strictly in your browser’s localStorage so your session persists across refreshes. You can clear all local demo state at any time via the Reset Demo Data button inside the Admin Dashboard.',
    ],
  },
  responsible: {
    title: 'Responsible-Play & Community Integrity',
    paragraphs: [
      'Creator communities thrive when entertainment stays healthy, transparent, and balanced. While NovaWave itself does not offer gambling or real-money wagering, platforms in the gaming & creator-rewards ecosystem must prioritize age compliance and responsible participation.',
      'Where applicable on third-party gaming or creator platforms, participation is strictly limited to adults meeting the legal age requirement in their jurisdiction (18+ or 21+ as locally required) and subject to regional eligibility laws.',
      'If you or someone you know needs support regarding gaming or gambling habits, free confidential resources such as BeGambleAware.org, GamCare, and NCPG (1-800-522-4700) are available 24/7.',
    ],
  },
};

export const Footer: React.FC = () => {
  const { setViewMode, pushToast } = usePlatform();
  const [legalDoc, setLegalDoc] = useState<LegalDocKey | null>(null);

  const navigateView = (mode: ViewMode) => {
    setViewMode(mode);
  };

  const handleSocialClick = (platform: string) => {
    pushToast(
      'info',
      `${platform} Community Link (Placeholder)`,
      `In production, this links directly to the verified NovaWave ${platform} channel.`
    );
  };

  return (
    <footer className="border-t border-[#1e2a3d] bg-[#050a16] pt-12 pb-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <BrandLogo onClick={() => navigateView('home')} />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              Compete. Earn Rewards. Level Up Together. A flagship creator rewards, leaderboard, and
              community engagement concept built as a self-initiated portfolio project.
            </p>

            {/* Social Placeholders */}
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              {[
                { label: 'Discord', icon: MessageSquare },
                { label: 'Kick', icon: Radio },
                { label: 'Twitch', icon: Tv },
                { label: 'YouTube', icon: Youtube },
                { label: 'X / Social', icon: Globe },
              ].map((social) => {
                const Icon = social.icon;
                return (
                  <button
                    key={social.label}
                    type="button"
                    onClick={() => handleSocialClick(social.label)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-xs font-medium text-slate-300 transition hover:border-blue-400/40 hover:bg-white/[0.07] hover:text-white"
                    aria-label={`${social.label} placeholder link`}
                  >
                    <Icon className="h-3.5 w-3.5 text-sky-400" />
                    {social.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.18em] text-slate-300">
              Platform
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              {[
                { label: 'Home Hub', mode: 'home' as ViewMode },
                { label: 'Live Leaderboard', mode: 'leaderboard' as ViewMode },
                { label: 'VIP Rank Rewards', mode: 'rank_rewards' as ViewMode },
                { label: 'Community Jackpot', mode: 'jackpot' as ViewMode },
                { label: 'Rewards Vault', mode: 'rewards' as ViewMode },
                { label: 'Raffles & Giveaways', mode: 'raffles' as ViewMode },
                { label: 'Stream Schedule', mode: 'schedule' as ViewMode },
                { label: 'Recent Winners', mode: 'winners' as ViewMode },
                { label: 'FAQ', mode: 'faq' as ViewMode },
              ].map((link) => (
                <li key={link.mode}>
                  <button
                    type="button"
                    onClick={() => navigateView(link.mode)}
                    className="transition hover:text-white"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Dashboards & Legal */}
          <div className="md:col-span-4">
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.18em] text-slate-300">
              Dashboards &amp; Policies
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li>
                <button
                  type="button"
                  onClick={() => setViewMode('member')}
                  className="transition hover:text-white"
                >
                  Member Dashboard (Demo)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setViewMode('admin')}
                  className="transition hover:text-white"
                >
                  Admin Console (Demo)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setLegalDoc('terms')}
                  className="transition hover:text-white"
                >
                  Terms &amp; Conditions
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setLegalDoc('privacy')}
                  className="transition hover:text-white"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setLegalDoc('responsible')}
                  className="transition hover:text-white"
                >
                  Responsible-Play Information
                </button>
              </li>
            </ul>

            <a
              href="https://dakshit-creator-studio.embarko.app"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-1.5 rounded-xl border border-blue-500/30 bg-blue-500/10 px-3.5 py-2 text-xs font-semibold text-sky-300 transition hover:bg-blue-500/20"
            >
              Built by Dakshit Bhandari
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Compliance, Age & Portfolio Disclaimer Bar */}
        <div className="mt-10 rounded-2xl border border-white/[0.08] bg-[#080c17] p-4 sm:p-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
            <div className="flex items-center gap-2 shrink-0">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-amber-400/35 bg-amber-500/15 font-mono text-xs font-bold text-amber-300">
                18+
              </span>
              <ShieldCheck className="h-5 w-5 text-emerald-400" />
            </div>
            <p className="text-xs leading-relaxed text-slate-400">
              <strong className="text-slate-200">
                Age, Jurisdiction &amp; Responsible-Play Notice:
              </strong>{' '}
              NOVAWAVE — The Creator Club is a{' '}
              <strong className="text-slate-200">
                self-initiated portfolio concept &amp; UI demonstration
              </strong>
              , not a live gambling, betting, or real-money payment service. All leaderboards, reward
              pools, and raffles use fictional demo data. On live third-party creator-affiliate
              platforms, participation requires meeting applicable age (18+/21+) and jurisdiction
              eligibility rules. Play responsibly — help is available at{' '}
              <button
                type="button"
                onClick={() => setLegalDoc('responsible')}
                className="underline decoration-sky-400/60 underline-offset-2 hover:text-white"
              >
                Responsible-Play Information
              </button>
              .
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-2 text-xs text-slate-500 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} NOVAWAVE — The Creator Club (Portfolio Demo).</p>
          <p>Self-initiated concept project • Crafted with React, TypeScript &amp; Tailwind CSS.</p>
        </div>
      </div>

      {/* Legal & Responsible Play Modal */}
      {legalDoc && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          onClick={() => setLegalDoc(null)}
        >
          <div
            className="animate-modal w-full max-w-lg rounded-3xl border border-slate-700/60 bg-[#0b101f] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <h3 className="font-display text-xl font-bold text-white">
                {LEGAL_DOCS[legalDoc].title}
              </h3>
              <button
                type="button"
                onClick={() => setLegalDoc(null)}
                className="rounded-xl border border-white/10 bg-white/5 p-2 text-slate-400 hover:text-white"
                aria-label="Close legal notice"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-300">
              {LEGAL_DOCS[legalDoc].paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setLegalDoc(null)}
                className="rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 px-5 py-2 text-sm font-semibold text-white"
              >
                Understood
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};
