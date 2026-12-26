import { useEffect, useState } from 'react';
import { HashRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { ArenaProvider } from './context/ArenaContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ToastContainer } from './components/ToastContainer';
import { SearchModal } from './components/SearchModal';
import { AuthRoleModal } from './components/AuthRoleModal';
import { HomePage } from './pages/HomePage';
import { BattlesPage } from './pages/BattlesPage';
import { BattleArenaPage } from './pages/BattleArenaPage';
import { TournamentsPage } from './pages/TournamentsPage';
import { RankingsPage } from './pages/RankingsPage';
import { TrophyRoomPage } from './pages/TrophyRoomPage';
import { ProfilePage } from './pages/ProfilePage';
import { ControlRoomPage } from './pages/ControlRoomPage';
import { OverlayPage } from './pages/OverlayPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

function AppShell() {
  const location = useLocation();
  const [searchOpen, setSearchOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);

  // OBS Browser Source overlay renders standalone with zero site chrome or admin UI
  const isOverlay = location.pathname.startsWith('/overlay/');

  if (isOverlay) {
    return (
      <Routes>
        <Route path="/overlay/:competitionId" element={<OverlayPage />} />
      </Routes>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#090909] text-[#F5F5F5]">
      <Navbar
        onOpenSearch={() => setSearchOpen(true)}
        onOpenAuth={() => setAuthOpen(true)}
      />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/battles" element={<BattlesPage />} />
          <Route path="/battles/:battleId" element={<BattleArenaPage />} />
          <Route path="/tournaments" element={<TournamentsPage />} />
          <Route path="/rankings" element={<RankingsPage />} />
          <Route path="/trophy-room" element={<TrophyRoomPage />} />
          <Route path="/profile/:profileId" element={<ProfilePage />} />
          <Route path="/control" element={<ControlRoomPage />} />
          <Route path="/overlay/:competitionId" element={<OverlayPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
      <AuthRoleModal open={authOpen} onClose={() => setAuthOpen(false)} />
      <ToastContainer />
    </div>
  );
}

export function App() {
  return (
    <ArenaProvider>
      <HashRouter>
        <ScrollToTop />
        <AppShell />
      </HashRouter>
    </ArenaProvider>
  );
}

export default App;
