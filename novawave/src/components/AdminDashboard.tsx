import React, { useState } from 'react';
import {
  Activity,
  ArrowLeft,
  BadgeCheck,
  Gift,
  LayoutDashboard,
  Minus,
  Plus,
  RotateCcw,
  Shield,
  Ticket,
  Trash2,
  Trophy,
  Users,
} from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import type { MemberTier, RaffleStatus, RewardCategory, RewardStatus } from '../types';

type AdminTab = 'overview' | 'competitions' | 'leaderboard' | 'rewards' | 'raffles' | 'members';

export const AdminDashboard: React.FC = () => {
  const {
    setViewMode,
    competition,
    participants,
    rewards,
    raffles,
    activities,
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
  } = usePlatform();

  const [tab, setTab] = useState<AdminTab>('overview');

  // Competition form
  const [compName, setCompName] = useState(competition.name);
  const [compPool, setCompPool] = useState(String(competition.rewardPoolUsd));
  const [compJackpot, setCompJackpot] = useState(String(competition.currentJackpotUsd));
  const [compStatus, setCompStatus] = useState(competition.status);

  // New participant form
  const [newUserHandle, setNewUserHandle] = useState('');
  const [newUserTier, setNewUserTier] = useState<MemberTier>('Gold');
  const [newUserPoints, setNewUserPoints] = useState('22500');

  // New reward form
  const [newRewardTitle, setNewRewardTitle] = useState('');
  const [newRewardCat, setNewRewardCat] = useState<RewardCategory>('Peripherals');
  const [newRewardValue, setNewRewardValue] = useState('450');
  const [newRewardPts, setNewRewardPts] = useState('6500');

  // New raffle form
  const [newRaffleTitle, setNewRaffleTitle] = useState('');
  const [newRaffleValue, setNewRaffleValue] = useState('750');
  const [newRaffleWinners, setNewRaffleWinners] = useState('2');

  const [memberFilter, setMemberFilter] = useState('');

  const handleCompetitionSave = (e: React.FormEvent) => {
    e.preventDefault();
    const pool = Math.max(5000, Number(compPool) || competition.rewardPoolUsd);
    const jackpot = Math.min(pool, Math.max(0, Number(compJackpot) || 0));
    updateCompetition({
      name: compName.trim() || competition.name,
      rewardPoolUsd: pool,
      jackpotGoalUsd: pool,
      currentJackpotUsd: jackpot,
      status: compStatus,
    });
  };

  const handleAddParticipant = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUserHandle.trim()) return;
    addParticipant({
      username: newUserHandle,
      displayName: newUserHandle,
      tier: newUserTier,
      weeklyPoints: Number(newUserPoints) || 15000,
      activityScore: 86,
      rewardAmount: 1000,
    });
    setNewUserHandle('');
  };

  const handleAddReward = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRewardTitle.trim()) return;
    addReward({
      title: newRewardTitle,
      category: newRewardCat,
      description: 'Published via NovaWave Admin Demo Console with simulated fulfillment tracking.',
      valueUsd: Number(newRewardValue) || 400,
      pointsRequired: Number(newRewardPts) || 5000,
      status: 'Available',
      eligibility: 'Verified Club Members (Admin Added)',
    });
    setNewRewardTitle('');
  };

  const handleAddRaffle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRaffleTitle.trim()) return;
    addRaffle({
      title: newRaffleTitle,
      description: 'Simulated community giveaway published from the NovaWave Admin Console.',
      rewardValueUsd: Number(newRaffleValue) || 500,
      winnerCount: Math.max(1, Number(newRaffleWinners) || 1),
      status: 'Active',
    });
    setNewRaffleTitle('');
  };

  const navItems: { id: AdminTab; label: string; icon: React.ComponentType<{ className?: string }> }[] =
    [
      { id: 'overview', label: 'Overview', icon: LayoutDashboard },
      { id: 'competitions', label: 'Competitions', icon: Trophy },
      { id: 'leaderboard', label: 'Leaderboard', icon: Activity },
      { id: 'rewards', label: 'Rewards Vault', icon: Gift },
      { id: 'raffles', label: 'Giveaways', icon: Ticket },
      { id: 'members', label: 'Members', icon: Users },
    ];

  return (
    <section className="min-h-[86vh] bg-[#05070e] pb-20 pt-6">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Enterprise Admin Top Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-violet-500/25 bg-[#0a0f1f] px-5 py-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/20 text-violet-300 ring-1 ring-violet-400/35">
              <Shield className="h-5 w-5" />
            </span>
            <div>
              <h1 className="font-display text-lg font-bold text-white sm:text-xl">
                NovaWave Admin Management Console
              </h1>
              <p className="text-xs text-slate-400">
                Live Demo Controls — Changes immediately reflect across the public storefront.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={resetDemoData}
              className="inline-flex items-center gap-1.5 rounded-xl border border-amber-400/35 bg-amber-500/10 px-3.5 py-2 text-xs font-semibold text-amber-200 transition hover:bg-amber-500/20"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Demo Data
            </button>
            <button
              type="button"
              onClick={() => setViewMode('home')}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.05] px-3.5 py-2 text-xs font-semibold text-white transition hover:border-blue-400/40"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Exit to Home Hub
            </button>
          </div>
        </div>

        {/* Sidebar + Main Area */}
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <nav
              className="flex gap-1.5 overflow-x-auto rounded-2xl border border-white/10 bg-[#0a0f1f] p-2 lg:flex-col"
              aria-label="Admin sections"
            >
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = tab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTab(item.id)}
                    className={`flex shrink-0 items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-left text-xs font-semibold transition sm:text-sm ${
                      active
                        ? 'bg-gradient-to-r from-violet-600/30 to-blue-600/25 text-white ring-1 ring-violet-400/40'
                        : 'text-slate-400 hover:bg-white/[0.04] hover:text-white'
                    }`}
                  >
                    <Icon className="h-4 w-4 text-violet-400" />
                    {item.label}
                  </button>
                );
              })}
            </nav>
          </aside>

          <div className="lg:col-span-9">
            {tab === 'overview' && (
              <div className="space-y-6">
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {[
                    {
                      label: 'Active Pool (Demo)',
                      val: `$${competition.rewardPoolUsd.toLocaleString()}`,
                      accent: 'text-emerald-400',
                    },
                    {
                      label: 'Competitors Tracked',
                      val: String(participants.length),
                      accent: 'text-sky-400',
                    },
                    {
                      label: 'Rewards Catalog',
                      val: `${rewards.filter((r) => r.status === 'Available').length}/${rewards.length} Live`,
                      accent: 'text-violet-300',
                    },
                    {
                      label: 'Active Giveaways',
                      val: String(raffles.filter((r) => r.status !== 'Completed').length),
                      accent: 'text-amber-300',
                    },
                  ].map((kpi) => (
                    <div
                      key={kpi.label}
                      className="rounded-2xl border border-white/10 bg-[#0a0f1f] p-5"
                    >
                      <p className="text-xs text-slate-400">{kpi.label}</p>
                      <p className={`mt-2 font-mono text-2xl font-bold ${kpi.accent}`}>{kpi.val}</p>
                    </div>
                  ))}
                </div>

                <div className="rounded-2xl border border-white/10 bg-[#0a0f1f] p-6">
                  <h2 className="font-display text-base font-bold text-white">
                    Recent Platform Activity Log (Simulated)
                  </h2>
                  <div className="mt-4 space-y-2.5">
                    {activities.slice(0, 7).map((act) => (
                      <div
                        key={act.id}
                        className="flex items-center justify-between gap-4 rounded-xl border border-white/[0.06] bg-[#070b17] px-4 py-3 text-xs"
                      >
                        <div>
                          <p className="font-semibold text-white">{act.title}</p>
                          <p className="mt-0.5 text-slate-400">{act.detail}</p>
                        </div>
                        <span className="shrink-0 font-mono text-[11px] text-slate-500">
                          {act.timestamp}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {tab === 'competitions' && (
              <form
                onSubmit={handleCompetitionSave}
                className="space-y-5 rounded-2xl border border-white/10 bg-[#0a0f1f] p-6"
              >
                <div>
                  <h2 className="font-display text-lg font-bold text-white">
                    Competition &amp; Reward Pool Management
                  </h2>
                  <p className="mt-1 text-xs text-slate-400">
                    Adjust the featured Season 04 title, fictional reward pool, or jackpot progress
                    bar live.
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-medium text-slate-300">
                      Competition Name
                    </label>
                    <input
                      type="text"
                      value={compName}
                      onChange={(e) => setCompName(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#070b17] px-3.5 py-2.5 text-sm text-white focus:border-violet-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-300">Status</label>
                    <select
                      value={compStatus}
                      onChange={(e) =>
                        setCompStatus(e.target.value as 'Active' | 'Paused' | 'Scheduled')
                      }
                      className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#070b17] px-3.5 py-2.5 text-sm text-white focus:border-violet-500 focus:outline-none"
                    >
                      <option value="Active">Active</option>
                      <option value="Paused">Paused</option>
                      <option value="Scheduled">Scheduled</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-300">
                      Fictional Reward Pool Goal ($)
                    </label>
                    <input
                      type="number"
                      min={5000}
                      step={500}
                      value={compPool}
                      onChange={(e) => setCompPool(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#070b17] px-3.5 py-2.5 font-mono text-sm text-white focus:border-violet-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-300">
                      Current Jackpot Progress ($)
                    </label>
                    <input
                      type="number"
                      min={0}
                      step={500}
                      value={compJackpot}
                      onChange={(e) => setCompJackpot(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#070b17] px-3.5 py-2.5 font-mono text-sm text-white focus:border-violet-500 focus:outline-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-violet-600/20 hover:brightness-110"
                >
                  Apply Competition Changes
                </button>
              </form>
            )}

            {tab === 'leaderboard' && (
              <div className="space-y-6">
                <form
                  onSubmit={handleAddParticipant}
                  className="grid gap-3 rounded-2xl border border-white/10 bg-[#0a0f1f] p-5 sm:grid-cols-4"
                >
                  <input
                    type="text"
                    value={newUserHandle}
                    onChange={(e) => setNewUserHandle(e.target.value)}
                    placeholder="New username..."
                    className="rounded-xl border border-white/10 bg-[#070b17] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-violet-500 focus:outline-none"
                  />
                  <select
                    value={newUserTier}
                    onChange={(e) => setNewUserTier(e.target.value as MemberTier)}
                    className="rounded-xl border border-white/10 bg-[#070b17] px-3.5 py-2.5 text-sm text-white focus:border-violet-500 focus:outline-none"
                  >
                    <option value="Obsidian">Obsidian</option>
                    <option value="Diamond">Diamond</option>
                    <option value="Platinum">Platinum</option>
                    <option value="Gold">Gold</option>
                    <option value="Silver">Silver</option>
                  </select>
                  <input
                    type="number"
                    value={newUserPoints}
                    onChange={(e) => setNewUserPoints(e.target.value)}
                    placeholder="Weekly pts"
                    className="rounded-xl border border-white/10 bg-[#070b17] px-3.5 py-2.5 font-mono text-sm text-white focus:border-violet-500 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-500 to-violet-600 px-4 py-2.5 text-xs font-semibold text-white hover:brightness-110"
                  >
                    <Plus className="h-4 w-4" />
                    Add Competitor
                  </button>
                </form>

                <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0a0f1f]">
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[600px] text-left text-xs">
                      <thead>
                        <tr className="border-b border-white/[0.08] bg-[#070b17] uppercase tracking-wider text-slate-400">
                          <th className="px-4 py-3">Member</th>
                          <th className="px-4 py-3">Tier</th>
                          <th className="px-4 py-3 text-right">Weekly Pts</th>
                          <th className="px-4 py-3 text-right">Adjust Points</th>
                          <th className="px-4 py-3 text-right">Remove</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/[0.06]">
                        {[...participants]
                          .sort((a, b) => b.metrics.weekly.points - a.metrics.weekly.points)
                          .slice(0, 12)
                          .map((p) => (
                            <tr key={p.id}>
                              <td className="px-4 py-3 font-semibold text-white">{p.username}</td>
                              <td className="px-4 py-3 text-slate-300">{p.tier}</td>
                              <td className="px-4 py-3 text-right font-mono text-sky-300">
                                {p.metrics.weekly.points.toLocaleString()}
                              </td>
                              <td className="px-4 py-3 text-right">
                                <div className="inline-flex items-center gap-1.5">
                                  <button
                                    type="button"
                                    onClick={() => updateParticipantPoints(p.id, -2000)}
                                    className="rounded-lg border border-white/10 bg-white/5 p-1.5 text-rose-300 hover:bg-rose-500/20"
                                    title="Subtract 2,000 points"
                                  >
                                    <Minus className="h-3.5 w-3.5" />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => updateParticipantPoints(p.id, 2000)}
                                    className="rounded-lg border border-white/10 bg-white/5 p-1.5 text-emerald-300 hover:bg-emerald-500/20"
                                    title="Add 2,000 points"
                                  >
                                    <Plus className="h-3.5 w-3.5" />
                                  </button>
                                </div>
                              </td>
                              <td className="px-4 py-3 text-right">
                                <button
                                  type="button"
                                  onClick={() => removeParticipant(p.id)}
                                  className="rounded-lg p-1.5 text-slate-500 hover:bg-rose-500/15 hover:text-rose-400"
                                  title="Remove participant"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              </td>
                            </tr>
                          ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {tab === 'rewards' && (
              <div className="space-y-6">
                <form
                  onSubmit={handleAddReward}
                  className="grid gap-3 rounded-2xl border border-white/10 bg-[#0a0f1f] p-5 sm:grid-cols-2 lg:grid-cols-5"
                >
                  <input
                    type="text"
                    value={newRewardTitle}
                    onChange={(e) => setNewRewardTitle(e.target.value)}
                    placeholder="New reward title..."
                    className="rounded-xl border border-white/10 bg-[#070b17] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 lg:col-span-2"
                  />
                  <select
                    value={newRewardCat}
                    onChange={(e) => setNewRewardCat(e.target.value as RewardCategory)}
                    className="rounded-xl border border-white/10 bg-[#070b17] px-3 py-2.5 text-sm text-white"
                  >
                    <option value="Gaming Setup">Gaming Setup</option>
                    <option value="Peripherals">Peripherals</option>
                    <option value="Creator Merch">Creator Merch</option>
                    <option value="Digital">Digital</option>
                    <option value="Membership">Membership</option>
                  </select>
                  <input
                    type="number"
                    value={newRewardPts}
                    onChange={(e) => setNewRewardPts(e.target.value)}
                    placeholder="Points"
                    className="rounded-xl border border-white/10 bg-[#070b17] px-3 py-2.5 font-mono text-sm text-white"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-500 to-violet-600 px-4 py-2.5 text-xs font-semibold text-white"
                  >
                    <Plus className="h-4 w-4" />
                    Publish
                  </button>
                  <input
                    type="hidden"
                    value={newRewardValue}
                    onChange={(e) => setNewRewardValue(e.target.value)}
                  />
                </form>

                <div className="space-y-3">
                  {rewards.map((reward) => (
                    <div
                      key={reward.id}
                      className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#0a0f1f] p-4"
                    >
                      <div className="flex items-center gap-3.5">
                        <img
                          src={reward.image}
                          alt={reward.title}
                          className="h-12 w-16 rounded-xl object-cover"
                        />
                        <div>
                          <p className="text-sm font-semibold text-white">{reward.title}</p>
                          <p className="font-mono text-xs text-slate-400">
                            ${reward.valueUsd.toLocaleString()} •{' '}
                            {reward.pointsRequired.toLocaleString()} pts
                          </p>
                        </div>
                      </div>
                      <select
                        value={reward.status}
                        onChange={(e) =>
                          updateRewardStatus(reward.id, e.target.value as RewardStatus)
                        }
                        className="rounded-xl border border-white/15 bg-[#070b17] px-3 py-2 text-xs font-semibold text-white"
                      >
                        <option value="Available">Available</option>
                        <option value="Upcoming">Upcoming</option>
                        <option value="Completed">Completed</option>
                      </select>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === 'raffles' && (
              <div className="space-y-6">
                <form
                  onSubmit={handleAddRaffle}
                  className="grid gap-3 rounded-2xl border border-white/10 bg-[#0a0f1f] p-5 sm:grid-cols-4"
                >
                  <input
                    type="text"
                    value={newRaffleTitle}
                    onChange={(e) => setNewRaffleTitle(e.target.value)}
                    placeholder="New giveaway title..."
                    className="rounded-xl border border-white/10 bg-[#070b17] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 sm:col-span-2"
                  />
                  <input
                    type="number"
                    value={newRaffleValue}
                    onChange={(e) => setNewRaffleValue(e.target.value)}
                    placeholder="Value ($)"
                    className="rounded-xl border border-white/10 bg-[#070b17] px-3.5 py-2.5 font-mono text-sm text-white"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-500 to-violet-600 px-4 py-2.5 text-xs font-semibold text-white"
                  >
                    <Plus className="h-4 w-4" />
                    Launch Draw
                  </button>
                  <input
                    type="hidden"
                    value={newRaffleWinners}
                    onChange={(e) => setNewRaffleWinners(e.target.value)}
                  />
                </form>

                <div className="space-y-3">
                  {raffles.map((raffle) => (
                    <div
                      key={raffle.id}
                      className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#0a0f1f] p-4"
                    >
                      <div>
                        <p className="text-sm font-semibold text-white">{raffle.title}</p>
                        <p className="font-mono text-xs text-slate-400">
                          ${raffle.rewardValueUsd.toLocaleString()} •{' '}
                          {raffle.entriesCount.toLocaleString()} demo entries
                        </p>
                      </div>
                      <select
                        value={raffle.status}
                        onChange={(e) =>
                          updateRaffleStatus(raffle.id, e.target.value as RaffleStatus)
                        }
                        className="rounded-xl border border-white/15 bg-[#070b17] px-3 py-2 text-xs font-semibold text-white"
                      >
                        <option value="Active">Active</option>
                        <option value="Closing Soon">Closing Soon</option>
                        <option value="Completed">Completed</option>
                      </select>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === 'members' && (
              <div className="space-y-4 rounded-2xl border border-white/10 bg-[#0a0f1f] p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="font-display text-base font-bold text-white">
                    Club Member Directory ({participants.length})
                  </h2>
                  <input
                    type="text"
                    value={memberFilter}
                    onChange={(e) => setMemberFilter(e.target.value)}
                    placeholder="Filter members..."
                    className="rounded-xl border border-white/10 bg-[#070b17] px-3.5 py-2 text-xs text-white placeholder-slate-500"
                  />
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  {participants
                    .filter((m) => m.username.toLowerCase().includes(memberFilter.toLowerCase()))
                    .map((member) => (
                      <div
                        key={member.id}
                        className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#070b17] p-3.5"
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className={`flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br ${member.avatarGradient} text-xs font-bold text-white`}
                          >
                            {member.avatarInitials}
                          </span>
                          <div>
                            <div className="flex items-center gap-1">
                              <p className="text-xs font-semibold text-white">{member.username}</p>
                              {member.verified && (
                                <BadgeCheck className="h-3.5 w-3.5 text-sky-400" />
                              )}
                            </div>
                            <p className="text-[11px] text-slate-400">
                              {member.tier} • Joined {member.joinedDate}
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => toggleParticipantVerified(member.id)}
                          className={`rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition ${
                            member.verified
                              ? 'border-emerald-400/35 bg-emerald-500/15 text-emerald-300'
                              : 'border-white/15 bg-white/5 text-slate-400 hover:text-white'
                          }`}
                        >
                          {member.verified ? 'Verified' : 'Verify'}
                        </button>
                      </div>
                    ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
