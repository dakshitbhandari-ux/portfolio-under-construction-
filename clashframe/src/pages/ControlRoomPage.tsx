import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  BarChart3,
  Check,
  Copy,
  ExternalLink,
  FolderKanban,
  Inbox,
  LayoutDashboard,
  PlusCircle,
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
  { id: 'competitions', label: 'My Competitions', icon: FolderKanban },
  { id: 'create', label: 'Create Tournament', icon: PlusCircle },
  { id: 'submissions', label: 'Clip Submissions', icon: Inbox },
  { id: 'battles', label: 'Live Battles', icon: Swords },
  { id: 'community', label: 'Community', icon: Users },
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
    pushToast,
  } = useArena();

  const [tab, setTab] = useState<TabKey>('overview');
  const [overlayCompId, setOverlayCompId] = useState(state.competitions[0]?.id ?? 'comp-neon-open');
  const [copiedUrl, setCopiedUrl] = useState(false);

  // 4-Step Create Tournament Wizard state
  const [step, setStep] = useState(1);
  const [wTitle, setWTitle] = useState('Friday Clutch Showdown');
  const [wDesc, setWDesc] = useState('High-energy single-elimination clip battle decided live by chat.');
  const [wCat, setWCat] = useState<ClipCategory>('Best Gameplay');
  const [wMax, setWMax] = useState<4 | 8 | 16 | 32>(8);
  const [wClipSec, setWClipSec] = useState(45);
  const [wVoteMin, setWVoteMin] = useState(20);
  const [wTie, setWTie] = useState<TieBreakRule>('moderator_overtime');
  const [wOrange, setWOrange] = useState('#FF5722');
  const [wBlue, setWBlue] = useState('#00D9FF');
  const [wBg, setWBg] = useState<'grid' | 'carbon' | 'scanline'>('grid');
  const [wBadge, setWBadge] = useState('LIVE S05');

  const totalVotes = state.battles.reduce((acc, b) => acc + b.orangeVotes + b.blueVotes, 0);
  const pendingSubs = state.submissions.filter((s) => s.status === 'pending').length;
  const activeBattlesCount = state.battles.filter((b) => b.status === 'active').length;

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
  };

  const overlayAbsoluteUrl = `${window.location.origin}${window.location.pathname}#/overlay/${overlayCompId}`;

  const copyOverlayUrl = () => {
    navigator.clipboard?.writeText(overlayAbsoluteUrl).then(() => {
      setCopiedUrl(true);
      pushToast('green', 'Overlay URL Copied', 'Paste into OBS Studio as a Browser Source.');
      window.setTimeout(() => setCopiedUrl(false), 2000);
    });
  };

  const submitWizard = (publish: boolean) => {
    if (!wTitle.trim()) return;
    createCompetition({
      title: wTitle.trim(),
      description: wDesc.trim(),
      category: wCat,
      maxParticipants: wMax,
      clipMaxSeconds: wClipSec,
      votingDurationMinutes: wVoteMin,
      tieBreakRule: wTie,
      orangeColor: wOrange,
      blueColor: wBlue,
      background: wBg,
      badgeText: wBadge,
      publish,
    });
    setStep(1);
    setTab('competitions');
  };

  const chartSeries = [180, 290, 410, 365, 580, 720, 640, 890, 1020, totalVotes > 3000 ? 1180 : 940];

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 lg:grid-cols-[248px_1fr] gap-6">
      {/* Control Room Broadcast Sidebar */}
      <aside className="cf-cut bg-[#111214] border border-[#282A30] p-4 flex flex-col gap-2 self-start lg:sticky lg:top-[88px]">
        <div className="pb-3 mb-1 border-b border-[#282A30]">
          <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#FF5722]">
            Broadcast Production
          </p>
          <p className="font-display text-xl text-[#F5F5F5]">Control Room</p>
          <p className="font-mono-tech text-[10px] text-[#00D9FF] mt-0.5 uppercase">
            {isConnectedMode ? 'Live Database' : `Demo · ${state.role}`}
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
                onClick={() => setTab(item.id)}
                className={`shrink-0 flex items-center gap-2.5 px-3 py-2.5 text-xs font-heading font-semibold uppercase tracking-[0.08em] border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#17181B] border-[#FF5722] text-[#F5F5F5]'
                    : 'bg-transparent border-transparent text-[#94979E] hover:text-[#F5F5F5] hover:bg-[#17181B]/60'
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-[#FF5722]' : ''}`} />
                <span className="whitespace-nowrap">{item.label}</span>
                {item.id === 'submissions' && pendingSubs > 0 && (
                  <span className="ml-auto font-mono-tech text-[10px] px-1.5 py-0.5 bg-[#FF5722] text-[#090909] font-bold">
                    {pendingSubs}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Main Content Panel */}
      <div className="flex flex-col gap-6 min-w-0">
        {tab === 'overview' && (
          <>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'Competitions', value: state.competitions.length, color: '#F5F5F5' },
                { label: 'Submissions', value: state.submissions.length, color: '#00D9FF' },
                { label: 'Total Votes', value: totalVotes.toLocaleString(), color: '#FF8A00' },
                { label: 'Active Battles', value: activeBattlesCount, color: '#42FF87' },
              ].map((stat) => (
                <div key={stat.label} className="cf-cut-sm bg-[#111214] border border-[#282A30] p-4">
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#94979E]">{stat.label}</p>
                  <p className="font-display text-3xl sm:text-4xl tabular-nums mt-1" style={{ color: stat.color }}>
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>

            {/* Simulated Participation SVG Chart */}
            <div className="cf-cut bg-[#111214] border border-[#282A30] p-5">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#00D9FF]">
                    Simulated Audience Participation
                  </p>
                  <h2 className="font-display text-2xl text-[#F5F5F5]">Votes Per Broadcast Window</h2>
                </div>
                <span className="font-mono-tech text-[10px] px-2 py-1 border border-[#282A30] text-[#94979E] uppercase">
                  Demo Series
                </span>
              </div>
              <svg viewBox="0 0 600 180" className="w-full h-44" role="img" aria-label="Audience participation chart">
                {[30, 70, 110, 150].map((y) => (
                  <line key={y} x1="0" y1={y} x2="600" y2={y} stroke="#1F2229" strokeWidth="1" />
                ))}
                <polyline
                  fill="none"
                  stroke="#FF5722"
                  strokeWidth="3"
                  points={chartSeries
                    .map((v, i) => `${(i / (chartSeries.length - 1)) * 580 + 10},${165 - (v / 1250) * 145}`)
                    .join(' ')}
                />
                {chartSeries.map((v, i) => (
                  <circle
                    key={i}
                    cx={(i / (chartSeries.length - 1)) * 580 + 10}
                    cy={165 - (v / 1250) * 145}
                    r="4"
                    fill="#00D9FF"
                  />
                ))}
              </svg>
            </div>

            {/* Recent Activity Log */}
            <div className="cf-cut bg-[#111214] border border-[#282A30] p-5">
              <h2 className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#94979E] mb-3 flex items-center gap-2">
                <Activity className="w-4 h-4 text-[#FF5722]" /> Recent Broadcast Activity
              </h2>
              <ul className="flex flex-col gap-2">
                {state.activityLogs.slice(0, 6).map((log) => (
                  <li key={log.id} className="flex items-center justify-between gap-3 py-2 border-b border-[#1E2026] last:border-0 text-xs">
                    <span className="text-[#F5F5F5]">{log.summary}</span>
                    <span className="font-mono-tech text-[10px] text-[#94979E] shrink-0 uppercase">{log.eventType}</span>
                  </li>
                ))}
              </ul>
            </div>
          </>
        )}

        {tab === 'competitions' && (
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-3xl text-[#F5F5F5]">My Competitions</h2>
              <button
                type="button"
                onClick={() => setTab('create')}
                className="min-h-[40px] px-4 cf-cut-btn bg-[#FF5722] text-[#090909] font-heading text-xs font-bold uppercase tracking-[0.12em] cursor-pointer"
              >
                + New Tournament
              </button>
            </div>
            {state.competitions.map((c) => (
              <div key={c.id} className="cf-cut-sm bg-[#111214] border border-[#282A30] p-5 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="font-mono-tech text-[10px] uppercase text-[#00D9FF]">{c.status} · {c.maxParticipants} Seeds</span>
                  <h3 className="font-display text-2xl text-[#F5F5F5] mt-0.5">{c.title}</h3>
                  <p className="text-xs text-[#94979E] mt-1">{c.description}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => generateBracketForCompetition(c.id)}
                    className="min-h-[38px] px-3 bg-[#17181B] border border-[#393C46] hover:border-[#FF5722] font-mono-tech text-[10.5px] uppercase text-[#F5F5F5] cursor-pointer"
                  >
                    Reseed Bracket
                  </button>
                  <Link
                    to={`/tournaments?id=${c.id}`}
                    className="min-h-[38px] px-3 flex items-center bg-[#00D9FF] text-[#090909] font-heading text-[11px] font-bold uppercase"
                  >
                    View Bracket
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === 'create' && (
          <div className="cf-cut bg-[#111214] border border-[#282A30] p-6 flex flex-col gap-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#282A30] pb-4">
              <div>
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#FF5722]">Step {step} of 4</p>
                <h2 className="font-display text-3xl text-[#F5F5F5]">Create Tournament Wizard</h2>
              </div>
              <div className="flex gap-1.5">
                {[1, 2, 3, 4].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setStep(n)}
                    className={`w-9 h-9 font-mono-tech text-xs border cursor-pointer ${
                      step === n ? 'bg-[#FF5722] border-[#FF5722] text-[#090909] font-bold' : 'bg-[#17181B] border-[#282A30] text-[#94979E]'
                    }`}
                  >
                    0{n}
                  </button>
                ))}
              </div>
            </div>

            {step === 1 && (
              <div className="grid grid-cols-1 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-mono-tech text-[10.5px] uppercase text-[#94979E]">Tournament Name</span>
                  <input value={wTitle} onChange={(e) => setWTitle(e.target.value)} className="px-3.5 py-2.5 bg-[#17181B] border border-[#282A30] text-sm text-[#F5F5F5]" />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="font-mono-tech text-[10.5px] uppercase text-[#94979E]">Description</span>
                  <textarea rows={3} value={wDesc} onChange={(e) => setWDesc(e.target.value)} className="px-3.5 py-2.5 bg-[#17181B] border border-[#282A30] text-sm text-[#F5F5F5]" />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="font-mono-tech text-[10.5px] uppercase text-[#94979E]">Category</span>
                  <select value={wCat} onChange={(e) => setWCat(e.target.value as ClipCategory)} className="px-3.5 py-2.5 bg-[#17181B] border border-[#282A30] text-sm text-[#F5F5F5]">
                    {CLIP_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </label>
              </div>
            )}

            {step === 2 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-mono-tech text-[10.5px] uppercase text-[#94979E]">Max Participants</span>
                  <select value={wMax} onChange={(e) => setWMax(Number(e.target.value) as 4 | 8 | 16 | 32)} className="px-3.5 py-2.5 bg-[#17181B] border border-[#282A30] text-sm text-[#F5F5F5]">
                    <option value={4}>4 Participants</option>
                    <option value={8}>8 Participants</option>
                    <option value={16}>16 Participants</option>
                    <option value={32}>32 Participants</option>
                  </select>
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="font-mono-tech text-[10.5px] uppercase text-[#94979E]">Tie-Break Rule</span>
                  <select value={wTie} onChange={(e) => setWTie(e.target.value as TieBreakRule)} className="px-3.5 py-2.5 bg-[#17181B] border border-[#282A30] text-sm text-[#F5F5F5]">
                    <option value="moderator_overtime">Moderator Overtime</option>
                    <option value="higher_seed">Higher Seed Advances</option>
                    <option value="earliest_submission">Earliest Submission</option>
                  </select>
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="font-mono-tech text-[10.5px] uppercase text-[#94979E]">Clip Max Duration (sec)</span>
                  <input type="number" min={10} max={180} value={wClipSec} onChange={(e) => setWClipSec(Number(e.target.value))} className="px-3.5 py-2.5 bg-[#17181B] border border-[#282A30] text-sm text-[#F5F5F5]" />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="font-mono-tech text-[10.5px] uppercase text-[#94979E]">Voting Duration (min)</span>
                  <input type="number" min={5} max={1440} value={wVoteMin} onChange={(e) => setWVoteMin(Number(e.target.value))} className="px-3.5 py-2.5 bg-[#17181B] border border-[#282A30] text-sm text-[#F5F5F5]" />
                </label>
              </div>
            )}

            {step === 3 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-mono-tech text-[10.5px] uppercase text-[#94979E]">Orange Accent</span>
                  <input type="color" value={wOrange} onChange={(e) => setWOrange(e.target.value)} className="h-11 w-full bg-[#17181B] border border-[#282A30] p-1 cursor-pointer" />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="font-mono-tech text-[10.5px] uppercase text-[#94979E]">Blue Accent</span>
                  <input type="color" value={wBlue} onChange={(e) => setWBlue(e.target.value)} className="h-11 w-full bg-[#17181B] border border-[#282A30] p-1 cursor-pointer" />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="font-mono-tech text-[10.5px] uppercase text-[#94979E]">Backdrop Style</span>
                  <select value={wBg} onChange={(e) => setWBg(e.target.value as 'grid' | 'carbon' | 'scanline')} className="px-3.5 py-2.5 bg-[#17181B] border border-[#282A30] text-sm text-[#F5F5F5]">
                    <option value="grid">Industrial Grid</option>
                    <option value="carbon">Carbon Matte</option>
                    <option value="scanline">Broadcast Scanline</option>
                  </select>
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="font-mono-tech text-[10.5px] uppercase text-[#94979E]">Broadcast Badge</span>
                  <input value={wBadge} onChange={(e) => setWBadge(e.target.value)} className="px-3.5 py-2.5 bg-[#17181B] border border-[#282A30] text-sm text-[#F5F5F5]" />
                </label>
              </div>
            )}

            {step === 4 && (
              <div className="p-5 bg-[#17181B] border border-[#393C46] flex flex-col gap-2 text-sm">
                <p className="font-display text-2xl text-[#F5F5F5]">{wTitle}</p>
                <p className="text-[#94979E]">{wDesc}</p>
                <p className="font-mono-tech text-xs text-[#00D9FF] mt-2">
                  {wCat} · {wMax} Seeds · {wClipSec}s Max Clip · {wVoteMin}m Vote Window · {wTie.replace('_', ' ')}
                </p>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#282A30]">
              <button
                type="button"
                disabled={step === 1}
                onClick={() => setStep((s) => Math.max(1, s - 1))}
                className="min-h-[42px] px-4 border border-[#282A30] text-xs font-mono-tech uppercase text-[#94979E] disabled:opacity-40 cursor-pointer"
              >
                Previous
              </button>
              <div className="flex gap-2">
                {step < 4 ? (
                  <button
                    type="button"
                    onClick={() => setStep((s) => s + 1)}
                    className="min-h-[42px] px-5 cf-cut-btn bg-[#00D9FF] text-[#090909] font-heading text-xs font-bold uppercase cursor-pointer"
                  >
                    Next Step
                  </button>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => submitWizard(false)}
                      className="min-h-[42px] px-4 border border-[#393C46] text-xs font-heading font-semibold uppercase text-[#F5F5F5] cursor-pointer"
                    >
                      Save Draft
                    </button>
                    <button
                      type="button"
                      onClick={() => submitWizard(true)}
                      className="min-h-[42px] px-5 cf-cut-btn bg-[#FF5722] hover:bg-[#FF8A00] text-[#090909] font-heading text-xs font-bold uppercase cursor-pointer"
                    >
                      Publish Live
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        )}

        {tab === 'submissions' && (
          <div className="flex flex-col gap-4">
            <h2 className="font-display text-3xl text-[#F5F5F5]">Clip Submissions Queue</h2>
            {state.submissions.map((sub) => {
              const clip = getClip(sub.clipId);
              const user = getProfile(sub.submitterId);
              return (
                <div key={sub.id} className="cf-cut-sm bg-[#111214] border border-[#282A30] p-4 flex flex-col sm:flex-row gap-4">
                  <img src={clip?.posterUrl} alt={clip?.title} className="w-full sm:w-44 aspect-video object-cover border border-[#282A30] shrink-0" />
                  <div className="flex-1 flex flex-col gap-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-heading text-base font-bold text-[#F5F5F5]">{clip?.title}</span>
                      <span className={`font-mono-tech text-[10px] uppercase px-2 py-0.5 ${sub.status === 'pending' ? 'bg-[#FF8A00]/20 text-[#FF8A00]' : sub.status === 'rejected' ? 'bg-[#FF3547]/20 text-[#FF3547]' : 'bg-[#42FF87]/20 text-[#42FF87]'}`}>
                        {sub.status}
                      </span>
                    </div>
                    <p className="font-mono-tech text-[11px] text-[#00D9FF]">@{user?.username} · {clip?.category}</p>
                    <p className="text-xs text-[#94979E]">{clip?.description}</p>
                    <div className="flex flex-wrap gap-2 mt-2">
                      <button type="button" onClick={() => reviewSubmission(sub.id, 'approved', 'Cleared for arena bracket.')} className="px-3 py-1.5 bg-[#42FF87]/15 border border-[#42FF87]/60 text-[#42FF87] font-mono-tech text-[10px] uppercase cursor-pointer">
                        Approve
                      </button>
                      <button type="button" onClick={() => reviewSubmission(sub.id, 'selected', 'Locked into featured clash.')} className="px-3 py-1.5 bg-[#00D9FF]/15 border border-[#00D9FF]/60 text-[#00D9FF] font-mono-tech text-[10px] uppercase cursor-pointer">
                        Select
                      </button>
                      <button type="button" onClick={() => reviewSubmission(sub.id, 'rejected', 'Clip exceeded guidelines or duration limit.')} className="px-3 py-1.5 bg-[#FF3547]/15 border border-[#FF3547]/60 text-[#FF3547] font-mono-tech text-[10px] uppercase cursor-pointer">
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
            <h2 className="font-display text-3xl text-[#F5F5F5]">Live Battles Management</h2>
            {state.battles.map((b) => (
              <div key={b.id} className="cf-cut-sm bg-[#111214] border border-[#282A30] p-4 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="font-mono-tech text-xs text-[#FF8A00]">{b.battleCode} · {b.status.toUpperCase()}</span>
                  <h3 className="font-heading text-base font-bold text-[#F5F5F5]">{b.roundLabel}</h3>
                  <p className="font-mono-tech text-xs text-[#94979E] tabular-nums mt-0.5">
                    Orange {b.orangeVotes} — Blue {b.blueVotes}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Link to={`/battles/${b.id}`} className="min-h-[38px] px-3 flex items-center bg-[#17181B] border border-[#393C46] text-xs font-mono-tech uppercase text-[#F5F5F5]">
                    Inspect
                  </Link>
                  {b.status === 'active' && (
                    <button type="button" onClick={() => completeBattle(b.id)} className="min-h-[38px] px-3 bg-[#FF5722] text-[#090909] font-heading text-xs font-bold uppercase cursor-pointer">
                      Close Battle
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === 'community' && (
          <div className="flex flex-col gap-4">
            <h2 className="font-display text-3xl text-[#F5F5F5]">Community Roster ({state.profiles.length})</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {state.profiles.map((p) => (
                <Link key={p.id} to={`/profile/${p.id}`} className="p-3.5 bg-[#111214] border border-[#282A30] hover:border-[#00D9FF] flex items-center gap-3">
                  <span className="w-9 h-9 flex items-center justify-center font-bold text-xs text-[#090909] shrink-0" style={{ backgroundColor: p.avatarTint }}>
                    {p.avatarInitials}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#F5F5F5] truncate">{p.displayName}</p>
                    <p className="font-mono-tech text-[10px] text-[#94979E]">@{p.username} · {p.communityPoints} PTS</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {tab === 'analytics' && (
          <div className="cf-cut bg-[#111214] border border-[#282A30] p-6 flex flex-col gap-5">
            <div>
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#00D9FF]">Simulated Telemetry</p>
              <h2 className="font-display text-3xl text-[#F5F5F5]">Clip Category Breakdown</h2>
            </div>
            <div className="flex flex-col gap-3">
              {CLIP_CATEGORIES.map((cat) => {
                const count = state.clips.filter((c) => c.category === cat).length;
                const pct = Math.max(8, Math.round((count / Math.max(1, state.clips.length)) * 100));
                return (
                  <div key={cat} className="flex flex-col gap-1">
                    <div className="flex justify-between text-xs font-mono-tech">
                      <span className="text-[#F5F5F5]">{cat}</span>
                      <span className="text-[#94979E]">{count} clips</span>
                    </div>
                    <div className="h-2.5 bg-[#17181B] border border-[#282A30]">
                      <div className="h-full bg-gradient-to-r from-[#FF5722] to-[#00D9FF]" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {tab === 'overlays' && (
          <div className="cf-cut bg-[#111214] border border-[#282A30] p-6 flex flex-col gap-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#282A30] pb-4">
              <div>
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#00D9FF]">OBS Browser Source</p>
                <h2 className="font-display text-3xl text-[#F5F5F5]">Stream Overlays</h2>
              </div>
              <Link
                to={`/overlay/${overlayCompId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[40px] px-4 flex items-center gap-2 cf-cut-btn bg-[#00D9FF] text-[#090909] font-heading text-xs font-bold uppercase"
              >
                Open Live Overlay <ExternalLink className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-2 bg-[#090909] border border-[#282A30] p-3">
              <span className="font-mono-tech text-[11px] text-[#94979E] break-all flex-1">{overlayAbsoluteUrl}</span>
              <button type="button" onClick={copyOverlayUrl} className="min-h-[36px] px-3 bg-[#17181B] border border-[#393C46] hover:border-[#42FF87] font-mono-tech text-[10.5px] uppercase text-[#F5F5F5] inline-flex items-center gap-1.5 cursor-pointer">
                {copiedUrl ? <Check className="w-3.5 h-3.5 text-[#42FF87]" /> : <Copy className="w-3.5 h-3.5" />}
                {copiedUrl ? 'Copied' : 'Copy Overlay URL'}
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="font-mono-tech text-[10px] uppercase text-[#94979E]">Competition</span>
                <select value={overlayCompId} onChange={(e) => setOverlayCompId(e.target.value)} className="px-3 py-2.5 bg-[#17181B] border border-[#282A30] text-sm text-[#F5F5F5]">
                  {state.competitions.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
                </select>
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="font-mono-tech text-[10px] uppercase text-[#94979E]">Overlay Layout</span>
                <select value={activeOverlay.layoutMode} onChange={(e) => updateOverlaySettings(overlayCompId, { layoutMode: e.target.value as OverlayLayout })} className="px-3 py-2.5 bg-[#17181B] border border-[#282A30] text-sm text-[#F5F5F5]">
                  <option value="bottom_bar">01 — Minimal Bottom Bar</option>
                  <option value="full_battle">02 — Full Battle Overlay</option>
                  <option value="floating_scoreboard">03 — Floating Scoreboard</option>
                  <option value="winner">04 — Winner Announcement</option>
                </select>
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="font-mono-tech text-[10px] uppercase text-[#94979E]">Orange Color</span>
                <input type="color" value={activeOverlay.orangeColor} onChange={(e) => updateOverlaySettings(overlayCompId, { orangeColor: e.target.value })} className="h-10 w-full bg-[#17181B] border border-[#282A30] p-1 cursor-pointer" />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="font-mono-tech text-[10px] uppercase text-[#94979E]">Blue Color</span>
                <input type="color" value={activeOverlay.blueColor} onChange={(e) => updateOverlaySettings(overlayCompId, { blueColor: e.target.value })} className="h-10 w-full bg-[#17181B] border border-[#282A30] p-1 cursor-pointer" />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="font-mono-tech text-[10px] uppercase text-[#94979E]">Scale ({activeOverlay.scale.toFixed(2)}x)</span>
                <input type="range" min={0.7} max={1.25} step={0.05} value={activeOverlay.scale} onChange={(e) => updateOverlaySettings(overlayCompId, { scale: Number(e.target.value) })} className="accent-[#FF5722]" />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="font-mono-tech text-[10px] uppercase text-[#94979E]">Opacity ({Math.round(activeOverlay.opacity * 100)}%)</span>
                <input type="range" min={0.5} max={1} step={0.02} value={activeOverlay.opacity} onChange={(e) => updateOverlaySettings(overlayCompId, { opacity: Number(e.target.value) })} className="accent-[#00D9FF]" />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="font-mono-tech text-[10px] uppercase text-[#94979E]">Canvas Preset</span>
                <select value={activeOverlay.canvasResolution} onChange={(e) => updateOverlaySettings(overlayCompId, { canvasResolution: e.target.value as '1920x1080' | '1280x720' })} className="px-3 py-2.5 bg-[#17181B] border border-[#282A30] text-sm text-[#F5F5F5]">
                  <option value="1920x1080">1920 × 1080 (Full HD)</option>
                  <option value="1280x720">1280 × 720 (HD)</option>
                </select>
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="font-mono-tech text-[10px] uppercase text-[#94979E]">Position</span>
                <select value={activeOverlay.position} onChange={(e) => updateOverlaySettings(overlayCompId, { position: e.target.value as 'top' | 'bottom' })} className="px-3 py-2.5 bg-[#17181B] border border-[#282A30] text-sm text-[#F5F5F5]">
                  <option value="bottom">Bottom Safe Area</option>
                  <option value="top">Top Safe Area</option>
                </select>
              </label>
            </div>
          </div>
        )}

        {tab === 'settings' && (
          <div className="cf-cut bg-[#111214] border border-[#282A30] p-6 flex flex-col gap-5">
            <h2 className="font-display text-3xl text-[#F5F5F5]">Demo &amp; Broadcast Settings</h2>
            <div className="flex flex-wrap gap-3">
              {(['viewer', 'creator', 'moderator'] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => switchRole(r)}
                  className={`min-h-[42px] px-4 border font-mono-tech text-xs uppercase cursor-pointer ${
                    state.role === r ? 'bg-[#FF5722] border-[#FF5722] text-[#090909] font-bold' : 'bg-[#17181B] border-[#282A30] text-[#F5F5F5]'
                  }`}
                >
                  Role: {r}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap gap-3 pt-3 border-t border-[#282A30]">
              <button type="button" onClick={toggleSound} className="min-h-[42px] px-4 border border-[#393C46] inline-flex items-center gap-2 text-xs font-mono-tech uppercase text-[#F5F5F5] cursor-pointer">
                {soundEnabled ? <Volume2 className="w-4 h-4 text-[#00D9FF]" /> : <VolumeX className="w-4 h-4 text-[#94979E]" />}
                {soundEnabled ? 'Mute Broadcast SFX' : 'Enable Broadcast SFX'}
              </button>
              <button type="button" onClick={resetDemo} className="min-h-[42px] px-4 border border-[#FF3547]/60 text-[#FF3547] hover:bg-[#FF3547]/15 inline-flex items-center gap-2 text-xs font-mono-tech uppercase cursor-pointer">
                <RotateCcw className="w-4 h-4" />
                Reset Demo State
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
