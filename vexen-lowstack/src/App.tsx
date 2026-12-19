import { useCallback, useState } from 'react';
import {
  CheckCircle2,
  Compass,
  Tag,
  Trophy,
} from 'lucide-react';
import { BackgroundWaves } from './components/BackgroundWaves';
import { BrandMark } from './components/BrandMark';
import { ChallengesView } from './components/ChallengesView';
import { Footer } from './components/Footer';
import { LeaderboardBlock } from './components/LeaderboardBlock';
import { MediaStrips } from './components/MediaStrips';
import { ChallengeModal, LoginModal, VideoModal } from './components/Modals';
import { Navbar } from './components/Navbar';
import { OffersBlock } from './components/OffersBlock';
import { RafflesView } from './components/RafflesView';
import { SectionHeader } from './components/SectionHeader';
import { StoreView } from './components/StoreView';
import {
  HERO_FLOATING_ASSETS,
  HOW_IT_WORKS_STEPS,
  INITIAL_CHALLENGES,
  INITIAL_RAFFLES,
  INITIAL_STORE_ITEMS,
  type ChallengeItem,
  type NavTab,
  type RaffleItem,
  type StoreItem,
  type VideoHighlight,
} from './data/mockData';

export function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [user, setUser] = useState<{ username: string; points: number } | null>(
    null,
  );
  const [loginOpen, setLoginOpen] = useState(false);
  const [activeVideo, setActiveVideo] = useState<VideoHighlight | null>(null);
  const [activeChallenge, setActiveChallenge] = useState<ChallengeItem | null>(
    null,
  );

  const [storeItems, setStoreItems] = useState<StoreItem[]>(INITIAL_STORE_ITEMS);
  const [raffles, setRaffles] = useState<RaffleItem[]>(INITIAL_RAFFLES);
  const [userRaffleEntries, setUserRaffleEntries] = useState<
    Record<string, number>
  >({});
  const [submittedChallenges, setSubmittedChallenges] = useState<string[]>([]);
  const [toast, setToast] = useState<string | null>(null);

  const notify = useCallback((message: string) => {
    setToast(message);
    window.clearTimeout((window as unknown as { __lsToast?: number }).__lsToast);
    (window as unknown as { __lsToast?: number }).__lsToast = window.setTimeout(
      () => setToast(null),
      3200,
    );
  }, []);

  const handleLogin = (username: string) => {
    setUser({ username, points: 24500 });
    setLoginOpen(false);
    notify(`Signed in as ${username} with 24,500 starter club points.`);
  };

  const handlePurchase = (item: StoreItem) => {
    if (!user) {
      setLoginOpen(true);
      return;
    }
    if (item.stock <= 0) {
      notify(`${item.title} is currently out of stock.`);
      return;
    }
    if (user.points < item.price) {
      notify(
        `You need ${(item.price - user.points).toLocaleString()} more points to redeem ${item.title}.`,
      );
      return;
    }
    setUser((prev) =>
      prev ? { ...prev, points: prev.points - item.price } : null,
    );
    setStoreItems((prev) =>
      prev.map((s) => (s.id === item.id ? { ...s, stock: s.stock - 1 } : s)),
    );
    notify(
      `Redeemed ${item.title} for ${item.price.toLocaleString()} PTS! Receipt saved to session.`,
    );
  };

  const handleEnterRaffle = (raffle: RaffleItem) => {
    if (!user) {
      setLoginOpen(true);
      return;
    }
    if (user.points < raffle.ticketCost) {
      notify(
        `Not enough points for ${raffle.title} (${raffle.ticketCost.toLocaleString()} PTS required).`,
      );
      return;
    }
    setUser((prev) =>
      prev ? { ...prev, points: prev.points - raffle.ticketCost } : null,
    );
    setRaffles((prev) =>
      prev.map((r) =>
        r.id === raffle.id
          ? { ...r, totalEntries: Math.min(r.maxEntries, r.totalEntries + 1) }
          : r,
      ),
    );
    setUserRaffleEntries((prev) => ({
      ...prev,
      [raffle.id]: (prev[raffle.id] ?? 0) + 1,
    }));
    notify(
      `Entered ${raffle.title} (-${raffle.ticketCost.toLocaleString()} PTS). Good luck on stream!`,
    );
  };

  const handleSubmitChallenge = (challengeId: string, proofUrl: string) => {
    setSubmittedChallenges((prev) =>
      prev.includes(challengeId) ? prev : [...prev, challengeId],
    );
    setActiveChallenge(null);
    notify(`Bounty claim submitted (${proofUrl}). Pending mod review.`);
  };

  const goTo = (tab: NavTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen flex flex-col">
      <BackgroundWaves />

      <Navbar
        activeTab={activeTab}
        onNavigate={setActiveTab}
        user={user}
        onOpenLogin={() => setLoginOpen(true)}
        onLogout={() => {
          setUser(null);
          notify('Signed out of demo session.');
        }}
      />

      <main className="relative z-10 flex-1">
        {activeTab === 'home' && (
          <>
            {/* HERO SECTION */}
            <section className="relative min-h-[78vh] sm:min-h-[85vh] flex items-center justify-center overflow-hidden px-4 py-20">
              {/* Subtle radial violet aura behind wordmark */}
              <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[540px] h-[360px] rounded-full blur-[130px] opacity-30 pointer-events-none"
                style={{
                  background:
                    'radial-gradient(circle, rgba(124,58,237,0.85) 0%, rgba(0,130,195,0.4) 55%, transparent 75%)',
                }}
                aria-hidden="true"
              />

              {/* Floating 3D Collectibles orbiting the center mark */}
              <div
                className="max-w-[1260px] w-full h-full absolute inset-0 mx-auto pointer-events-none"
                aria-hidden="true"
              >
                {HERO_FLOATING_ASSETS.map((asset) => (
                  <img
                    key={asset.id}
                    src={asset.src}
                    alt=""
                    style={{ ['--rot' as string]: asset.rot }}
                    className={`absolute hero-asset-blend object-contain opacity-90 ${asset.className}`}
                  />
                ))}
              </div>

              {/* Centered Brand Mark + Tagline + Dual CTAs */}
              <div className="relative z-10 flex flex-col items-center text-center max-w-[680px] mx-auto">
                <BrandMark size="hero" />

                <p className="mt-6 text-[15px] sm:text-[18px] font-semibold uppercase tracking-[0.09em] leading-[1.55] text-[#9a8888] max-w-[540px]">
                  THE HOME OF EXCLUSIVE{' '}
                  <span className="text-[#0082c3] font-bold">PARTNER OFFERS</span>,
                  MONTHLY{' '}
                  <span className="text-[#0082c3] font-bold">LEADERBOARDS</span>{' '}
                  &amp; WEEKLY{' '}
                  <span className="text-[#0082c3] font-bold">COMMUNITY REWARDS</span>
                </p>

                <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => goTo('offers')}
                    className="min-w-[168px] h-12 px-7 rounded-xl bg-[#240037] hover:bg-[#380056] border border-[#7c3aed]/60 text-white text-[14px] font-extrabold uppercase tracking-[0.1em] transition-all cursor-pointer shadow-[0_0_26px_rgba(124,58,237,0.38)]"
                  >
                    OFFERS
                  </button>
                  <button
                    type="button"
                    onClick={() => goTo('leaderboards')}
                    className="min-w-[168px] h-12 px-7 rounded-xl bg-white hover:bg-white/90 text-black text-[14px] font-extrabold uppercase tracking-[0.1em] transition-all cursor-pointer shadow-[0_0_26px_rgba(255,255,255,0.22)]"
                  >
                    LEADERBOARDS
                  </button>
                </div>
              </div>
            </section>

            {/* MAIN HOMEPAGE CONTAINER */}
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-24">
              {/* HOW IT WORKS */}
              <section>
                <SectionHeader
                  icon={<Compass className="w-5 h-5" />}
                  title="HOW IT WORKS"
                />

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {HOW_IT_WORKS_STEPS.map((step) => (
                    <div
                      key={step.num}
                      className="ls-card flex flex-col justify-between hover:-translate-y-0.5"
                    >
                      <div className="px-6 py-5 flex items-center justify-between">
                        <span className="font-display text-[56px] leading-none text-[#7c3aed]">
                          {step.num}
                        </span>
                        <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-white/40">
                          STEP 0{step.num}
                        </span>
                      </div>
                      <div className="ls-card-band-violet p-6 flex-1">
                        <h3 className="font-display text-[25px] leading-none text-white tracking-[0.05em] mb-2">
                          {step.title}
                        </h3>
                        <p className="text-sm text-white/75 leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* LEADERBOARD PREVIEW */}
              <section>
                <SectionHeader
                  icon={<Trophy className="w-5 h-5" />}
                  title="LEADERBOARD"
                  actionLabel="VIEW ALL"
                  onAction={() => goTo('leaderboards')}
                />
                <LeaderboardBlock onNotify={notify} />
              </section>

              {/* OFFERS PREVIEW */}
              <section>
                <SectionHeader
                  icon={<Tag className="w-5 h-5" />}
                  title="OFFERS"
                  actionLabel="VIEW ALL"
                  onAction={() => goTo('offers')}
                />
                <OffersBlock onNotify={notify} />
              </section>

              {/* YOUTUBE & KICK STRIPS */}
              <MediaStrips
                onWatchVideo={(v) => setActiveVideo(v)}
                onNotify={notify}
              />
            </div>
          </>
        )}

        {activeTab === 'offers' && (
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-10">
            <div className="text-center max-w-[680px] mx-auto mb-10">
              <h1 className="font-display text-[52px] sm:text-[62px] leading-none text-white tracking-[0.05em]">
                OFFERS
              </h1>
              <div className="w-16 h-[3px] rounded-full ls-grad-brand mx-auto my-3" />
              <p className="text-sm sm:text-[15px] text-white/65">
                Use code <strong className="text-white">VEXEN</strong> or{' '}
                <strong className="text-white">LOWSTACK</strong> with our community partners to unlock starter perks and automatic race tracking.
              </p>
            </div>
            <OffersBlock fullPage onNotify={notify} />
          </div>
        )}

        {activeTab === 'leaderboards' && (
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-10">
            <div className="text-center max-w-[680px] mx-auto mb-10">
              <h1 className="font-display text-[52px] sm:text-[62px] leading-none text-white tracking-[0.05em]">
                LEADERBOARDS
              </h1>
              <div className="w-16 h-[3px] rounded-full ls-grad-brand mx-auto my-3" />
              <p className="text-sm sm:text-[15px] text-white/65">
                Track live Creator Cup and Crate Drops standings across every active partner cycle.
              </p>
            </div>
            <LeaderboardBlock fullPage onNotify={notify} />
          </div>
        )}

        {activeTab === 'store' && (
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-10">
            <StoreView
              items={storeItems}
              userPoints={user ? user.points : null}
              onPurchase={handlePurchase}
              onRequireLogin={() => setLoginOpen(true)}
            />
          </div>
        )}

        {activeTab === 'raffles' && (
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-10">
            <RafflesView
              raffles={raffles}
              userEntries={userRaffleEntries}
              userPoints={user ? user.points : null}
              onEnterRaffle={handleEnterRaffle}
              onRequireLogin={() => setLoginOpen(true)}
            />
          </div>
        )}

        {activeTab === 'challenges' && (
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-10">
            <ChallengesView
              challenges={INITIAL_CHALLENGES}
              submittedIds={submittedChallenges}
              onSelectChallenge={(ch) => setActiveChallenge(ch)}
            />
          </div>
        )}
      </main>

      <Footer onNavigate={setActiveTab} onNotify={notify} />

      {/* Modals */}
      <LoginModal
        open={loginOpen}
        onClose={() => setLoginOpen(false)}
        onLogin={handleLogin}
      />
      <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />
      <ChallengeModal
        challenge={activeChallenge}
        onClose={() => setActiveChallenge(null)}
        onSubmit={handleSubmitChallenge}
      />

      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 max-w-[380px] rounded-xl bg-[#140826]/95 backdrop-blur-md border border-[#7c3aed]/70 px-4 py-3 shadow-[0_12px_36px_rgba(124,58,237,0.45)] flex items-center gap-2.5 text-sm text-white"
        >
          <CheckCircle2 className="w-4 h-4 text-[#09ae28] shrink-0" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}

export default App;
