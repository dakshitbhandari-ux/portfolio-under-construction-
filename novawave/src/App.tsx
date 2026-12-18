import React, { useEffect, useState } from 'react';
import { PlatformProvider, usePlatform } from './context/PlatformContext';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { CommunityChatSidebar } from './components/CommunityChatSidebar';
import { CommandPalette } from './components/CommandPalette';
import { HomeHubView } from './components/HomeHubView';
import { LeaderboardSection } from './components/LeaderboardSection';
import { RankRewardsSection } from './components/RankRewardsSection';
import { JackpotSection } from './components/JackpotSection';
import { RewardsSection } from './components/RewardsSection';
import { RafflesSection } from './components/RafflesSection';
import { WheelJackpotSection } from './components/WheelJackpotSection';
import { SpankTheBankSection } from './components/SpankTheBankSection';
import { BonusHuntsSection } from './components/BonusHuntsSection';
import { ScheduleSection } from './components/ScheduleSection';
import { WinnersAndActivitySection } from './components/WinnersAndActivitySection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { MemberDashboard } from './components/MemberDashboard';
import { AdminDashboard } from './components/AdminDashboard';
import { AuthModal } from './components/AuthModal';
import { ToastContainer } from './components/ToastContainer';
import { OriginalsRouter } from './components/originals/OriginalsRouter';
import type { OriginalGameId } from './types';

const NovaWaveShell: React.FC = () => {
  const { viewMode } = usePlatform();
  const [desktopSidebarOpen, setDesktopSidebarOpen] = useState(true);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [desktopChatOpen, setDesktopChatOpen] = useState(true);
  const [mobileChatOpen, setMobileChatOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  // Global Cmd+K / Ctrl+K shortcut for instant quick-jump
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleToggleLeft = () => {
    if (window.innerWidth >= 1024) {
      setDesktopSidebarOpen((prev) => !prev);
    } else {
      setMobileSidebarOpen((prev) => !prev);
    }
  };

  const handleToggleChat = () => {
    if (window.innerWidth >= 1280) {
      setDesktopChatOpen((prev) => !prev);
    } else {
      setMobileChatOpen((prev) => !prev);
    }
  };

  const gameId = viewMode.startsWith('game:')
    ? (viewMode.slice(5) as OriginalGameId)
    : null;

  return (
    <div className="flex min-h-screen flex-col text-[#eef3fa]">
      <TopBar
        onToggleLeftSidebar={handleToggleLeft}
        onToggleChatSidebar={handleToggleChat}
        onOpenSearch={() => setSearchOpen(true)}
        chatOpen={desktopChatOpen || mobileChatOpen}
      />

      <div className="flex min-w-0 flex-1">
        <Sidebar
          desktopOpen={desktopSidebarOpen}
          mobileOpen={mobileSidebarOpen}
          onCloseMobile={() => setMobileSidebarOpen(false)}
        />

        <div className="flex min-w-0 flex-1 flex-col overflow-x-hidden">
          <main key={viewMode} className="animate-view-enter mx-auto w-full max-w-[1160px] flex-1">
            {viewMode === 'home' && <HomeHubView />}
            {viewMode === 'leaderboard' && <LeaderboardSection />}
            {viewMode === 'rank_rewards' && <RankRewardsSection />}
            {viewMode === 'jackpot' && <JackpotSection />}
            {viewMode === 'rewards' && <RewardsSection />}
            {viewMode === 'raffles' && <RafflesSection defaultScope="community" />}
            {viewMode === 'vip_raffles' && <RafflesSection defaultScope="vip" />}
            {viewMode === 'wheel_jackpot' && <WheelJackpotSection />}
            {viewMode === 'spank_the_bank' && <SpankTheBankSection />}
            {viewMode === 'bonus_hunts' && <BonusHuntsSection />}
            {viewMode === 'schedule' && <ScheduleSection />}
            {viewMode === 'winners' && <WinnersAndActivitySection />}
            {viewMode === 'faq' && <FaqSection />}
            {viewMode === 'member' && <MemberDashboard />}
            {viewMode === 'admin' && <AdminDashboard />}
            {gameId && <OriginalsRouter gameId={gameId} />}
          </main>

          <Footer />
        </div>

        <CommunityChatSidebar
          desktopOpen={desktopChatOpen}
          onCloseDesktop={() => setDesktopChatOpen(false)}
          mobileOpen={mobileChatOpen}
          onCloseMobile={() => setMobileChatOpen(false)}
        />
      </div>

      <CommandPalette open={searchOpen} onClose={() => setSearchOpen(false)} />
      <AuthModal />
      <ToastContainer />
    </div>
  );
};

export function App() {
  return (
    <PlatformProvider>
      <NovaWaveShell />
    </PlatformProvider>
  );
}

export default App;
