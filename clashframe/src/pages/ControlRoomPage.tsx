import { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  Activity,
  BarChart3,
  Check,
  Copy,
  Crown,
  ExternalLink,
  FolderKanban,
  Inbox,
  LayoutDashboard,
  PlusCircle,
  Radio,
  RotateCcw,
  Settings,
  Swords,
  Tv,
  Users,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useArena } from '../context/ArenaContext';
import { CLIP_CATEGORIES } from '../data/seedData';
import { getBattleStatusMeta, getVotePercentages } from '../lib/battleStatus';
import { Avatar } from '../components/Avatar';
import type { ClipCategory, OverlayLayout, TieBreakRule } from '../types';

type TabKey =
  | 'overview'
  | 'competitions'
  | 'create'
  | 'submissions'
  | 'battles'
  | 'community'
  | 'analytics'
  | 'overlays'
  | 'settings';

const NAV_ITEMS: { id: TabKey; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'competitions', label: 'Competitions', icon: FolderKanban },
  { id: 'create', label: 'Create Tournament', icon: PlusCircle },
  { id: 'submissions', label: 'Clip Review', icon: Inbox },
  { id: 'battles', label: 'Battles', icon: Swords },
  { id: 'community', label: 'Competitors', icon: Users },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'overlays', label: 'Stream Overlays', icon: Tv },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export function ControlRoomPage() {
  const {
    state,
    isConnectedMode,
    soundEnabled,
    toggleSound,
    resetDemo,
    switchRole,
    getClip,
    getProfile,
    reviewSubmission,
    createCompetition,
    generateBracketForCompetition,
    completeBattle,
    updateOverlaySettings,
    resetOverlaySettings,
    pushToast,
  } = useArena();

  const [params, setParams] = useSearchParams();
  const navigate = useNavigate();
  const tabParam = (params.get('tab') ?? 'overview') as TabKey;
  const [tab, setTab] = useState<TabKey>(NAV_ITEMS.some((i) => i.id === tabParam) ? tabParam : 'overview');
  const [overlayCompId, setOverlayCompId] = useState(state.competitions[0]?.id ?? 'comp-neon-open');
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [previewBg, setPreviewBg] = useState<'gameplay' | 'transparent'>('gameplay');
  const [showSafeGuides, setShowSafeGuides] = useState(true);

  useEffect(() => {
    const q = params.get('tab') as TabKey | null;
    if (q && NAV_ITEMS.some((i) => i.id === q) && q !== tab) setTab(q);
  }, [params, tab]);

  const selectTab = (next: TabKey) => {
    setTab(next);
    setParams({ tab: next });
  };

  // 5-Step Create Tournament Wizard state
  const [step, setStep] = useState(1);
  const [dirty, setDirty] = useState(false);
  const [wError, setWError] = useState('');
  const [wTitle, setWTitle] = useState('');
  const [wDesc, setWDesc] = useState('');
  const [wCat, setWCat] = useState<ClipCategory>('Best Gameplay');
  const [wMax, setWMax] = useState<4 | 8 | 16 | 32>(8);
  const [wClipSec, setWClipSec] = useState(45);
  const [wVoteMin, setWVoteMin] = useState(20);
  const [wTie, setWTie] = useState<TieBreakRule>('moderator_overtime');
  const [wOrange, setWOrange] = useState('#FF5722');
  const [wBlue, setWBlue] = useState('#00D9FF');
  const [wBg, setWBg] = useState<'grid' | 'carbon' | 'scanline'>('grid');
  const [wBadge, setWBadge] = useState('Season 05');
  const [wOverlayLayout, setWOverlayLayout] = useState<OverlayLayout>('bottom_bar');
  const [wShowTimer, setWShowTimer] = useState(true);
  const [wShowCounts, setWShowCounts] = useState(true);
  const [wAutoAdvance, setWAutoAdvance] = useState(true);

  const isPrivileged = state.role === 'creator' || state.role === 'moderator' || state.role === 'admin';

  // Viewer gate: offer clean one-click transition into Creator Demo
  if (!isPrivileged) {
    return (
      <div className="max-w-[740px] mx-auto px-4 sm:px-6 py-20 text-center flex flex-col items-center gap-5">
        <span className="w-16 h-16 cf-cut bg-[#17181B] border border-[#FF5722] flex items-center justify-center">
          <Radio className="w-7 h-7 text-[#FF5722]" />
        </span>
        <h1 className="font-display text-4xl sm:text-5xl text-[#F5F5F5]">Creator Control Room</h1>
        <p className="text-base text-[#B2B6C0] max-w-lg leading-relaxed">
          You are currently browsing as a <strong className="text-[#F5F5F5]">Viewer</strong>. Switch into{' '}
          <strong className="text-[#FF8A00]">Creator Demo</strong> mode to set up competitions, review clips,
          and customize live stream overlays.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => switchRole('creator')}
            className="min-h-[48px] px-7 cf-cut-btn bg-[#FF5722] hover:bg-[#FF8A00] text-[#090909] font-heading text-sm font-bold uppercase tracking-[0.08em] cursor-pointer"
          >
            Enter Creator Demo &amp; Continue
          </button>
          <Link
            to="/battles"
            className="min-h-[48px] px-6 flex items-center border border-[#3F434F] text-sm font-heading font-semibold uppercase text-[#F5F5F5]"
          >
            Back to Battles
          </Link>
        </div>
      </div>
    );
  }

  // Reconciled dashboard totals directly from active battles
  const totalVotes = state.battles.reduce((acc, b) => acc + b.orangeVotes + b.blueVotes, 0);
  const pendingSubs = state.submissions.filter((s) => s.status === 'pending').length;
  const activeBattles = state.battles.filter((b) => b.status === 'active');
  const featuredLive = activeBattles[0];

  const activeOverlay = state.overlaySettings[overlayCompId] ?? {
    competitionId: overlayCompId,
    layoutMode: 'bottom_bar' as OverlayLayout,
    orangeColor: '#FF5722',
    blueColor: '#00D9FF',
    position: 'bottom' as const,
    scale: 1,
    opacity: 0.94,
    fontStyle: 'anton' as const,
    showTimer: true,
    showRound: true,
    showBranding: true,
    showCounts: true,
    canvasResolution: '1920x1080' as const,
    testWinnerPreview: false,
  };

  const overlayBattle =
    state.battles.find((b) => b.competitionId === overlayCompId && b.status === 'active') ??
    state.battles.find((b) => b.competitionId === overlayCompId) ??
    state.battles[0];
  const ovVotes = overlayBattle ? getVotePercentages(overlayBattle.orangeVotes, overlayBattle.blueVotes) : { orangePct: 0, bluePct: 0, total: 0 };
  const ovMeta = overlayBattle ? getBattleStatusMeta(overlayBattle) : null;
  const ovOrangeUser = getProfile(overlayBattle?.orangeCreatorId);
  const ovBlueUser = getProfile(overlayBattle?.blueCreatorId);

  const overlayAbsoluteUrl = `${window.location.origin}${window.location.pathname}#/overlay/${overlayCompId}`;

  const copyOverlayUrl = () => {
    navigator.clipboard?.writeText(overlayAbsoluteUrl).then(() => {
      setCopiedUrl(true);
      pushToast('green', 'Overlay URL Copied', 'Paste into OBS Studio as a Browser Source.');
      window.setTimeout(() => setCopiedUrl(false), 2000);
    });
  };

  const nextStep = () => {
    if (step === 1 && !wTitle.trim()) {
      setWError('Please enter a tournament name to continue.');
      return;
    }
    setWError('');
    setStep((s) => Math.min(5, s + 1));
  };

  const handleCancelWizard = () => {
    if (dirty && !window.confirm('Discard your unsaved competition setup?')) return;
    setDirty(false);
    setWTitle('');
    setWDesc('');
    setStep(1);
    selectTab('overview');
  };

  const submitWizard = (publish: boolean) => {
    if (!wTitle.trim()) {
      setWError('Please enter a tournament name.');
      setStep(1);
      return;
    }
    const createdId = createCompetition({
      title: wTitle.trim(),
      description: wDesc.trim() || 'Community clip battle bracket created in the Control Room.',
      category: wCat,
      maxParticipants: wMax,
      clipMaxSeconds: wClipSec,
      votingDurationMinutes: wVoteMin,
      tieBreakRule: wTie,
      orangeColor: wOrange,
      blueColor: wBlue,
      background: wBg,
      badgeText: wBadge,
      overlayLayout: wOverlayLayout,
      showTimer: wShowTimer,
      showCounts: wShowCounts,
      autoAdvance: wAutoAdvance,
      publish,
    });
    setDirty(false);
    setWTitle('');
    setWDesc('');
    setStep(1);
    navigate(`/tournaments?id=${createdId}`);
  };

  const chartSeries = [180, 310, 440, 390, 620, 745, 680, 910, 1080, Math.max(920, Math.round(totalVotes * 0.34))];

  return (
    <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 lg:grid-cols-[256px_1fr] gap-6">
      {/* Sidebar */}
      <aside className="cf-cut bg-[#111214] border border-[#282A30] p-4 flex flex-col gap-2 self-start lg:sticky lg:top-[88px]">
        <div className="pb-3 mb-1 border-b border-[#282A30]">
          <p className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[#FF8A00]">
            Organizer Suite
          </p>
          <p className="font-display text-2xl text-[#F5F5F5]">Control Room</p>
          <p className="font-mono-tech text-xs text-[#00D9FF] mt-0.5">
            {isConnectedMode ? 'Live Arena' : `Demo · ${state.role.charAt(0).toUpperCase() + state.role.slice(1)}`}
          </p>
        </div>

        <nav className="flex lg:flex-col gap-1 overflow-x-auto pb-1 lg:pb-0">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => selectTab(item.id)}
                className={`shrink-0 flex items-center gap-2.5 px-3 py-2.5 text-sm font-heading font-semibold border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#17181B] border-[#FF5722] text-[#F5F5F5]'
                    : 'bg-transparent border-transparent text-[#B2B6C0] hover:text-[#F5F5F5] hover:bg-[#17181B]/60'
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-[#FF5722]' : ''}`} />
                <span className="whitespace-nowrap">{item.label}</span>
                {item.id === 'submissions' && pendingSubs > 0 && (
                  <span className="ml-auto font-mono-tech text-xs px-1.5 py-0.5 bg-[#FF5722] text-[#090909] font-bold">
                    {pendingSubs}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Content */}
      <div className="flex flex-col gap-6 min-w-0">
        {tab === 'overview' && (
          <>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'Tournaments', value: state.competitions.length, color: '#F5F5F5' },
                { label: 'Submissions', value: state.submissions.length, color: '#00D9FF' },
                { label: 'Total Votes', value: totalVotes.toLocaleString(), color: '#FF8A00' },
                { label: 'Live Battles', value: activeBattles.length, color: '#42FF87' },
              ].map((stat) => (
                <div key={stat.label} className="cf-cut-sm bg-[#111214] border border-[#282A30] p-4">
                  <p className="font-heading text-xs font-semibold uppercase text-[#B2B6C0]">{stat.label}</p>
                  <p className="font-display text-3xl sm:text-4xl tabular-nums mt-1" style={{ color: stat.color }}>
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>

            {featuredLive && (
              <div className="cf-cut bg-[#111214] border border-[#282A30] p-5 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="font-mono-tech text-xs uppercase text-[#42FF87]">Currently Live</p>
                  <h2 className="font-display text-2xl sm:text-3xl text-[#F5F5F5] mt-0.5">
                    {featuredLive.battleCode} · {featuredLive.roundLabel}
                  </h2>
                  <p className="text-sm text-[#B2B6C0] mt-1">
                    {getProfile(featuredLive.orangeCreatorId)?.displayName} ({featuredLive.orangeVotes}) vs{' '}
                    {getProfile(featuredLive.blueCreatorId)?.displayName} ({featuredLive.blueVotes})
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Link to={`/battles/${featuredLive.id}`} className="min-h-[42px] px-4 flex items-center bg-[#FF5722] text-[#090909] font-heading text-xs font-bold uppercase">
                    Open Arena
                  </Link>
                  <button type="button" onClick={() => selectTab('overlays')} className="min-h-[42px] px-4 border border-[#3F434F] text-xs font-heading font-semibold uppercase text-[#F5F5F5] cursor-pointer">
                    Stream Overlay
                  </button>
                </div>
              </div>
            )}

            <div className="cf-cut bg-[#111214] border border-[#282A30] p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <div>
                  <p className="font-mono-tech text-xs uppercase text-[#00D9FF]">Sample Engagement Chart</p>
                  <h2 className="font-display text-2xl text-[#F5F5F5]">Voting Activity</h2>
                </div>
                <span className="font-mono-tech text-xs px-2.5 py-1 border border-[#3F434F] text-[#B2B6C0]">
                  Simulated Demo Data
                </span>
              </div>
              <svg viewBox="0 0 600 180" className="w-full h-44" role="img" aria-label="Sample voting activity chart">
                {[30, 70, 110, 150].map((y) => (
                  <line key={y} x1="0" y1={y} x2="600" y2={y} stroke="#232630" strokeWidth="1" />
                ))}
                <polyline
                  fill="none"
                  stroke="#FF5722"
                  strokeWidth="3"
                  points={chartSeries.map((v, i) => `${(i / (chartSeries.length - 1)) * 580 + 10},${165 - (v / 1350) * 145}`).join(' ')}
                />
                {chartSeries.map((v, i) => (
                  <circle key={i} cx={(i / (chartSeries.length - 1)) * 580 + 10} cy={165 - (v / 1350) * 145} r="4.5" fill="#00D9FF" />
                ))}
              </svg>
            </div>

            <div className="cf-cut bg-[#111214] border border-[#282A30] p-5">
              <h2 className="font-heading text-xs font-bold uppercase tracking-[0.12em] text-[#B2B6C0] mb-3 flex items-center gap-2">
                <Activity className="w-4 h-4 text-[#FF5722]" /> Recent Activity
              </h2>
              <ul className="flex flex-col gap-2">
                {state.activityLogs.slice(0, 6).map((log) => (
                  <li key={log.id} className="flex flex-wrap items-center justify-between gap-3 py-2 border-b border-[#1E2026] last:border-0 text-sm">
                    <span className="text-[#F5F5F5]">{log.summary}</span>
                    <span className="font-mono-tech text-xs text-[#B2B6C0]">{log.eventLabel}</span>
                  </li>
                ))}
              </ul>
            </div>
          </>
        )}

        {tab === 'competitions' && (
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display text-3xl text-[#F5F5F5]">Competitions</h2>
              <button type="button" onClick={() => selectTab('create')} className="min-h-[42px] px-4 cf-cut-btn bg-[#FF5722] text-[#090909] font-heading text-xs font-bold uppercase cursor-pointer">
                + Host a Battle
              </button>
            </div>
            {state.competitions.map((c) => (
              <div key={c.id} className="cf-cut-sm bg-[#111214] border border-[#282A30] p-5 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="font-mono-tech text-xs uppercase text-[#00D9FF]">{c.status} · {c.maxParticipants} Competitors</span>
                  <h3 className="font-display text-2xl text-[#F5F5F5] mt-0.5">{c.title}</h3>
                  <p className="text-sm text-[#B2B6C0] mt-1">{c.description}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button type="button" onClick={() => generateBracketForCompetition(c.id)} className="min-h-[40px] px-3.5 bg-[#17181B] border border-[#3F434F] hover:border-[#FF5722] font-heading text-xs font-semibold uppercase text-[#F5F5F5] cursor-pointer">
                    Reseed Bracket
                  </button>
                  <Link to={`/tournaments?id=${c.id}`} className="min-h-[40px] px-3.5 flex items-center bg-[#00D9FF] text-[#090909] font-heading text-xs font-bold uppercase">
                    View Bracket
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 5-STEP CREATE TOURNAMENT WIZARD */}
        {tab === 'create' && (
          <div className="cf-cut bg-[#111214] border border-[#282A30] p-6 flex flex-col gap-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#282A30] pb-4">
              <div>
                <p className="font-mono-tech text-xs uppercase text-[#FF8A00]">Step {step} of 5</p>
                <h2 className="font-display text-3xl text-[#F5F5F5]">
                  {step === 1
                    ? 'Competition Information'
                    : step === 2
                    ? 'Participants and Rules'
                    : step === 3
                    ? 'Visual Branding'
                    : step === 4
                    ? 'Broadcast Settings'
                    : 'Review and Create'}
                </h2>
              </div>
              <div className="flex gap-1.5">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setStep(n)}
                    className={`w-9 h-9 font-mono-tech text-xs border cursor-pointer ${
                      step === n ? 'bg-[#FF5722] border-[#FF5722] text-[#090909] font-bold' : step > n ? 'bg-[#42FF87]/20 border-[#42FF87] text-[#42FF87]' : 'bg-[#17181B] border-[#282A30] text-[#B2B6C0]'
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>

            {wError && <p className="text-sm text-[#FF6B78] bg-[#FF4655]/12 border border-[#FF4655]/45 px-3.5 py-2.5">{wError}</p>}

            <div className="grid grid-cols-1 xl:grid-cols-[1fr_320px] gap-6 items-start">
              <div className="flex flex-col gap-4">
                {step === 1 && (
                  <>
                    <label className="flex flex-col gap-1.5">
                      <span className="font-heading text-xs font-semibold uppercase text-[#B2B6C0]">Competition Name *</span>
                      <input value={wTitle} onChange={(e) => { setWTitle(e.target.value); setDirty(true); }} placeholder="e.g. Friday Clutch Showdown" className="px-3.5 py-2.5 bg-[#17181B] border border-[#3F434F] text-base text-[#F5F5F5]" />
                    </label>
                    <label className="flex flex-col gap-1.5">
                      <span className="font-heading text-xs font-semibold uppercase text-[#B2B6C0]">Description</span>
                      <textarea rows={3} value={wDesc} onChange={(e) => { setWDesc(e.target.value); setDirty(true); }} placeholder="Explain what makes this competition exciting..." className="px-3.5 py-2.5 bg-[#17181B] border border-[#3F434F] text-sm text-[#F5F5F5]" />
                    </label>
                    <label className="flex flex-col gap-1.5">
                      <span className="font-heading text-xs font-semibold uppercase text-[#B2B6C0]">Primary Category</span>
                      <select value={wCat} onChange={(e) => { setWCat(e.target.value as ClipCategory); setDirty(true); }} className="px-3.5 py-2.5 bg-[#17181B] border border-[#3F434F] text-sm text-[#F5F5F5]">
                        {CLIP_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                      </select>
                    </label>
                  </>
                )}

                {step === 2 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="flex flex-col gap-1.5">
                      <span className="font-heading text-xs font-semibold uppercase text-[#B2B6C0]">Bracket Size</span>
                      <select value={wMax} onChange={(e) => { setWMax(Number(e.target.value) as 4 | 8 | 16 | 32); setDirty(true); }} className="px-3.5 py-2.5 bg-[#17181B] border border-[#3F434F] text-sm text-[#F5F5F5]">
                        <option value={4}>4 Competitors</option>
                        <option value={8}>8 Competitors</option>
                        <option value={16}>16 Competitors</option>
                        <option value={32}>32 Competitors</option>
                      </select>
                    </label>
                    <label className="flex flex-col gap-1.5">
                      <span className="font-heading text-xs font-semibold uppercase text-[#B2B6C0]">Tie-Break Rule</span>
                      <select value={wTie} onChange={(e) => { setWTie(e.target.value as TieBreakRule); setDirty(true); }} className="px-3.5 py-2.5 bg-[#17181B] border border-[#3F434F] text-sm text-[#F5F5F5]">
                        <option value="moderator_overtime">Moderator Overtime</option>
                        <option value="higher_seed">Higher Seed Advances</option>
                        <option value="earliest_submission">Earliest Submission</option>
                      </select>
                    </label>
                    <label className="flex flex-col gap-1.5">
                      <span className="font-heading text-xs font-semibold uppercase text-[#B2B6C0]">Max Clip Length (seconds)</span>
                      <input type="number" min={10} max={180} value={wClipSec} onChange={(e) => setWClipSec(Number(e.target.value))} className="px-3.5 py-2.5 bg-[#17181B] border border-[#3F434F] text-sm text-[#F5F5F5]" />
                    </label>
                    <label className="flex flex-col gap-1.5">
                      <span className="font-heading text-xs font-semibold uppercase text-[#B2B6C0]">Voting Window (minutes)</span>
                      <input type="number" min={5} max={1440} value={wVoteMin} onChange={(e) => setWVoteMin(Number(e.target.value))} className="px-3.5 py-2.5 bg-[#17181B] border border-[#3F434F] text-sm text-[#F5F5F5]" />
                    </label>
                  </div>
                )}

                {step === 3 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="flex flex-col gap-1.5">
                      <span className="font-heading text-xs font-semibold uppercase text-[#B2B6C0]">Team Orange Accent</span>
                      <input type="color" value={wOrange} onChange={(e) => setWOrange(e.target.value)} className="h-11 w-full bg-[#17181B] border border-[#3F434F] p-1 cursor-pointer" />
                    </label>
                    <label className="flex flex-col gap-1.5">
                      <span className="font-heading text-xs font-semibold uppercase text-[#B2B6C0]">Team Blue Accent</span>
                      <input type="color" value={wBlue} onChange={(e) => setWBlue(e.target.value)} className="h-11 w-full bg-[#17181B] border border-[#3F434F] p-1 cursor-pointer" />
                    </label>
                    <label className="flex flex-col gap-1.5">
                      <span className="font-heading text-xs font-semibold uppercase text-[#B2B6C0]">Stage Background</span>
                      <select value={wBg} onChange={(e) => setWBg(e.target.value as 'grid' | 'carbon' | 'scanline')} className="px-3.5 py-2.5 bg-[#17181B] border border-[#3F434F] text-sm text-[#F5F5F5]">
                        <option value="grid">Industrial Grid</option>
                        <option value="carbon">Carbon Matte</option>
                        <option value="scanline">Broadcast Scanline</option>
                      </select>
                    </label>
                    <label className="flex flex-col gap-1.5">
                      <span className="font-heading text-xs font-semibold uppercase text-[#B2B6C0]">Event Badge</span>
                      <input value={wBadge} onChange={(e) => setWBadge(e.target.value)} className="px-3.5 py-2.5 bg-[#17181B] border border-[#3F434F] text-sm text-[#F5F5F5]" />
                    </label>
                  </div>
                )}

                {step === 4 && (
                  <div className="flex flex-col gap-4">
                    <label className="flex flex-col gap-1.5">
                      <span className="font-heading text-xs font-semibold uppercase text-[#B2B6C0]">Default Stream Overlay Layout</span>
                      <select value={wOverlayLayout} onChange={(e) => setWOverlayLayout(e.target.value as OverlayLayout)} className="px-3.5 py-2.5 bg-[#17181B] border border-[#3F434F] text-sm text-[#F5F5F5]">
                        <option value="bottom_bar">Minimal Bottom Bar</option>
                        <option value="full_battle">Full Battle Overlay</option>
                        <option value="floating_scoreboard">Floating Scoreboard</option>
                        <option value="winner">Winner Announcement</option>
                      </select>
                    </label>
                    <div className="flex flex-col gap-2.5 text-sm text-[#F5F5F5]">
                      <label className="flex items-center gap-2.5 cursor-pointer">
                        <input type="checkbox" checked={wShowTimer} onChange={(e) => setWShowTimer(e.target.checked)} className="accent-[#FF5722]" />
                        Display countdown timer on stream overlay
                      </label>
                      <label className="flex items-center gap-2.5 cursor-pointer">
                        <input type="checkbox" checked={wShowCounts} onChange={(e) => setWShowCounts(e.target.checked)} className="accent-[#FF5722]" />
                        Display live vote counts during active rounds
                      </label>
                      <label className="flex items-center gap-2.5 cursor-pointer">
                        <input type="checkbox" checked={wAutoAdvance} onChange={(e) => setWAutoAdvance(e.target.checked)} className="accent-[#FF5722]" />
                        Automatically advance winners to the next round
                      </label>
                    </div>
                  </div>
                )}

                {step === 5 && (
                  <div className="p-5 bg-[#17181B] border border-[#3F434F] flex flex-col gap-2.5 text-sm">
                    <h3 className="font-display text-3xl text-[#F5F5F5]">{wTitle || 'Untitled Competition'}</h3>
                    <p className="text-[#B2B6C0]">{wDesc || 'No description entered yet.'}</p>
                    <div className="grid grid-cols-2 gap-2 pt-3 border-t border-[#282A30] text-xs font-mono-tech text-[#B2B6C0]">
                      <span>Category: <strong className="text-[#F5F5F5]">{wCat}</strong></span>
                      <span>Size: <strong className="text-[#F5F5F5]">{wMax} Competitors</strong></span>
                      <span>Clip Limit: <strong className="text-[#F5F5F5]">{wClipSec}s</strong></span>
                      <span>Voting Window: <strong className="text-[#F5F5F5]">{wVoteMin} min</strong></span>
                      <span>Tie-Break: <strong className="text-[#F5F5F5]">{wTie.replace(/_/g, ' ')}</strong></span>
                      <span>Overlay: <strong className="text-[#00D9FF]">{wOverlayLayout.replace(/_/g, ' ')}</strong></span>
                    </div>
                  </div>
                )}
              </div>

              {/* Live Visual Preview Card */}
              <div className="cf-cut-sm bg-[#0D0E11] border border-[#3F434F] p-4 flex flex-col gap-3">
                <p className="font-mono-tech text-xs uppercase text-[#B2B6C0]">Live Card Preview</p>
                <div className="flex justify-between items-center">
                  <span className="font-mono-tech text-xs px-2 py-0.5 bg-[#17181B] border" style={{ borderColor: wOrange, color: wOrange }}>
                    {wBadge || 'Event'}
                  </span>
                  <span className="font-mono-tech text-xs text-[#42FF87]">{wMax} Seeds</span>
                </div>
                <p className="font-display text-2xl text-[#F5F5F5] leading-tight">
                  {wTitle || 'Competition Title'}
                </p>
                <p className="text-xs text-[#B2B6C0]">{wCat} · {wClipSec}s clips</p>
                <div className="h-2.5 flex w-full">
                  <span className="flex-1" style={{ backgroundColor: wOrange }} />
                  <span className="flex-1" style={{ backgroundColor: wBlue }} />
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#282A30]">
              <div className="flex gap-2">
                <button type="button" onClick={handleCancelWizard} className="min-h-[42px] px-4 border border-[#282A30] text-xs font-heading font-semibold uppercase text-[#B2B6C0] hover:text-[#FF6B78] cursor-pointer">
                  Cancel
                </button>
                <button type="button" disabled={step === 1} onClick={() => setStep((s) => Math.max(1, s - 1))} className="min-h-[42px] px-4 border border-[#3F434F] text-xs font-heading font-semibold uppercase text-[#F5F5F5] disabled:opacity-40 cursor-pointer">
                  Previous
                </button>
              </div>
              <div className="flex gap-2">
                {step < 5 ? (
                  <button type="button" onClick={nextStep} className="min-h-[42px] px-5 cf-cut-btn bg-[#00D9FF] text-[#090909] font-heading text-xs font-bold uppercase cursor-pointer">
                    Next Step
                  </button>
                ) : (
                  <>
                    <button type="button" onClick={() => submitWizard(false)} className="min-h-[42px] px-4 border border-[#3F434F] text-xs font-heading font-semibold uppercase text-[#F5F5F5] cursor-pointer">
                      Save Draft
                    </button>
                    <button type="button" onClick={() => submitWizard(true)} className="min-h-[42px] px-5 cf-cut-btn bg-[#FF5722] hover:bg-[#FF8A00] text-[#090909] font-heading text-xs font-bold uppercase cursor-pointer">
                      Create Competition
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        )}

        {tab === 'submissions' && (
          <div className="flex flex-col gap-4">
            <h2 className="font-display text-3xl text-[#F5F5F5]">Clip Review Queue</h2>
            {state.submissions.map((sub) => {
              const clip = getClip(sub.clipId);
              const user = getProfile(sub.submitterId);
              return (
                <div key={sub.id} className="cf-cut-sm bg-[#111214] border border-[#282A30] p-4 flex flex-col sm:flex-row gap-4">
                  <img src={clip?.posterUrl} alt={clip?.title} className="w-full sm:w-48 aspect-video object-cover border border-[#3F434F] shrink-0" />
                  <div className="flex-1 flex flex-col gap-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-heading text-base font-bold text-[#F5F5F5]">{clip?.title}</span>
                      <span className={`font-mono-tech text-xs uppercase px-2.5 py-0.5 ${sub.status === 'pending' ? 'bg-[#FF8A00]/20 text-[#FFBA5A]' : sub.status === 'rejected' ? 'bg-[#FF4655]/20 text-[#FF6B78]' : 'bg-[#42FF87]/20 text-[#42FF87]'}`}>
                        {sub.status}
                      </span>
                    </div>
                    <p className="text-sm text-[#00D9FF]">{user?.displayName} · {clip?.category}</p>
                    <p className="text-sm text-[#B2B6C0]">{clip?.description}</p>
                    <div className="flex flex-wrap gap-2 mt-1">
                      <button type="button" onClick={() => reviewSubmission(sub.id, 'approved', 'Approved for bracket seeding.')} className="px-3.5 py-2 bg-[#42FF87]/15 border border-[#42FF87]/60 text-[#42FF87] font-heading text-xs font-bold uppercase cursor-pointer">
                        Approve
                      </button>
                      <button type="button" onClick={() => reviewSubmission(sub.id, 'selected', 'Selected for the featured lineup.')} className="px-3.5 py-2 bg-[#00D9FF]/15 border border-[#00D9FF]/60 text-[#00D9FF] font-heading text-xs font-bold uppercase cursor-pointer">
                        Select
                      </button>
                      <button type="button" onClick={() => reviewSubmission(sub.id, 'rejected', 'Did not meet competition requirements.')} className="px-3.5 py-2 bg-[#FF4655]/15 border border-[#FF4655]/60 text-[#FF6B78] font-heading text-xs font-bold uppercase cursor-pointer">
                        Reject
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {tab === 'battles' && (
          <div className="flex flex-col gap-4">
            <h2 className="font-display text-3xl text-[#F5F5F5]">Manage Battles</h2>
            {state.battles.map((b) => {
              const meta = getBattleStatusMeta(b);
              return (
                <div key={b.id} className="cf-cut-sm bg-[#111214] border border-[#282A30] p-4 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <span className={`font-mono-tech text-xs px-2 py-0.5 border ${meta.toneClass}`}>{meta.badgeLabel}</span>
                    <h3 className="font-heading text-base font-bold text-[#F5F5F5] mt-1.5">
                      {b.battleCode} · {b.roundLabel}
                    </h3>
                    <p className="text-sm text-[#B2B6C0] tabular-nums mt-0.5">{meta.summaryText}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Link to={`/battles/${b.id}`} className="min-h-[40px] px-3.5 flex items-center bg-[#17181B] border border-[#3F434F] text-xs font-heading font-semibold uppercase text-[#F5F5F5]">
                      Open
                    </Link>
                    {b.status === 'active' && (
                      <button type="button" onClick={() => completeBattle(b.id)} className="min-h-[40px] px-3.5 bg-[#FF5722] text-[#090909] font-heading text-xs font-bold uppercase cursor-pointer">
                        Close Battle
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {tab === 'community' && (
          <div className="flex flex-col gap-4">
            <h2 className="font-display text-3xl text-[#F5F5F5]">Competitors ({state.profiles.length})</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {state.profiles.map((p) => (
                <Link key={p.id} to={`/profile/${p.id}`} className="p-3.5 bg-[#111214] border border-[#282A30] hover:border-[#00D9FF] flex items-center gap-3">
                  <Avatar profile={p} sizeClass="w-10 h-10" />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#F5F5F5] truncate">{p.displayName}</p>
                    <p className="font-mono-tech text-xs text-[#B2B6C0]">{p.communityPoints.toLocaleString()} PTS</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {tab === 'analytics' && (
          <div className="cf-cut bg-[#111214] border border-[#282A30] p-6 flex flex-col gap-5">
            <div>
              <p className="font-mono-tech text-xs uppercase text-[#00D9FF]">Simulated Demo Analytics</p>
              <h2 className="font-display text-3xl text-[#F5F5F5]">Clip Categories</h2>
            </div>
            <div className="flex flex-col gap-3">
              {CLIP_CATEGORIES.map((cat) => {
                const count = state.clips.filter((c) => c.category === cat).length;
                const pct = Math.max(8, Math.round((count / Math.max(1, state.clips.length)) * 100));
                return (
                  <div key={cat} className="flex flex-col gap-1.5">
                    <div className="flex justify-between text-sm">
                      <span className="text-[#F5F5F5]">{cat}</span>
                      <span className="font-mono-tech text-xs text-[#B2B6C0]">{count} clips</span>
                    </div>
                    <div className="h-3 bg-[#17181B] border border-[#282A30]">
                      <div className="h-full bg-gradient-to-r from-[#FF5722] to-[#00D9FF]" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* INTERACTIVE OBS OVERLAY STUDIO */}
        {tab === 'overlays' && (
          <div className="cf-cut bg-[#111214] border border-[#282A30] p-6 flex flex-col gap-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#282A30] pb-4">
              <div>
                <p className="font-mono-tech text-xs uppercase text-[#00D9FF]">Live Broadcast Graphics</p>
                <h2 className="font-display text-3xl text-[#F5F5F5]">Stream Overlays</h2>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => updateOverlaySettings(overlayCompId, { testWinnerPreview: !activeOverlay.testWinnerPreview })}
                  className={`min-h-[40px] px-3.5 border font-heading text-xs font-bold uppercase cursor-pointer inline-flex items-center gap-1.5 ${
                    activeOverlay.testWinnerPreview ? 'bg-[#FF8A00] border-[#FF8A00] text-[#090909]' : 'bg-[#17181B] border-[#3F434F] text-[#F5F5F5]'
                  }`}
                >
                  <Crown className="w-3.5 h-3.5" /> Test Winner
                </button>
                <Link to={`/overlay/${overlayCompId}`} target="_blank" rel="noopener noreferrer" className="min-h-[40px] px-4 flex items-center gap-2 cf-cut-btn bg-[#00D9FF] text-[#090909] font-heading text-xs font-bold uppercase">
                  Open Standalone Overlay <ExternalLink className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Live Visual Preview Canvas */}
            <div className="flex flex-col gap-2">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-mono-tech uppercase text-[#B2B6C0]">
                  Interactive Preview · {activeOverlay.canvasResolution}
                </span>
                <div className="flex gap-2">
                  <button type="button" onClick={() => setPreviewBg(previewBg === 'gameplay' ? 'transparent' : 'gameplay')} className="px-2.5 py-1 border border-[#3F434F] text-[#F5F5F5] cursor-pointer">
                    Bg: {previewBg === 'gameplay' ? 'Gameplay' : 'Transparent'}
                  </button>
                  <button type="button" onClick={() => setShowSafeGuides((v) => !v)} className="px-2.5 py-1 border border-[#3F434F] text-[#F5F5F5] cursor-pointer">
                    Safe Area: {showSafeGuides ? 'On' : 'Off'}
                  </button>
                </div>
              </div>

              <div
                className={`relative w-full aspect-video overflow-hidden border border-[#3F434F] flex justify-center p-4 sm:p-6 ${
                  activeOverlay.position === 'top' ? 'items-start' : 'items-end'
                } ${previewBg === 'transparent' ? 'cf-checkerboard' : 'bg-[#090909]'}`}
              >
                {previewBg === 'gameplay' && (
                  <img
                    src="./media/clip-01-fps-clutch.jpg"
                    alt="Sample gameplay background"
                    className="absolute inset-0 w-full h-full object-cover opacity-80"
                  />
                )}
                {showSafeGuides && (
                  <div className="pointer-events-none absolute inset-[5%] border border-dashed border-white/25" aria-hidden="true" />
                )}

                <div
                  className="relative z-10 w-full max-w-[92%] origin-center transition-all"
                  style={{ transform: `scale(${Math.min(1, activeOverlay.scale * 0.92)})`, opacity: activeOverlay.opacity }}
                >
                  {activeOverlay.testWinnerPreview || activeOverlay.layoutMode === 'winner' ? (
                    <div className="cf-cut bg-[#090909]/92 border-2 border-[#FF8A00] px-6 py-4 text-center">
                      <Crown className="w-6 h-6 text-[#FF8A00] mx-auto mb-1" />
                      <p className="font-mono-tech text-[10px] uppercase text-[#00D9FF]">Winner Preview</p>
                      <p className="font-display text-2xl sm:text-3xl text-[#F5F5F5]">{ovOrangeUser?.displayName ?? 'Champion'}</p>
                    </div>
                  ) : (
                    <div className="cf-cut-sm bg-[#090909]/92 border border-[#3F434F] overflow-hidden">
                      <div className="px-4 py-2.5 flex items-center justify-between gap-3 text-xs sm:text-sm">
                        <span className="font-display text-[#F5F5F5]" style={{ borderLeft: `4px solid ${activeOverlay.orangeColor}`, paddingLeft: 8 }}>
                          {ovOrangeUser?.displayName} {ovMeta?.showPercentages && ovVotes.total > 0 ? `· ${ovVotes.orangePct}%` : ''}
                        </span>
                        <span className="font-mono-tech text-[10px] text-[#00D9FF]">{overlayBattle?.battleCode}</span>
                        <span className="font-display text-[#F5F5F5]" style={{ borderRight: `4px solid ${activeOverlay.blueColor}`, paddingRight: 8 }}>
                          {ovMeta?.showPercentages && ovVotes.total > 0 ? `${ovVotes.bluePct}% · ` : ''}{ovBlueUser?.displayName}
                        </span>
                      </div>
                      {ovMeta?.showPercentages && ovVotes.total > 0 && (
                        <div className="h-2 flex">
                          <div style={{ width: `${ovVotes.orangePct}%`, backgroundColor: activeOverlay.orangeColor }} />
                          <div style={{ width: `${ovVotes.bluePct}%`, backgroundColor: activeOverlay.blueColor }} />
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 bg-[#090909] border border-[#282A30] p-3">
              <span className="font-mono-tech text-xs text-[#B2B6C0] break-all flex-1">{overlayAbsoluteUrl}</span>
              <button type="button" onClick={copyOverlayUrl} className="min-h-[38px] px-3.5 bg-[#17181B] border border-[#3F434F] hover:border-[#42FF87] font-heading text-xs font-semibold uppercase text-[#F5F5F5] inline-flex items-center gap-1.5 cursor-pointer">
                {copiedUrl ? <Check className="w-4 h-4 text-[#42FF87]" /> : <Copy className="w-4 h-4" />}
                {copiedUrl ? 'Copied' : 'Copy Overlay URL'}
              </button>
              <button type="button" onClick={() => resetOverlaySettings(overlayCompId)} className="min-h-[38px] px-3 border border-[#3F434F] text-xs font-heading font-semibold uppercase text-[#B2B6C0] hover:text-[#F5F5F5] cursor-pointer">
                Reset
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="font-heading text-xs font-semibold uppercase text-[#B2B6C0]">Competition</span>
                <select value={overlayCompId} onChange={(e) => setOverlayCompId(e.target.value)} className="px-3 py-2.5 bg-[#17181B] border border-[#3F434F] text-sm text-[#F5F5F5]">
                  {state.competitions.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
                </select>
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="font-heading text-xs font-semibold uppercase text-[#B2B6C0]">Layout</span>
                <select value={activeOverlay.layoutMode} onChange={(e) => updateOverlaySettings(overlayCompId, { layoutMode: e.target.value as OverlayLayout, testWinnerPreview: false })} className="px-3 py-2.5 bg-[#17181B] border border-[#3F434F] text-sm text-[#F5F5F5]">
                  <option value="bottom_bar">Minimal Bottom Bar</option>
                  <option value="full_battle">Full Battle Overlay</option>
                  <option value="floating_scoreboard">Floating Scoreboard</option>
                  <option value="winner">Winner Announcement</option>
                </select>
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="font-heading text-xs font-semibold uppercase text-[#B2B6C0]">Canvas Preset</span>
                <select value={activeOverlay.canvasResolution} onChange={(e) => updateOverlaySettings(overlayCompId, { canvasResolution: e.target.value as '1920x1080' | '1280x720' })} className="px-3 py-2.5 bg-[#17181B] border border-[#3F434F] text-sm text-[#F5F5F5]">
                  <option value="1920x1080">1920 × 1080</option>
                  <option value="1280x720">1280 × 720</option>
                </select>
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="font-heading text-xs font-semibold uppercase text-[#B2B6C0]">Orange Accent</span>
                <input type="color" value={activeOverlay.orangeColor} onChange={(e) => updateOverlaySettings(overlayCompId, { orangeColor: e.target.value })} className="h-10 w-full bg-[#17181B] border border-[#3F434F] p-1 cursor-pointer" />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="font-heading text-xs font-semibold uppercase text-[#B2B6C0]">Blue Accent</span>
                <input type="color" value={activeOverlay.blueColor} onChange={(e) => updateOverlaySettings(overlayCompId, { blueColor: e.target.value })} className="h-10 w-full bg-[#17181B] border border-[#3F434F] p-1 cursor-pointer" />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="font-heading text-xs font-semibold uppercase text-[#B2B6C0]">Position</span>
                <select value={activeOverlay.position} onChange={(e) => updateOverlaySettings(overlayCompId, { position: e.target.value as 'top' | 'bottom' })} className="px-3 py-2.5 bg-[#17181B] border border-[#3F434F] text-sm text-[#F5F5F5]">
                  <option value="bottom">Bottom Safe Area</option>
                  <option value="top">Top Safe Area</option>
                </select>
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="font-heading text-xs font-semibold uppercase text-[#B2B6C0]">Scale ({activeOverlay.scale.toFixed(2)}×)</span>
                <input type="range" min={0.7} max={1.25} step={0.05} value={activeOverlay.scale} onChange={(e) => updateOverlaySettings(overlayCompId, { scale: Number(e.target.value) })} className="accent-[#FF5722]" />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="font-heading text-xs font-semibold uppercase text-[#B2B6C0]">Opacity ({Math.round(activeOverlay.opacity * 100)}%)</span>
                <input type="range" min={0.5} max={1} step={0.02} value={activeOverlay.opacity} onChange={(e) => updateOverlaySettings(overlayCompId, { opacity: Number(e.target.value) })} className="accent-[#00D9FF]" />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="font-heading text-xs font-semibold uppercase text-[#B2B6C0]">Typography</span>
                <select value={activeOverlay.fontStyle} onChange={(e) => updateOverlaySettings(overlayCompId, { fontStyle: e.target.value as 'anton' | 'grotesk' | 'mono' })} className="px-3 py-2.5 bg-[#17181B] border border-[#3F434F] text-sm text-[#F5F5F5]">
                  <option value="anton">Display Condensed</option>
                  <option value="grotesk">Clean Grotesk</option>
                  <option value="mono">Broadcast Mono</option>
                </select>
              </label>
            </div>

            <div className="p-4 bg-[#0D0E11] border border-[#282A30] text-sm text-[#B2B6C0] leading-relaxed">
              <p className="font-heading font-bold text-[#F5F5F5] mb-1">How to Use with OBS Studio</p>
              <ol className="list-decimal list-inside space-y-1">
                <li>Copy the overlay link above.</li>
                <li>In OBS, add a new <strong>Browser</strong> source and paste the link.</li>
                <li>Set the width and height to <strong>1920 × 1080</strong> (or <strong>1280 × 720</strong>) — transparency is automatic.</li>
              </ol>
              {!isConnectedMode && (
                <p className="mt-2 text-xs text-[#FFBA5A]">
                  Note: In Demo Mode, live updates sync across tabs in the same browser. Connecting a live backend enables cross-device sync for OBS on a separate PC.
                </p>
              )}
            </div>
          </div>
        )}

        {tab === 'settings' && (
          <div className="cf-cut bg-[#111214] border border-[#282A30] p-6 flex flex-col gap-5">
            <h2 className="font-display text-3xl text-[#F5F5F5]">Settings</h2>
            <div className="flex flex-wrap gap-3">
              {(['viewer', 'creator', 'moderator'] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => switchRole(r)}
                  className={`min-h-[42px] px-4 border font-heading text-xs font-bold uppercase cursor-pointer ${
                    state.role === r ? 'bg-[#FF5722] border-[#FF5722] text-[#090909]' : 'bg-[#17181B] border-[#282A30] text-[#F5F5F5]'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap gap-3 pt-3 border-t border-[#282A30]">
              <button type="button" onClick={toggleSound} className="min-h-[42px] px-4 border border-[#3F434F] inline-flex items-center gap-2 text-xs font-heading font-semibold uppercase text-[#F5F5F5] cursor-pointer">
                {soundEnabled ? <Volume2 className="w-4 h-4 text-[#00D9FF]" /> : <VolumeX className="w-4 h-4 text-[#B2B6C0]" />}
                {soundEnabled ? 'Mute Sound Effects' : 'Enable Sound Effects'}
              </button>
              <button type="button" onClick={resetDemo} className="min-h-[42px] px-4 border border-[#FF4655]/60 text-[#FF6B78] hover:bg-[#FF4655]/15 inline-flex items-center gap-2 text-xs font-heading font-semibold uppercase cursor-pointer">
                <RotateCcw className="w-4 h-4" />
                Reset Demo Data
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
