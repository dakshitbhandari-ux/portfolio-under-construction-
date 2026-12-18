import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  INITIAL_ACTIVITY,
  INITIAL_COMPETITION,
  INITIAL_DEMO_USER,
  INITIAL_PARTICIPANTS,
  INITIAL_RAFFLES,
  INITIAL_REWARDS,
  INITIAL_WINNERS,
} from '../data/mockData';
import type {
  ActivityEvent,
  CompetitionConfig,
  DemoUser,
  LeaderboardParticipant,
  MemberTier,
  RaffleItem,
  RaffleStatus,
  RecentWinner,
  RewardCategory,
  RewardItem,
  RewardStatus,
  ToastMessage,
  ViewMode,
} from '../types';

const STORAGE_KEY = 'novawave_demo_state_v3';

interface PersistedState {
  competition: CompetitionConfig;
  participants: LeaderboardParticipant[];
  rewards: RewardItem[];
  raffles: RaffleItem[];
  winners: RecentWinner[];
  activities: ActivityEvent[];
  user: DemoUser;
  isAuthenticated: boolean;
}

interface PlatformContextValue {
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  isAuthModalOpen: boolean;
  openAuthModal: (defaultTab?: 'login' | 'join') => void;
  closeAuthModal: () => void;
  authModalTab: 'login' | 'join';
  isAuthenticated: boolean;
  user: DemoUser;
  competition: CompetitionConfig;
  participants: LeaderboardParticipant[];
  rewards: RewardItem[];
  raffles: RaffleItem[];
  winners: RecentWinner[];
  activities: ActivityEvent[];
  toasts: ToastMessage[];
  dismissToast: (id: string) => void;
  pushToast: (type: ToastMessage['type'], title: string, message?: string) => void;

  // Auth / User actions
  signInAsDemo: (role: 'member' | 'admin', customUsername?: string) => void;
  signOutDemo: () => void;
  updateUserProfile: (updates: Partial<Pick<DemoUser, 'displayName' | 'username' | 'avatarGradient' | 'notifications'>>) => void;
  toggleConnectedAccount: (accountId: string) => void;

  // Interactive demo actions
  claimRewardDemo: (rewardId: string) => boolean;
  claimMilestoneDemo: (milestoneId: string, tierName: string, bonusUsd: number) => boolean;
  enterRaffleDemo: (raffleId: string) => boolean;
  simulatePoolContribution: () => void;
  adjustDemoPoints: (delta: number, reason?: string) => void;
  copyCreatorCode: () => void;

  // Admin CRUD actions
  updateCompetition: (updates: Partial<CompetitionConfig>) => void;
  addParticipant: (input: { username: string; displayName: string; tier: MemberTier; weeklyPoints: number; activityScore: number; rewardAmount: number }) => void;
  updateParticipantPoints: (id: string, deltaPoints: number) => void;
  removeParticipant: (id: string) => void;
  toggleParticipantVerified: (id: string) => void;
  addReward: (input: { title: string; category: RewardCategory; description: string; valueUsd: number; pointsRequired: number; status: RewardStatus; eligibility: string }) => void;
  updateRewardStatus: (id: string, status: RewardStatus) => void;
  addRaffle: (input: { title: string; description: string; rewardValueUsd: number; winnerCount: number; status: RaffleStatus }) => void;
  updateRaffleStatus: (id: string, status: RaffleStatus) => void;
  resetDemoData: () => void;
}

const PlatformContext = createContext<PlatformContextValue | null>(null);

function loadPersistedState(): PersistedState | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as PersistedState;
  } catch {
    return null;
  }
}

export const PlatformProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const saved = loadPersistedState();

  const [viewMode, setViewModeState] = useState<ViewMode>('home');
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalTab, setAuthModalTab] = useState<'login' | 'join'>('login');

  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(saved?.isAuthenticated ?? true);
  const [user, setUser] = useState<DemoUser>(saved?.user ?? INITIAL_DEMO_USER);
  const [competition, setCompetition] = useState<CompetitionConfig>(saved?.competition ?? INITIAL_COMPETITION);
  const [participants, setParticipants] = useState<LeaderboardParticipant[]>(saved?.participants ?? INITIAL_PARTICIPANTS);
  const [rewards, setRewards] = useState<RewardItem[]>(saved?.rewards ?? INITIAL_REWARDS);
  const [raffles, setRaffles] = useState<RaffleItem[]>(saved?.raffles ?? INITIAL_RAFFLES);
  const [winners, setWinners] = useState<RecentWinner[]>(saved?.winners ?? INITIAL_WINNERS);
  const [activities, setActivities] = useState<ActivityEvent[]>(saved?.activities ?? INITIAL_ACTIVITY);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    try {
      const payload: PersistedState = {
        competition,
        participants,
        rewards,
        raffles,
        winners,
        activities,
        user,
        isAuthenticated,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors in private browsing
    }
  }, [competition, participants, rewards, raffles, winners, activities, user, isAuthenticated]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pushToast = useCallback(
    (type: ToastMessage['type'], title: string, message?: string) => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev.slice(-3), { id, type, title, message }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 4200);
    },
    []
  );

  const appendActivity = useCallback((type: ActivityEvent['type'], title: string, detail: string) => {
    const event: ActivityEvent = {
      id: `act-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
      type,
      title,
      detail,
      timestamp: 'Just now',
    };
    setActivities((prev) => [event, ...prev.slice(0, 11)]);
  }, []);

  const setViewMode = useCallback((mode: ViewMode) => {
    setViewModeState(mode);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openAuthModal = useCallback((defaultTab: 'login' | 'join' = 'login') => {
    setAuthModalTab(defaultTab);
    setIsAuthModalOpen(true);
  }, []);

  const closeAuthModal = useCallback(() => {
    setIsAuthModalOpen(false);
  }, []);

  const signInAsDemo = useCallback(
    (role: 'member' | 'admin', customUsername?: string) => {
      const cleanHandle = customUsername?.trim().replace(/[^a-zA-Z0-9_]/g, '');
      setUser((prev) => {
        const nextUsername = cleanHandle && cleanHandle.length >= 2 ? cleanHandle : role === 'admin' ? 'NovaAdmin' : prev.username;
        const initials = nextUsername.slice(0, 2).toUpperCase();
        return {
          ...prev,
          role,
          username: nextUsername,
          displayName: cleanHandle ? cleanHandle : role === 'admin' ? 'Club Administrator (Demo)' : prev.displayName,
          avatarInitials: initials,
        };
      });
      setIsAuthenticated(true);
      setIsAuthModalOpen(false);
      pushToast(
        'success',
        role === 'admin' ? 'Admin Demo Session Active' : 'Welcome to NovaWave Club',
        role === 'admin'
          ? 'You now have full access to the Admin Management Dashboard.'
          : 'Signed into the simulated Member Hub — zero real credentials required.'
      );
      if (role === 'admin') {
        setViewModeState('admin');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [pushToast]
  );

  const signOutDemo = useCallback(() => {
    setIsAuthenticated(false);
    setViewModeState('home');
    pushToast('info', 'Signed out of Demo Account', 'You can sign back in with 1 click anytime.');
  }, [pushToast]);

  const updateUserProfile = useCallback(
    (updates: Partial<Pick<DemoUser, 'displayName' | 'username' | 'avatarGradient' | 'notifications'>>) => {
      setUser((prev) => {
        const nextUsername = updates.username?.trim() || prev.username;
        return {
          ...prev,
          ...updates,
          username: nextUsername,
          avatarInitials: nextUsername.slice(0, 2).toUpperCase(),
        };
      });
      // Sync demo user username on leaderboard too
      if (updates.username || updates.displayName || updates.avatarGradient) {
        setParticipants((prev) =>
          prev.map((p) =>
            p.id === 'usr-demo'
              ? {
                  ...p,
                  username: updates.username?.trim() || p.username,
                  displayName: updates.displayName?.trim() || p.displayName,
                  avatarInitials: (updates.username?.trim() || p.username).slice(0, 2).toUpperCase(),
                  avatarGradient: updates.avatarGradient || p.avatarGradient,
                }
              : p
          )
        );
      }
      pushToast('success', 'Profile Preferences Saved', 'Changes are persisted locally in your demo session.');
    },
    [pushToast]
  );

  const toggleConnectedAccount = useCallback(
    (accountId: string) => {
      setUser((prev) => ({
        ...prev,
        connectedAccounts: prev.connectedAccounts.map((acc) =>
          acc.id === accountId ? { ...acc, connected: !acc.connected } : acc
        ),
      }));
      const target = user.connectedAccounts.find((a) => a.id === accountId);
      if (target) {
        pushToast(
          'info',
          target.connected ? `${target.platform} Disconnected (Demo)` : `${target.platform} Linked (Demo)`,
          target.connected
            ? `Unlinked ${target.handle} from your demo profile.`
            : `Verified ${target.handle} — ${target.entryBonus} active.`
        );
      }
    },
    [pushToast, user.connectedAccounts]
  );

  const claimRewardDemo = useCallback(
    (rewardId: string): boolean => {
      if (!isAuthenticated) {
        openAuthModal('login');
        pushToast('warning', 'Demo Sign-In Required', 'Sign in with 1 click to test reward redemptions.');
        return false;
      }
      const reward = rewards.find((r) => r.id === rewardId);
      if (!reward) return false;
      if (reward.status !== 'Available' || reward.stockRemaining <= 0) {
        pushToast('warning', 'Reward Unavailable', 'This item is currently upcoming or fully allocated.');
        return false;
      }
      if (user.points < reward.pointsRequired) {
        pushToast(
          'warning',
          'Insufficient Demo Points',
          `You need ${(reward.pointsRequired - user.points).toLocaleString()} more points to simulate this claim.`
        );
        return false;
      }

      setUser((prev) => ({
        ...prev,
        points: prev.points - reward.pointsRequired,
        claimedRewards: [
          {
            id: `clm-${Date.now()}`,
            rewardId: reward.id,
            rewardTitle: reward.title,
            pointsSpent: reward.pointsRequired,
            valueUsd: reward.valueUsd,
            claimedAt: 'Just now (Demo)',
            status: 'Simulated Fulfillment',
          },
          ...prev.claimedRewards,
        ],
      }));

      setRewards((prev) =>
        prev.map((r) =>
          r.id === rewardId
            ? {
                ...r,
                stockRemaining: Math.max(0, r.stockRemaining - 1),
                status: r.stockRemaining - 1 <= 0 ? 'Completed' : r.status,
              }
            : r
        )
      );

      appendActivity(
        'reward',
        `${reward.title} claimed (Demo)`,
        `${user.username} redeemed ${reward.pointsRequired.toLocaleString()} demo points.`
      );
      pushToast(
        'success',
        'Demo Reward Claimed!',
        `${reward.title} added to your Member Hub reward history.`
      );
      return true;
    },
    [appendActivity, isAuthenticated, openAuthModal, pushToast, rewards, user.points, user.username]
  );

  const enterRaffleDemo = useCallback(
    (raffleId: string): boolean => {
      if (!isAuthenticated) {
        openAuthModal('login');
        pushToast('warning', 'Demo Sign-In Required', 'Sign in with 1 click to enter simulated giveaways.');
        return false;
      }
      const raffle = raffles.find((r) => r.id === raffleId);
      if (!raffle || raffle.status === 'Completed') {
        pushToast('warning', 'Giveaway Closed', 'This simulated draw has already concluded.');
        return false;
      }

      const currentUserEntries = user.raffleEntries[raffleId] ?? 0;
      if (currentUserEntries >= raffle.maxDemoEntriesPerUser) {
        pushToast(
          'info',
          'Max Simulated Entries Reached',
          `You already hold the maximum ${raffle.maxDemoEntriesPerUser} free demo entries for this draw.`
        );
        return false;
      }

      const connectedCount = user.connectedAccounts.filter((a) => a.connected).length;
      const entriesToAdd = Math.min(
        Math.max(1, connectedCount >= 3 ? 2 : 1),
        raffle.maxDemoEntriesPerUser - currentUserEntries
      );

      setUser((prev) => ({
        ...prev,
        raffleEntries: {
          ...prev.raffleEntries,
          [raffleId]: currentUserEntries + entriesToAdd,
        },
      }));

      setRaffles((prev) =>
        prev.map((r) =>
          r.id === raffleId ? { ...r, entriesCount: r.entriesCount + entriesToAdd } : r
        )
      );

      appendActivity(
        'raffle',
        `${user.username} entered ${raffle.title}`,
        `Added +${entriesToAdd} free simulated ${entriesToAdd === 1 ? 'entry' : 'entries'} (Demo Mode).`
      );
      pushToast(
        'success',
        `+${entriesToAdd} Simulated ${entriesToAdd === 1 ? 'Entry' : 'Entries'} Confirmed`,
        `Entered ${raffle.title}. Free demonstration mode — no real currency used.`
      );
      return true;
    },
    [appendActivity, isAuthenticated, openAuthModal, pushToast, raffles, user.connectedAccounts, user.raffleEntries, user.username]
  );

  const claimMilestoneDemo = useCallback(
    (milestoneId: string, tierName: string, bonusUsd: number): boolean => {
      if (!isAuthenticated) {
        openAuthModal('login');
        pushToast('warning', 'Demo Sign-In Required', 'Sign in with 1 click to claim rank milestones.');
        return false;
      }
      if (user.claimedMilestones.includes(milestoneId)) {
        pushToast('info', 'Already Claimed', `${tierName} milestone is already recorded in your demo history.`);
        return false;
      }
      setUser((prev) => ({
        ...prev,
        claimedMilestones: [...prev.claimedMilestones, milestoneId],
        points: prev.points + 1500,
      }));
      appendActivity(
        'milestone',
        `${user.username} claimed ${tierName} Rank Bonus (Demo)`,
        `Unlocked $${bonusUsd.toLocaleString()} demo milestone badge + 1,500 bonus points.`
      );
      pushToast(
        'success',
        `${tierName} Milestone Claimed (Demo)!`,
        `Recorded $${bonusUsd.toLocaleString()} simulated tier bonus and awarded +1,500 demo pts.`
      );
      return true;
    },
    [appendActivity, isAuthenticated, openAuthModal, pushToast, user.claimedMilestones, user.username]
  );

  const adjustDemoPoints = useCallback((delta: number, reason?: string) => {
    setUser((prev) => ({
      ...prev,
      points: Math.max(0, Math.round(prev.points + delta)),
    }));
    if (reason) {
      appendActivity(
        'milestone',
        reason,
        `${delta >= 0 ? '+' : ''}${Math.round(delta).toLocaleString()} demo points (Free Originals Arcade).`
      );
    }
  }, [appendActivity]);

  const copyCreatorCode = useCallback(() => {
    try {
      navigator.clipboard?.writeText('NOVAWAVE');
    } catch {
      // Ignore clipboard permission restrictions
    }
    pushToast('success', 'Creator Code Copied: NOVAWAVE', 'Use demo code NOVAWAVE to simulate verified club perks.');
  }, [pushToast]);

  const simulatePoolContribution = useCallback(() => {
    setCompetition((prev) => {
      const increment = 1250;
      const nextJackpot = Math.min(prev.jackpotGoalUsd, prev.currentJackpotUsd + increment);
      return {
        ...prev,
        currentJackpotUsd: nextJackpot,
        eligibleParticipants: prev.eligibleParticipants + 3,
      };
    });
    appendActivity(
      'milestone',
      'Community Pool Boost Simulated',
      '+$1,250 fictional progress added toward the Season 04 Community Goal.'
    );
    pushToast(
      'success',
      'Community Pool Updated (+$1,250 Demo)',
      'Simulated community activity pushed the Season 04 milestone closer to 100%.'
    );
  }, [appendActivity, pushToast]);

  // Admin actions
  const updateCompetition = useCallback(
    (updates: Partial<CompetitionConfig>) => {
      setCompetition((prev) => ({ ...prev, ...updates }));
      appendActivity(
        'competition',
        'Competition Settings Updated (Admin Demo)',
        `Updated ${updates.name ?? competition.name} parameters.`
      );
      pushToast('success', 'Competition Updated', 'Changes are live across the Hero and Reward Pool sections.');
    },
    [appendActivity, competition.name, pushToast]
  );

  const addParticipant = useCallback(
    (input: {
      username: string;
      displayName: string;
      tier: MemberTier;
      weeklyPoints: number;
      activityScore: number;
      rewardAmount: number;
    }) => {
      const cleanName = input.username.trim();
      if (!cleanName) return;
      const gradients = [
        'from-sky-400 via-blue-500 to-indigo-600',
        'from-violet-400 via-purple-500 to-fuchsia-600',
        'from-emerald-400 via-teal-500 to-cyan-600',
        'from-amber-400 via-orange-500 to-rose-500',
      ];
      const newEntry: LeaderboardParticipant = {
        id: `usr-${Date.now()}`,
        username: cleanName,
        displayName: input.displayName.trim() || cleanName,
        avatarInitials: cleanName.slice(0, 2).toUpperCase(),
        avatarGradient: gradients[participants.length % gradients.length],
        tier: input.tier,
        verified: true,
        joinedDate: 'Dec 2026',
        streakDays: 4,
        completedChallenges: 5,
        metrics: {
          weekly: {
            points: input.weeklyPoints,
            activityScore: input.activityScore,
            rewardAmount: input.rewardAmount,
            rankChange: 1,
          },
          monthly: {
            points: Math.round(input.weeklyPoints * 3.4),
            activityScore: input.activityScore,
            rewardAmount: Math.round(input.rewardAmount * 1.6),
            rankChange: 1,
          },
          all_time: {
            points: Math.round(input.weeklyPoints * 9.2),
            activityScore: input.activityScore,
            rewardAmount: Math.round(input.rewardAmount * 3.1),
            rankChange: 0,
          },
        },
      };
      setParticipants((prev) => [newEntry, ...prev]);
      appendActivity('rank', `${cleanName} added to Leaderboard (Admin)`, `Initialized with ${input.weeklyPoints.toLocaleString()} weekly demo points.`);
      pushToast('success', 'Participant Added', `${cleanName} is now live on the leaderboard.`);
    },
    [appendActivity, participants.length, pushToast]
  );

  const updateParticipantPoints = useCallback(
    (id: string, deltaPoints: number) => {
      setParticipants((prev) =>
        prev.map((p) => {
          if (p.id !== id) return p;
          return {
            ...p,
            metrics: {
              ...p.metrics,
              weekly: {
                ...p.metrics.weekly,
                points: Math.max(0, p.metrics.weekly.points + deltaPoints),
                rankChange: deltaPoints >= 0 ? Math.max(1, p.metrics.weekly.rankChange) : -1,
              },
              monthly: {
                ...p.metrics.monthly,
                points: Math.max(0, p.metrics.monthly.points + deltaPoints),
              },
              all_time: {
                ...p.metrics.all_time,
                points: Math.max(0, p.metrics.all_time.points + deltaPoints),
              },
            },
          };
        })
      );
      pushToast('info', 'Leaderboard Points Adjusted', `Applied ${deltaPoints >= 0 ? '+' : ''}${deltaPoints.toLocaleString()} pts.`);
    },
    [pushToast]
  );

  const removeParticipant = useCallback(
    (id: string) => {
      setParticipants((prev) => prev.filter((p) => p.id !== id));
      pushToast('info', 'Participant Removed', 'Entry removed from the simulated leaderboard.');
    },
    [pushToast]
  );

  const toggleParticipantVerified = useCallback(
    (id: string) => {
      setParticipants((prev) =>
        prev.map((p) => (p.id === id ? { ...p, verified: !p.verified } : p))
      );
      pushToast('info', 'Verification Status Toggled', 'Member badge updated in demo state.');
    },
    [pushToast]
  );

  const addReward = useCallback(
    (input: {
      title: string;
      category: RewardCategory;
      description: string;
      valueUsd: number;
      pointsRequired: number;
      status: RewardStatus;
      eligibility: string;
    }) => {
      const imageMap: Record<RewardCategory, string> = {
        'Gaming Setup': './images/reward-setup.jpg',
        Peripherals: './images/reward-peripherals.jpg',
        'Creator Merch': './images/reward-merch.jpg',
        Digital: './images/raffle-audio-gear.jpg',
        Membership: './images/reward-vip-pass.jpg',
      };
      const item: RewardItem = {
        id: `rew-${Date.now()}`,
        title: input.title.trim(),
        category: input.category,
        description: input.description.trim(),
        longDescription: input.description.trim(),
        image: imageMap[input.category],
        valueUsd: input.valueUsd,
        pointsRequired: input.pointsRequired,
        eligibility: input.eligibility.trim() || 'Open to Verified Club Members',
        minTier: 'Silver',
        status: input.status,
        stockRemaining: input.status === 'Completed' ? 0 : 10,
        totalStock: 10,
        highlights: [
          'Added via NovaWave Admin Demo Console',
          'Simulated redemption & inventory tracking',
          'Instant Member Hub history sync',
        ],
      };
      setRewards((prev) => [item, ...prev]);
      appendActivity('reward', `New Reward Published: ${item.title}`, `Listed at ${item.pointsRequired.toLocaleString()} demo points.`);
      pushToast('success', 'Reward Created', `${item.title} is now visible in the Rewards Vault.`);
    },
    [appendActivity, pushToast]
  );

  const updateRewardStatus = useCallback(
    (id: string, status: RewardStatus) => {
      setRewards((prev) =>
        prev.map((r) =>
          r.id === id
            ? {
                ...r,
                status,
                stockRemaining: status === 'Completed' ? 0 : Math.max(1, r.stockRemaining),
              }
            : r
        )
      );
      pushToast('info', 'Reward Status Updated', `Item status changed to ${status}.`);
    },
    [pushToast]
  );

  const addRaffle = useCallback(
    (input: {
      title: string;
      description: string;
      rewardValueUsd: number;
      winnerCount: number;
      status: RaffleStatus;
    }) => {
      const item: RaffleItem = {
        id: `raf-${Date.now()}`,
        title: input.title.trim(),
        description: input.description.trim(),
        image: './images/raffle-audio-gear.jpg',
        rewardValueUsd: input.rewardValueUsd,
        closingDateIso: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000).toISOString(),
        closingLabel: input.status === 'Completed' ? 'Draw Completed' : 'Closes in 4d',
        entriesCount: 120,
        maxDemoEntriesPerUser: 5,
        raffleType: 'community',
        status: input.status,
        winnerCount: input.winnerCount,
        eligibilityNote: 'Free Demo Entry • Created in Admin Console',
      };
      setRaffles((prev) => [item, ...prev]);
      appendActivity('raffle', `New Giveaway Launched: ${item.title}`, `Simulated prize value $${item.rewardValueUsd.toLocaleString()}.`);
      pushToast('success', 'Giveaway Published', `${item.title} added to Raffles & Giveaways.`);
    },
    [appendActivity, pushToast]
  );

  const updateRaffleStatus = useCallback(
    (id: string, status: RaffleStatus) => {
      setRaffles((prev) =>
        prev.map((r) =>
          r.id === id
            ? {
                ...r,
                status,
                closingLabel: status === 'Completed' ? 'Draw Completed' : status === 'Closing Soon' ? 'Closing Soon • 12h left' : 'Closes in 4d',
              }
            : r
        )
      );
      pushToast('info', 'Giveaway Status Updated', `Giveaway marked as ${status}.`);
    },
    [pushToast]
  );

  const resetDemoData = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setCompetition(INITIAL_COMPETITION);
    setParticipants(INITIAL_PARTICIPANTS);
    setRewards(INITIAL_REWARDS);
    setRaffles(INITIAL_RAFFLES);
    setWinners(INITIAL_WINNERS);
    setActivities(INITIAL_ACTIVITY);
    setUser(INITIAL_DEMO_USER);
    setIsAuthenticated(true);
    pushToast('success', 'Demo Environment Reset', 'All fictional datasets restored to default values.');
  }, [pushToast]);

  return (
    <PlatformContext.Provider
      value={{
        viewMode,
        setViewMode,
        isAuthModalOpen,
        openAuthModal,
        closeAuthModal,
        authModalTab,
        isAuthenticated,
        user,
        competition,
        participants,
        rewards,
        raffles,
        winners,
        activities,
        toasts,
        dismissToast,
        pushToast,
        signInAsDemo,
        signOutDemo,
        updateUserProfile,
        toggleConnectedAccount,
        claimRewardDemo,
        claimMilestoneDemo,
        enterRaffleDemo,
        simulatePoolContribution,
        adjustDemoPoints,
        copyCreatorCode,
        updateCompetition,
        addParticipant,
        updateParticipantPoints,
        removeParticipant,
        toggleParticipantVerified,
        addReward,
        updateRewardStatus,
        addRaffle,
        updateRaffleStatus,
        resetDemoData,
      }}
    >
      {children}
    </PlatformContext.Provider>
  );
};

export function usePlatform(): PlatformContextValue {
  const ctx = useContext(PlatformContext);
  if (!ctx) throw new Error('usePlatform must be used within PlatformProvider');
  return ctx;
}
