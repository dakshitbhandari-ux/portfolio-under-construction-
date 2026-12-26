import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { createInitialDemoState } from '../data/seedData';
import { advanceBracketWinner, generateSingleEliminationBracket } from '../lib/bracketLogic';
import { calculateWinnerSide, reconcileState } from '../lib/tournamentEngine';
import { soundEngine } from '../lib/sound';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import type {
  Battle,
  BattleSide,
  Clip,
  ClipCategory,
  Competition,
  DemoState,
  OverlayLayout,
  OverlaySettings,
  Profile,
  SubmissionStatus,
  TieBreakRule,
  ToastItem,
  UserRole,
} from '../types';

const STORAGE_KEY = 'clashframe_demo_state_v4';
const BROADCAST_CHANNEL_NAME = 'clashframe_realtime_sync_v1';

interface CreateCompInput {
  title: string;
  description: string;
  category: ClipCategory;
  maxParticipants: 4 | 8 | 16 | 32;
  clipMaxSeconds: number;
  votingDurationMinutes: number;
  tieBreakRule: TieBreakRule;
  orangeColor: string;
  blueColor: string;
  background: 'grid' | 'carbon' | 'scanline';
  badgeText: string;
  overlayLayout: OverlayLayout;
  showTimer: boolean;
  showCounts: boolean;
  autoAdvance: boolean;
  publish: boolean;
}

interface ArenaContextValue {
  isConnectedMode: boolean;
  state: DemoState;
  activeProfile: Profile;
  toasts: ToastItem[];
  soundEnabled: boolean;
  toggleSound: () => void;
  dismissToast: (id: string) => void;
  pushToast: (tone: ToastItem['tone'], title: string, body?: string) => void;

  // Demo role & reset
  switchRole: (role: UserRole) => void;
  resetDemo: () => void;

  // Battle & Voting
  castVote: (battleId: string, side: BattleSide) => { ok: boolean; error?: string };
  hasVoted: (battleId: string) => BattleSide | null;
  markClipWatched: (clipId: string) => void;
  completeBattle: (battleId: string, overrideSide?: BattleSide) => void;

  // Clip submission & review
  submitClip: (input: {
    competitionId: string;
    title: string;
    description: string;
    category: ClipCategory;
    videoUrl: string;
    posterUrl: string;
    attribution: string;
    rightsConfirmed: boolean;
  }) => void;
  reviewSubmission: (submissionId: string, status: SubmissionStatus, feedback: string) => void;

  // Tournaments & control room
  registerForTournament: (competitionId: string) => void;
  createCompetition: (input: CreateCompInput) => string;
  generateBracketForCompetition: (competitionId: string) => void;
  advanceMatch: (competitionId: string, matchId: string, side: BattleSide) => void;
  updateOverlaySettings: (competitionId: string, patch: Partial<OverlaySettings>) => void;
  resetOverlaySettings: (competitionId: string) => void;
  updateProfile: (patch: Partial<Pick<Profile, 'displayName' | 'bio' | 'socials'>>) => void;
  markAllNotificationsRead: () => void;

  // Helpers
  getProfile: (id: string | null | undefined) => Profile | undefined;
  getClip: (id: string | null | undefined) => Clip | undefined;
  getCompetition: (id: string | null | undefined) => Competition | undefined;
  getBattle: (id: string | null | undefined) => Battle | undefined;
}

const ArenaContext = createContext<ArenaContextValue | null>(null);

function loadState(): DemoState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as DemoState;
      if (parsed && Array.isArray(parsed.profiles) && Array.isArray(parsed.battles)) {
        const candidate: DemoState = {
          ...parsed,
          watchedClipIds: Array.isArray(parsed.watchedClipIds) ? parsed.watchedClipIds : [],
        };
        // Reject corrupted or drifted cached states automatically
        if (reconcileState(candidate).ok) {
          return candidate;
        }
      }
    }
  } catch {
    // ignore corrupted storage
  }
  return createInitialDemoState();
}

export const ArenaProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<DemoState>(loadState);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const channelRef = useRef<BroadcastChannel | null>(null);

  const persistAndBroadcast = useCallback((updater: (prev: DemoState) => DemoState) => {
    setState((prev) => {
      const next = updater(prev);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage quota errors
      }
      channelRef.current?.postMessage({ type: 'STATE_SYNC', payload: next });
      return next;
    });
  }, []);

  useEffect(() => {
    if (typeof BroadcastChannel !== 'undefined') {
      const ch = new BroadcastChannel(BROADCAST_CHANNEL_NAME);
      channelRef.current = ch;
      ch.onmessage = (ev) => {
        if (ev.data?.type === 'STATE_SYNC' && ev.data?.payload) {
          setState(ev.data.payload as DemoState);
        }
      };
      return () => {
        ch.close();
        channelRef.current = null;
      };
    }
    return undefined;
  }, []);

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY && e.newValue) {
        try {
          setState(JSON.parse(e.newValue) as DemoState);
        } catch {
          // ignore
        }
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return undefined;
    const sub = supabase
      .channel('clashframe-live-battles')
      .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'battles' }, (payload) => {
        const updated = payload.new as { id?: string; orange_votes?: number; blue_votes?: number };
        if (!updated.id) return;
        setState((prev) => ({
          ...prev,
          battles: prev.battles.map((b) =>
            b.id === updated.id
              ? {
                  ...b,
                  orangeVotes: updated.orange_votes ?? b.orangeVotes,
                  blueVotes: updated.blue_votes ?? b.blueVotes,
                }
              : b
          ),
        }));
      })
      .subscribe();
    return () => {
      supabase?.removeChannel(sub);
    };
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pushToast = useCallback(
    (tone: ToastItem['tone'], title: string, body?: string) => {
      const id = `t-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev.slice(-2), { id, tone, title, body }]);
      window.setTimeout(() => dismissToast(id), 3200);
    },
    [dismissToast]
  );

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      soundEngine.setEnabled(next);
      if (next) soundEngine.playClick();
      pushToast('blue', next ? 'Sound Effects On' : 'Sound Effects Off');
      return next;
    });
  }, [pushToast]);

  const activeProfile = useMemo(() => {
    return state.profiles.find((p) => p.id === state.activeProfileId) ?? state.profiles[0];
  }, [state.profiles, state.activeProfileId]);

  const switchRole = useCallback(
    (role: UserRole) => {
      soundEngine.playClick();
      const targetProfileId = role === 'viewer' ? 'u-10' : role === 'moderator' ? 'u-4' : 'u-1';
      persistAndBroadcast((prev) => ({ ...prev, role, activeProfileId: targetProfileId }));
      const label = role.charAt(0).toUpperCase() + role.slice(1);
      pushToast(
        'orange',
        `Viewing as ${label}`,
        role === 'viewer'
          ? 'Watch clips, vote in live battles, and explore brackets.'
          : role === 'moderator'
          ? 'Review submissions, resolve ties, and keep brackets moving.'
          : 'Create tournaments, manage battles, and customize stream overlays.'
      );
    },
    [persistAndBroadcast, pushToast]
  );

  const resetDemo = useCallback(() => {
    const fresh = createInitialDemoState();
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
    } catch {
      // ignore
    }
    setState(fresh);
    channelRef.current?.postMessage({ type: 'STATE_SYNC', payload: fresh });
    pushToast('green', 'Demo Reset Complete', 'Sample battles, votes, and brackets restored.');
  }, [pushToast]);

  const markClipWatched = useCallback(
    (clipId: string) => {
      setState((prev) => {
        if (prev.watchedClipIds.includes(clipId)) return prev;
        const next = { ...prev, watchedClipIds: [...prev.watchedClipIds, clipId] };
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        } catch {
          // ignore
        }
        return next;
      });
    },
    []
  );

  const hasVoted = useCallback(
    (battleId: string): BattleSide | null => {
      const key = `${state.activeProfileId}:${battleId}`;
      return state.userVotes[key] ?? null;
    },
    [state.activeProfileId, state.userVotes]
  );

  const castVote = useCallback(
    (battleId: string, side: BattleSide): { ok: boolean; error?: string } => {
      const battle = state.battles.find((b) => b.id === battleId);
      if (!battle) return { ok: false, error: 'Battle not found.' };
      if (battle.status === 'scheduled') return { ok: false, error: 'Voting opens when the battle starts.' };
      if (battle.status === 'cancelled') return { ok: false, error: 'This battle has been cancelled.' };
      if (battle.status !== 'active') return { ok: false, error: 'Voting is closed for this battle.' };
      if (Date.now() > new Date(battle.endsAt).getTime()) {
        return { ok: false, error: 'Voting has closed.' };
      }
      const key = `${state.activeProfileId}:${battleId}`;
      if (state.userVotes[key]) {
        pushToast('red', 'Already Voted', 'One vote per participant is allowed for each battle.');
        return { ok: false, error: 'One vote per participant.' };
      }

      soundEngine.playVote(side);

      if (isSupabaseConfigured && supabase) {
        supabase.rpc('cast_vote', { p_battle_id: battleId, p_side: side }).then(({ error }) => {
          if (error) pushToast('red', 'Vote Not Recorded', error.message);
        });
      }

      persistAndBroadcast((prev) => {
        const nextBattles = prev.battles.map((b) => {
          if (b.id !== battleId) return b;
          return {
            ...b,
            orangeVotes: side === 'orange' ? b.orangeVotes + 1 : b.orangeVotes,
            blueVotes: side === 'blue' ? b.blueVotes + 1 : b.blueVotes,
          };
        });

        const updatedBattle = nextBattles.find((b) => b.id === battleId);
        const nextComps = prev.competitions.map((c) => {
          if (c.id !== battle.competitionId) return c;
          return {
            ...c,
            matches: c.matches.map((m) =>
              m.battleId === battleId && updatedBattle
                ? { ...m, orangeVotes: updatedBattle.orangeVotes, blueVotes: updatedBattle.blueVotes }
                : m
            ),
          };
        });

        const nextProfiles = prev.profiles.map((p) => {
          if (p.id === prev.activeProfileId) {
            return { ...p, communityPoints: p.communityPoints + 15, weeklyPoints: p.weeklyPoints + 15 };
          }
          if (
            (side === 'orange' && p.id === battle.orangeCreatorId) ||
            (side === 'blue' && p.id === battle.blueCreatorId)
          ) {
            return { ...p, votesReceived: p.votesReceived + 1 };
          }
          return p;
        });

        return {
          ...prev,
          battles: nextBattles,
          competitions: nextComps,
          profiles: nextProfiles,
          userVotes: { ...prev.userVotes, [key]: side },
          activityLogs: [
            {
              id: `act-${Date.now()}`,
              eventLabel: 'Vote Recorded',
              summary: `${activeProfile.displayName} voted for Team ${side === 'orange' ? 'Orange' : 'Blue'} in ${battle.battleCode}.`,
              createdAt: new Date().toISOString(),
            },
            ...prev.activityLogs.slice(0, 24),
          ],
        };
      });

      pushToast(
        side === 'orange' ? 'orange' : 'blue',
        'Your Vote Has Been Recorded',
        `Backed Team ${side === 'orange' ? 'Orange' : 'Blue'} in ${battle.battleCode} (+15 points).`
      );
      return { ok: true };
    },
    [activeProfile.displayName, persistAndBroadcast, pushToast, state.activeProfileId, state.battles, state.userVotes]
  );

  const completeBattle = useCallback(
    (battleId: string, overrideSide?: BattleSide) => {
      let rejectedReason = '';
      persistAndBroadcast((prev) => {
        const target = prev.battles.find((b) => b.id === battleId);
        if (!target) return prev;
        if (target.status === 'completed' || target.status === 'cancelled') {
          rejectedReason = 'This battle is already finalized.';
          return prev;
        }
        if (target.status === 'scheduled') {
          rejectedReason = 'Cannot close a scheduled battle before it begins.';
          return prev;
        }

        const calculated = calculateWinnerSide(target.orangeVotes, target.blueVotes);
        let winnerSide: BattleSide | null = overrideSide ?? calculated;
        let nextStatus: Battle['status'] = 'completed';

        // Never advance the losing side automatically; only explicit overrides resolve ties
        if (!winnerSide) {
          nextStatus = 'draw';
        } else if (overrideSide && calculated && overrideSide !== calculated) {
          rejectedReason = 'Cannot advance the lower-voted competitor.';
          return prev;
        }

        const nextBattles = prev.battles.map((b) =>
          b.id === battleId ? { ...b, status: nextStatus, winnerSide } : b
        );

        let nextComps = prev.competitions;
        if (winnerSide) {
          soundEngine.playChampion();
          nextComps = prev.competitions.map((c) => {
            if (c.id !== target.competitionId) return c;
            const match = c.matches.find((m) => m.battleId === battleId);
            if (!match) return c;
            const res = advanceBracketWinner(c.matches, match.id, winnerSide!);
            return {
              ...c,
              matches: res.matches,
              status: res.isChampion ? 'completed' : c.status,
              championProfileId: res.isChampion ? res.winnerProfileId : c.championProfileId,
            };
          });
        }

        return {
          ...prev,
          battles: nextBattles,
          competitions: nextComps,
          activityLogs: [
            {
              id: `act-${Date.now()}`,
              eventLabel: nextStatus === 'draw' ? 'Overtime Tie' : 'Match Result',
              summary:
                nextStatus === 'draw'
                  ? `${target.battleCode} finished in a tie and is awaiting a tie-break decision.`
                  : `${target.battleCode} completed — Team ${winnerSide === 'orange' ? 'Orange' : 'Blue'} advances.`,
              createdAt: new Date().toISOString(),
            },
            ...prev.activityLogs.slice(0, 24),
          ],
        };
      });
      if (rejectedReason) {
        pushToast('red', 'Action Blocked', rejectedReason);
      } else {
        pushToast('green', 'Battle Result Updated', 'The bracket and live stream overlay have been refreshed.');
      }
    },
    [persistAndBroadcast, pushToast]
  );

  const submitClip = useCallback(
    (input: {
      competitionId: string;
      title: string;
      description: string;
      category: ClipCategory;
      videoUrl: string;
      posterUrl: string;
      attribution: string;
      rightsConfirmed: boolean;
    }) => {
      const clipId = `cl-${Date.now()}`;
      const subId = `sub-${Date.now()}`;
      const nowIso = new Date().toISOString();
      persistAndBroadcast((prev) => ({
        ...prev,
        clips: [
          {
            id: clipId,
            ownerId: prev.activeProfileId,
            title: input.title,
            description: input.description,
            category: input.category,
            videoUrl: input.videoUrl,
            posterUrl: input.posterUrl,
            durationSeconds: 9,
            attribution: input.attribution,
            rightsConfirmed: input.rightsConfirmed,
            totalVotesReceived: 0,
            createdAt: nowIso,
          },
          ...prev.clips,
        ],
        submissions: [
          {
            id: subId,
            competitionId: input.competitionId,
            clipId,
            submitterId: prev.activeProfileId,
            status: 'pending',
            reviewFeedback: '',
            createdAt: nowIso,
          },
          ...prev.submissions,
        ],
        notifications: [
          {
            id: `n-${Date.now()}`,
            title: 'Clip Submitted',
            body: `"${input.title}" is now waiting for review.`,
            link: '/control?tab=submissions',
            read: false,
            createdAt: nowIso,
          },
          ...prev.notifications,
        ],
        activityLogs: [
          {
            id: `act-${Date.now()}`,
            eventLabel: 'Submission',
            summary: `${activeProfile.displayName} submitted "${input.title}".`,
            createdAt: nowIso,
          },
          ...prev.activityLogs.slice(0, 24),
        ],
      }));
      soundEngine.playUnlock();
      pushToast('green', 'Clip Submitted', `"${input.title}" is queued for review.`);
    },
    [activeProfile.displayName, persistAndBroadcast, pushToast]
  );

  const reviewSubmission = useCallback(
    (submissionId: string, status: SubmissionStatus, feedback: string) => {
      const friendly = status.charAt(0).toUpperCase() + status.slice(1);
      persistAndBroadcast((prev) => ({
        ...prev,
        submissions: prev.submissions.map((s) =>
          s.id === submissionId ? { ...s, status, reviewFeedback: feedback } : s
        ),
        activityLogs: [
          {
            id: `act-${Date.now()}`,
            eventLabel: 'Review',
            summary: `A clip submission was marked ${friendly}.`,
            createdAt: new Date().toISOString(),
          },
          ...prev.activityLogs.slice(0, 24),
        ],
      }));
      pushToast(status === 'rejected' ? 'red' : 'green', `Submission ${friendly}`, feedback || 'Status updated.');
    },
    [persistAndBroadcast, pushToast]
  );

  const registerForTournament = useCallback(
    (competitionId: string) => {
      persistAndBroadcast((prev) => ({
        ...prev,
        competitions: prev.competitions.map((c) => {
          if (c.id !== competitionId) return c;
          if (c.participantIds.includes(prev.activeProfileId)) return c;
          if (c.participantIds.length >= c.maxParticipants) return c;
          return { ...c, participantIds: [...c.participantIds, prev.activeProfileId] };
        }),
      }));
      pushToast('blue', 'Spot Reserved', 'You are registered for this tournament.');
    },
    [persistAndBroadcast, pushToast]
  );

  const createCompetition = useCallback(
    (input: CreateCompInput): string => {
      const id = `comp-${Date.now().toString(36)}`;
      const slug = input.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 36);
      persistAndBroadcast((prev) => {
        const clipLookup: Record<string, string | undefined> = {};
        prev.clips.forEach((c) => {
          if (!clipLookup[c.ownerId]) clipLookup[c.ownerId] = c.id;
        });
        const seededParticipants = prev.profiles
          .slice(0, Math.min(input.maxParticipants, prev.profiles.length))
          .map((p) => p.id);
        const matches = generateSingleEliminationBracket(id, input.maxParticipants, seededParticipants, clipLookup);
        const newComp: Competition = {
          id,
          slug,
          creatorId: prev.activeProfileId,
          title: input.title,
          description: input.description,
          category: input.category,
          status: input.publish ? 'live' : 'draft',
          maxParticipants: input.maxParticipants,
          submissionDeadline: new Date(Date.now() + 72 * 3600_000).toISOString(),
          clipMaxSeconds: input.clipMaxSeconds,
          votingDurationMinutes: input.votingDurationMinutes,
          tieBreakRule: input.tieBreakRule,
          branding: {
            orange: input.orangeColor,
            blue: input.blueColor,
            background: input.background,
            badgeText: input.badgeText || 'Custom Event',
          },
          broadcast: {
            overlayLayout: input.overlayLayout,
            showTimer: input.showTimer,
            showCounts: input.showCounts,
            autoAdvance: input.autoAdvance,
          },
          participantIds: seededParticipants,
          matches,
          championProfileId: null,
          createdAt: new Date().toISOString(),
        };
        return {
          ...prev,
          competitions: [newComp, ...prev.competitions],
          overlaySettings: {
            ...prev.overlaySettings,
            [id]: {
              competitionId: id,
              layoutMode: input.overlayLayout,
              orangeColor: input.orangeColor,
              blueColor: input.blueColor,
              position: 'bottom',
              scale: 1,
              opacity: 0.94,
              fontStyle: 'anton',
              showTimer: input.showTimer,
              showRound: true,
              showBranding: true,
              showCounts: input.showCounts,
              canvasResolution: '1920x1080',
              testWinnerPreview: false,
            },
          },
          activityLogs: [
            {
              id: `act-${Date.now()}`,
              eventLabel: input.publish ? 'Tournament Published' : 'Draft Saved',
              summary: `"${input.title}" created with ${input.maxParticipants} competitor slots.`,
              createdAt: new Date().toISOString(),
            },
            ...prev.activityLogs.slice(0, 24),
          ],
        };
      });
      pushToast('green', input.publish ? 'Tournament Published' : 'Draft Saved', input.title);
      return id;
    },
    [persistAndBroadcast, pushToast]
  );

  const generateBracketForCompetition = useCallback(
    (competitionId: string) => {
      persistAndBroadcast((prev) => {
        const clipLookup: Record<string, string | undefined> = {};
        prev.clips.forEach((c) => {
          if (!clipLookup[c.ownerId]) clipLookup[c.ownerId] = c.id;
        });
        return {
          ...prev,
          competitions: prev.competitions.map((c) => {
            if (c.id !== competitionId) return c;
            const shuffled = [...c.participantIds].sort(() => Math.random() - 0.5);
            return {
              ...c,
              status: 'live',
              championProfileId: null,
              matches: generateSingleEliminationBracket(c.id, c.maxParticipants, shuffled, clipLookup),
            };
          }),
        };
      });
      pushToast('orange', 'Bracket Reseeded', 'Competitors shuffled into fresh opening matchups.');
    },
    [persistAndBroadcast, pushToast]
  );

  const advanceMatch = useCallback(
    (competitionId: string, matchId: string, side: BattleSide) => {
      let crownedName = '';
      let blockedReason = '';
      persistAndBroadcast((prev) => {
        const comp = prev.competitions.find((c) => c.id === competitionId);
        const target = comp?.matches.find((m) => m.id === matchId);
        if (!comp || !target) return prev;
        if (target.winnerProfileId) {
          blockedReason = 'A winner has already advanced from this match.';
          return prev;
        }
        const calc = calculateWinnerSide(target.orangeVotes, target.blueVotes);
        if (calc && side !== calc) {
          blockedReason = 'Cannot advance the lower-voted competitor.';
          return prev;
        }
        const res = advanceBracketWinner(comp.matches, matchId, side);
        if (res.alreadyAdvanced) {
          blockedReason = 'A winner has already advanced from this match.';
          return prev;
        }
        if (res.isChampion && res.winnerProfileId) {
          crownedName = prev.profiles.find((p) => p.id === res.winnerProfileId)?.displayName ?? 'Champion';
          soundEngine.playChampion();
        }
        const nextBattles = target.battleId
          ? prev.battles.map((b) => (b.id === target.battleId ? { ...b, status: 'completed' as const, winnerSide: side } : b))
          : prev.battles;

        return {
          ...prev,
          battles: nextBattles,
          competitions: prev.competitions.map((c) =>
            c.id !== competitionId
              ? c
              : {
                  ...c,
                  matches: res.matches,
                  status: res.isChampion ? 'completed' : c.status,
                  championProfileId: res.isChampion ? res.winnerProfileId : c.championProfileId,
                }
          ),
        };
      });
      if (blockedReason) {
        pushToast('red', 'Action Blocked', blockedReason);
      } else if (crownedName) {
        pushToast('green', `Champion Crowned: ${crownedName}`, 'Added to the Trophy Room.');
      } else {
        pushToast('orange', 'Winner Advanced', 'The next bracket matchup is now updated.');
      }
    },
    [persistAndBroadcast, pushToast]
  );

  const updateOverlaySettings = useCallback(
    (competitionId: string, patch: Partial<OverlaySettings>) => {
      persistAndBroadcast((prev) => {
        const current = prev.overlaySettings[competitionId] ?? {
          competitionId,
          layoutMode: 'bottom_bar',
          orangeColor: '#FF5722',
          blueColor: '#00D9FF',
          position: 'bottom',
          scale: 1,
          opacity: 0.94,
          fontStyle: 'anton',
          showTimer: true,
          showRound: true,
          showBranding: true,
          showCounts: true,
          canvasResolution: '1920x1080',
          testWinnerPreview: false,
        };
        return {
          ...prev,
          overlaySettings: {
            ...prev.overlaySettings,
            [competitionId]: { ...current, ...patch },
          },
        };
      });
    },
    [persistAndBroadcast]
  );

  const resetOverlaySettings = useCallback(
    (competitionId: string) => {
      updateOverlaySettings(competitionId, {
        layoutMode: 'bottom_bar',
        orangeColor: '#FF5722',
        blueColor: '#00D9FF',
        position: 'bottom',
        scale: 1,
        opacity: 0.94,
        fontStyle: 'anton',
        showTimer: true,
        showRound: true,
        showBranding: true,
        showCounts: true,
        canvasResolution: '1920x1080',
        testWinnerPreview: false,
      });
      pushToast('blue', 'Overlay Reset', 'Default broadcast styling restored.');
    },
    [pushToast, updateOverlaySettings]
  );

  const updateProfile = useCallback(
    (patch: Partial<Pick<Profile, 'displayName' | 'bio' | 'socials'>>) => {
      persistAndBroadcast((prev) => ({
        ...prev,
        profiles: prev.profiles.map((p) => (p.id === prev.activeProfileId ? { ...p, ...patch } : p)),
      }));
      pushToast('green', 'Profile Saved', 'Your public profile card is updated.');
    },
    [persistAndBroadcast, pushToast]
  );

  const markAllNotificationsRead = useCallback(() => {
    persistAndBroadcast((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));
  }, [persistAndBroadcast]);

  const getProfile = useCallback(
    (id: string | null | undefined) => (id ? state.profiles.find((p) => p.id === id) : undefined),
    [state.profiles]
  );
  const getClip = useCallback(
    (id: string | null | undefined) => (id ? state.clips.find((c) => c.id === id) : undefined),
    [state.clips]
  );
  const getCompetition = useCallback(
    (id: string | null | undefined) => (id ? state.competitions.find((c) => c.id === id) : undefined),
    [state.competitions]
  );
  const getBattle = useCallback(
    (id: string | null | undefined) => (id ? state.battles.find((b) => b.id === id) : undefined),
    [state.battles]
  );

  const value = useMemo(
    () => ({
      isConnectedMode: isSupabaseConfigured,
      state,
      activeProfile,
      toasts,
      soundEnabled,
      toggleSound,
      dismissToast,
      pushToast,
      switchRole,
      resetDemo,
      castVote,
      hasVoted,
      markClipWatched,
      completeBattle,
      submitClip,
      reviewSubmission,
      registerForTournament,
      createCompetition,
      generateBracketForCompetition,
      advanceMatch,
      updateOverlaySettings,
      resetOverlaySettings,
      updateProfile,
      markAllNotificationsRead,
      getProfile,
      getClip,
      getCompetition,
      getBattle,
    }),
    [
      state, activeProfile, toasts, soundEnabled, toggleSound, dismissToast, pushToast,
      switchRole, resetDemo, castVote, hasVoted, markClipWatched, completeBattle, submitClip,
      reviewSubmission, registerForTournament, createCompetition, generateBracketForCompetition,
      advanceMatch, updateOverlaySettings, resetOverlaySettings, updateProfile,
      markAllNotificationsRead, getProfile, getClip, getCompetition, getBattle,
    ]
  );

  return <ArenaContext.Provider value={value}>{children}</ArenaContext.Provider>;
};

export function useArena() {
  const ctx = useContext(ArenaContext);
  if (!ctx) throw new Error('useArena must be used inside ArenaProvider');
  return ctx;
}
