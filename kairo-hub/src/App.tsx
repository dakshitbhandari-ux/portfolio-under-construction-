import { useState } from 'react';
import { ArrowUpRight, Check, Copy, X } from 'lucide-react';
import type { KairoTab } from './data/kairoData';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import {
  CrewView,
  LeaderboardView,
  RewardsView,
  SprintView,
  VaultView,
} from './components/SubPages';

export function App() {
  const [activeTab, setActiveTab] = useState<KairoTab>('home');
  const [signupOpen, setSignupOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [toast, setToast] = useState<{ title: string; desc: string } | null>(null);

  const navigate = (tab: KairoTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const showToast = (title: string, desc: string) => {
    setToast({ title, desc });
    window.setTimeout(() => setToast(null), 3500);
  };

  const copyCode = () => {
    try {
      navigator.clipboard?.writeText('KAIRO');
    } catch {
      // ignore clipboard restriction
    }
    setCopied(true);
    showToast('Creator Code Copied: KAIRO', 'Use code KAIRO in the demo hub to track race points.');
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#030c0b] text-[#f0fff8]">
      {/* Hidden SVG Fractal-Noise Rough Brush Edge Filter (signature jkolby.com detail) */}
      <svg className="pointer-events-none fixed h-0 w-0" aria-hidden="true">
        <defs>
          <filter id="creator-brush-edge" x="-6%" y="-6%" width="112%" height="112%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.02 0.28"
              numOctaves="1"
              seed="5"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="3.2"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      <Header
        activeTab={activeTab}
        onSelectTab={navigate}
        onOpenSignup={() => setSignupOpen(true)}
      />

      <main className="flex-1">
        {activeTab === 'home' && (
          <HomePage
            onNavigate={navigate}
            onOpenSignup={() => setSignupOpen(true)}
            onShowToast={showToast}
          />
        )}
        {activeTab === 'leaderboard' && (
          <LeaderboardView onOpenSignup={() => setSignupOpen(true)} />
        )}
        {activeTab === 'rewards' && <RewardsView onOpenSignup={() => setSignupOpen(true)} />}
        {activeTab === 'crew' && <CrewView onShowToast={showToast} />}
        {activeTab === 'sprint' && <SprintView />}
        {activeTab === 'vault' && <VaultView onShowToast={showToast} />}
      </main>

      {/* Minimal Single-Row Legal Footer (matching jkolby.com) */}
      <footer className="border-t border-[#b5cebd]/15 bg-[#020807] py-6">
        <div className="mx-auto flex max-w-[1300px] flex-col items-center justify-between gap-3 px-5 text-xs sm:flex-row sm:px-8">
          <span className="font-condensed text-sm font-bold uppercase tracking-[0.14em] text-[#c5d0ca]">
            THE CREW × VEXA
          </span>
          <p className="text-center text-[11px] text-[#7c9489]">
            Self-initiated portfolio demo concept · 18+ notice where applicable · No real-money
            gambling or payments.
          </p>
          <button
            type="button"
            onClick={() => navigate('rewards')}
            className="inline-flex items-center gap-1 font-semibold text-[#94edc8] transition hover:text-[#53fc18]"
          >
            <span>Reward details</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </footer>

      {/* Signup / Creator Code Modal */}
      {signupOpen && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          onClick={() => setSignupOpen(false)}
        >
          <div
            className="arena-card w-full max-w-md p-6 sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="font-condensed text-xs font-bold uppercase tracking-[0.2em] text-[#94edc8]">
                  CREATOR ACCESS
                </p>
                <h2 className="heading-condensed mt-1 text-3xl text-[#f0fff8]">
                  JOIN WITH CODE KAIRO
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSignupOpen(false)}
                className="rounded-lg border border-[#b8c2a8]/25 bg-[#050d0a] p-1.5 text-[#9ab0a5] hover:text-white"
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-3 text-xs leading-relaxed text-[#a6b5a9]">
              Copy creator code <strong className="text-[#edcf77]">KAIRO</strong> to preview the
              $25,000 Monthly Race, 90% commission-back tracker, and club perks. (Portfolio demo —
              no real credentials or deposits collected.)
            </p>

            <button
              type="button"
              onClick={copyCode}
              className="mt-5 flex w-full items-center justify-between rounded-xl border border-[#edcf77]/45 bg-[#050d0a] px-4 py-3 font-condensed text-2xl font-bold italic tracking-wider text-[#edcf77] transition hover:border-[#53fc18]"
            >
              <span>KAIRO</span>
              <span className="inline-flex items-center gap-1.5 font-sans text-xs font-semibold not-italic text-[#94edc8]">
                {copied ? <Check className="h-4 w-4 text-[#53fc18]" /> : <Copy className="h-4 w-4" />}
                {copied ? 'Copied' : 'Copy Code'}
              </span>
            </button>

            <div className="mt-5 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setSignupOpen(false);
                  navigate('leaderboard');
                }}
                className="gold-btn py-2.5 text-xs"
              >
                View Race ↗
              </button>
              <button
                type="button"
                onClick={() => {
                  setSignupOpen(false);
                  navigate('rewards');
                }}
                className="signup-btn py-2.5 text-xs"
              >
                Explore Rewards
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Subtle Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-[80] max-w-xs rounded-xl border border-[#53fc18]/45 bg-[#07150f]/95 p-3.5 shadow-2xl backdrop-blur-md">
          <p className="text-xs font-bold text-[#f0fff8]">{toast.title}</p>
          <p className="mt-0.5 text-[11px] text-[#9ab0a5]">{toast.desc}</p>
        </div>
      )}
    </div>
  );
}

export default App;
