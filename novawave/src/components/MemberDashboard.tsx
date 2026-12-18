import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Award,
  BadgeCheck,
  CheckCircle2,
  Gift,
  History,
  Link2,
  Settings,
  Sparkles,
  Ticket,
  Trophy,
  User,
} from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';

type MemberTab = 'overview' | 'rewards' | 'history' | 'connections' | 'settings';

const AVATAR_GRADIENTS = [
  'from-cyan-400 via-blue-500 to-violet-600',
  'from-amber-400 via-orange-500 to-rose-500',
  'from-emerald-400 via-teal-500 to-cyan-600',
  'from-violet-400 via-purple-500 to-fuchsia-600',
  'from-rose-400 via-pink-500 to-indigo-600',
];

export const MemberDashboard: React.FC = () => {
  const {
    user,
    isAuthenticated,
    openAuthModal,
    setViewMode,
    participants,
    rewards,
    raffles,
    claimRewardDemo,
    toggleConnectedAccount,
    updateUserProfile,
  } = usePlatform();

  const [activeTab, setActiveTab] = useState<MemberTab>('overview');
  const [displayNameInput, setDisplayNameInput] = useState(user.displayName);
  const [usernameInput, setUsernameInput] = useState(user.username);
  const [selectedGradient, setSelectedGradient] = useState(user.avatarGradient);

  const computedRank = useMemo(() => {
    const sorted = [...participants].sort(
      (a, b) => b.metrics.weekly.points - a.metrics.weekly.points
    );
    const idx = sorted.findIndex((p) => p.id === user.id);
    return idx >= 0 ? idx + 1 : user.weeklyRank;
  }, [participants, user.id, user.weeklyRank]);

  const availableRewards = useMemo(
    () => rewards.filter((r) => r.status === 'Available'),
    [rewards]
  );

  const activeUserRaffles = useMemo(
    () =>
      raffles
        .map((r) => ({ ...r, myEntries: user.raffleEntries[r.id] ?? 0 }))
        .filter((r) => r.myEntries > 0),
    [raffles, user.raffleEntries]
  );

  if (!isAuthenticated) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <div className="glass-panel rounded-3xl p-8 sm:p-12">
          <User className="mx-auto h-12 w-12 text-sky-400" />
          <h1 className="mt-4 font-display text-3xl font-bold text-white">Member Dashboard Demo</h1>
          <p className="mt-2 text-sm text-slate-400">
            Sign into the 1-click simulated Member Hub to inspect your rank, manage connected creator
            accounts, claim demo rewards, and edit settings.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => openAuthModal('login')}
              className="rounded-xl bg-gradient-to-r from-blue-500 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/25"
            >
              Instant Demo Sign-In
            </button>
            <button
              type="button"
              onClick={() => setViewMode('home')}
              className="rounded-xl border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-slate-200"
            >
              Return to Home Hub
            </button>
          </div>
        </div>
      </section>
    );
  }

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserProfile({
      displayName: displayNameInput,
      username: usernameInput,
      avatarGradient: selectedGradient,
    });
  };

  return (
    <section className="min-h-[82vh] pb-20 pt-8 sm:pt-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Return Bar */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setViewMode('home')}
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs font-semibold text-slate-200 transition hover:border-blue-400/40 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home Hub
          </button>
          <span className="rounded-full border border-blue-400/30 bg-blue-500/10 px-3 py-1 text-[11px] font-semibold text-sky-300">
            Simulated Member Account • Local Demo State
          </span>
        </div>

        {/* Profile Overview Banner */}
        <div className="relative overflow-hidden rounded-3xl border border-blue-500/25 bg-gradient-to-br from-[#0d152c] via-[#0b1020] to-[#130f2b] p-6 sm:p-8">
          <div className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-blue-500/15 blur-3xl" />

          <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="flex items-center gap-4">
              <div
                className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${user.avatarGradient} text-xl font-bold text-white shadow-xl ring-2 ring-white/15 sm:h-20 sm:w-20 sm:text-2xl`}
              >
                {user.avatarInitials}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">
                    {user.username}
                  </h1>
                  {user.verified && <BadgeCheck className="h-5 w-5 text-sky-400" />}
                  <span className="rounded-full border border-cyan-400/40 bg-cyan-500/15 px-2.5 py-0.5 text-xs font-semibold text-cyan-200">
                    {user.tier} Tier
                  </span>
                </div>
                <p className="mt-1 text-sm text-slate-400">
                  {user.displayName} • Member since {user.joinedDate}
                </p>
              </div>
            </div>

            {/* KPI Mini Strip */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-2xl border border-white/10 bg-[#070b17]/90 px-4 py-3">
                <p className="text-[11px] text-slate-400">Weekly Rank</p>
                <p className="mt-1 font-mono text-xl font-bold text-amber-300">#{computedRank}</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-[#070b17]/90 px-4 py-3">
                <p className="text-[11px] text-slate-400">Demo Points</p>
                <p className="mt-1 font-mono text-xl font-bold text-emerald-400">
                  {user.points.toLocaleString()}
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-[#070b17]/90 px-4 py-3">
                <p className="text-[11px] text-slate-400">Activity Score</p>
                <p className="mt-1 font-mono text-xl font-bold text-sky-400">
                  {user.activityScore}%
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-[#070b17]/90 px-4 py-3">
                <p className="text-[11px] text-slate-400">Rewards Claimed</p>
                <p className="mt-1 font-mono text-xl font-bold text-violet-300">
                  {user.claimedRewards.length}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="mt-6 flex gap-2 overflow-x-auto pb-2">
          {[
            { id: 'overview' as MemberTab, label: 'Overview', icon: Trophy },
            { id: 'rewards' as MemberTab, label: 'Available Rewards', icon: Gift },
            { id: 'history' as MemberTab, label: 'Reward History', icon: History },
            { id: 'connections' as MemberTab, label: 'Creator Accounts', icon: Link2 },
            { id: 'settings' as MemberTab, label: 'Account Settings', icon: Settings },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex shrink-0 items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition sm:text-sm ${
                  active
                    ? 'border-blue-400/50 bg-blue-500/20 text-white'
                    : 'border-white/10 bg-[#0a0f1f] text-slate-400 hover:border-white/20 hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4 text-sky-400" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        <div className="mt-6">
          {activeTab === 'overview' && (
            <div className="grid gap-6 lg:grid-cols-12">
              {/* Active Raffle Entries */}
              <div className="glass-panel rounded-3xl p-6 lg:col-span-7">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-lg font-bold text-white">
                    Your Active Simulated Raffles
                  </h2>
                  <Ticket className="h-4 w-4 text-sky-400" />
                </div>

                {activeUserRaffles.length === 0 ? (
                  <p className="mt-4 text-sm text-slate-400">
                    You have not entered any simulated raffles yet. Visit the Raffles section to
                    enter for free.
                  </p>
                ) : (
                  <div className="mt-4 space-y-3">
                    {activeUserRaffles.map((raffle) => (
                      <div
                        key={raffle.id}
                        className="flex items-center justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[#070b17] p-4"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-white">
                            {raffle.title}
                          </p>
                          <p className="mt-0.5 text-xs text-slate-400">{raffle.closingLabel}</p>
                        </div>
                        <span className="shrink-0 rounded-xl border border-violet-400/35 bg-violet-500/15 px-3 py-1 font-mono text-xs font-bold text-violet-200">
                          {raffle.myEntries} Demo {raffle.myEntries === 1 ? 'Entry' : 'Entries'}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Quick Tier Progress */}
                <div className="mt-6 rounded-2xl border border-white/10 bg-[#070b17] p-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-white">Next Tier: Diamond Club</span>
                    <span className="font-mono text-sky-400">78% Progress</span>
                  </div>
                  <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-800">
                    <div className="h-full w-[78%] rounded-full bg-gradient-to-r from-sky-400 via-blue-500 to-violet-500" />
                  </div>
                  <p className="mt-2 text-[11px] text-slate-400">
                    Reach 38,000 weekly demo points or maintain a 21-day streak to unlock Diamond
                    Club rewards.
                  </p>
                </div>
              </div>

              {/* Connected Platforms Summary */}
              <div className="glass-panel rounded-3xl p-6 lg:col-span-5">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-lg font-bold text-white">
                    Connected Creator Accounts
                  </h2>
                  <button
                    type="button"
                    onClick={() => setActiveTab('connections')}
                    className="text-xs font-semibold text-sky-400 hover:text-sky-300"
                  >
                    Manage &rarr;
                  </button>
                </div>

                <div className="mt-4 space-y-2.5">
                  {user.connectedAccounts.map((acc) => (
                    <div
                      key={acc.id}
                      className="flex items-center justify-between rounded-2xl border border-white/[0.08] bg-[#070b17] px-4 py-3"
                    >
                      <div>
                        <p className="text-sm font-semibold text-white">{acc.platform}</p>
                        <p className="text-xs text-slate-400">{acc.handle}</p>
                      </div>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                          acc.connected
                            ? 'bg-emerald-500/15 text-emerald-300'
                            : 'bg-slate-700/50 text-slate-400'
                        }`}
                      >
                        {acc.connected ? 'Connected' : 'Not Linked'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'rewards' && (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {availableRewards.map((reward) => {
                const canAfford = user.points >= reward.pointsRequired;
                return (
                  <div key={reward.id} className="glass-panel flex flex-col overflow-hidden rounded-3xl">
                    <img
                      src={reward.image}
                      alt={reward.title}
                      className="aspect-[16/9] w-full object-cover"
                    />
                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <h3 className="font-display text-base font-bold text-white">
                          {reward.title}
                        </h3>
                        <p className="mt-1 text-xs text-slate-400">{reward.description}</p>
                      </div>
                      <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4">
                        <span className="font-mono text-xs font-bold text-sky-300">
                          {reward.pointsRequired.toLocaleString()} pts
                        </span>
                        <button
                          type="button"
                          onClick={() => claimRewardDemo(reward.id)}
                          className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                            canAfford
                              ? 'bg-gradient-to-r from-blue-500 to-violet-600 text-white'
                              : 'border border-white/10 bg-white/5 text-slate-400'
                          }`}
                        >
                          <Sparkles className="h-3.5 w-3.5" />
                          Claim (Demo)
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {activeTab === 'history' && (
            <div className="glass-panel overflow-hidden rounded-3xl">
              <div className="border-b border-white/10 px-6 py-4">
                <h2 className="font-display text-lg font-bold text-white">
                  Simulated Reward Redemption History
                </h2>
              </div>
              {user.claimedRewards.length === 0 ? (
                <div className="p-10 text-center text-sm text-slate-400">
                  No demo rewards claimed yet. Claim any available reward to see it appear here.
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[540px] text-left text-sm">
                    <thead>
                      <tr className="border-b border-white/[0.08] bg-[#070b17] text-[11px] uppercase tracking-wider text-slate-400">
                        <th className="px-6 py-3.5">Reward</th>
                        <th className="px-4 py-3.5">Points Used</th>
                        <th className="px-4 py-3.5">Demo Value</th>
                        <th className="px-4 py-3.5">Date</th>
                        <th className="px-6 py-3.5 text-right">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.06]">
                      {user.claimedRewards.map((item) => (
                        <tr key={item.id}>
                          <td className="px-6 py-4 font-semibold text-white">
                            <span className="inline-flex items-center gap-2">
                              <Award className="h-4 w-4 text-amber-400" />
                              {item.rewardTitle}
                            </span>
                          </td>
                          <td className="px-4 py-4 font-mono text-sky-300">
                            -{item.pointsSpent.toLocaleString()} pts
                          </td>
                          <td className="px-4 py-4 font-mono text-emerald-400">
                            ${item.valueUsd.toLocaleString()}
                          </td>
                          <td className="px-4 py-4 text-slate-400">{item.claimedAt}</td>
                          <td className="px-6 py-4 text-right">
                            <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-2.5 py-0.5 text-xs font-semibold text-emerald-300">
                              <CheckCircle2 className="h-3.5 w-3.5" />
                              {item.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {activeTab === 'connections' && (
            <div className="grid gap-4 md:grid-cols-2">
              {user.connectedAccounts.map((acc) => (
                <div
                  key={acc.id}
                  className="glass-panel flex items-center justify-between gap-4 rounded-2xl p-5"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-display text-base font-bold text-white">
                        {acc.platform}
                      </h3>
                      <span className="rounded-md bg-blue-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-sky-300">
                        {acc.entryBonus}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-400">{acc.handle}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleConnectedAccount(acc.id)}
                    className={`rounded-xl border px-4 py-2 text-xs font-semibold transition ${
                      acc.connected
                        ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-300 hover:border-rose-400/40 hover:bg-rose-500/15 hover:text-rose-200'
                        : 'border-blue-400/40 bg-blue-500/15 text-sky-200 hover:bg-blue-500/25'
                    }`}
                  >
                    {acc.connected ? 'Connected (Toggle)' : 'Connect (Demo)'}
                  </button>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'settings' && (
            <form
              onSubmit={handleSaveSettings}
              className="glass-panel max-w-2xl space-y-5 rounded-3xl p-6 sm:p-7"
            >
              <div>
                <h2 className="font-display text-lg font-bold text-white">
                  Demo Profile &amp; Notification Settings
                </h2>
                <p className="mt-1 text-xs text-slate-400">
                  Changes sync with the Live Leaderboard and persist locally in your browser.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-slate-300">Username</label>
                  <input
                    type="text"
                    value={usernameInput}
                    onChange={(e) => setUsernameInput(e.target.value)}
                    maxLength={20}
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#070b17] px-3.5 py-2.5 text-sm text-white focus:border-blue-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300">Display Name</label>
                  <input
                    type="text"
                    value={displayNameInput}
                    onChange={(e) => setDisplayNameInput(e.target.value)}
                    maxLength={32}
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#070b17] px-3.5 py-2.5 text-sm text-white focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300">
                  Avatar Accent Style
                </label>
                <div className="mt-2 flex flex-wrap gap-2.5">
                  {AVATAR_GRADIENTS.map((grad) => (
                    <button
                      key={grad}
                      type="button"
                      onClick={() => setSelectedGradient(grad)}
                      className={`h-10 w-10 rounded-xl bg-gradient-to-br ${grad} transition ${
                        selectedGradient === grad
                          ? 'ring-2 ring-white ring-offset-2 ring-offset-[#0a0f1f]'
                          : 'opacity-70 hover:opacity-100'
                      }`}
                      aria-label="Select avatar gradient"
                    />
                  ))}
                </div>
              </div>

              <div className="space-y-2.5 border-t border-white/10 pt-4">
                {(
                  [
                    ['competitionAlerts', 'Weekly Leaderboard Rank Shift Alerts'],
                    ['raffleReminders', 'Giveaway Closing Soon Reminders'],
                    ['rewardDrops', 'New Rewards Vault Drop Notifications'],
                    ['publicProfile', 'Show Verified Club Badge on Public Leaderboard'],
                  ] as const
                ).map(([key, label]) => {
                  const checked = user.notifications[key];
                  return (
                    <label
                      key={key}
                      className="flex cursor-pointer items-center justify-between rounded-xl border border-white/[0.07] bg-[#070b17] px-4 py-3 text-xs text-slate-200"
                    >
                      <span>{label}</span>
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() =>
                          updateUserProfile({
                            notifications: { ...user.notifications, [key]: !checked },
                          })
                        }
                        className="h-4 w-4 accent-blue-500"
                      />
                    </label>
                  );
                })}
              </div>

              <button
                type="submit"
                className="rounded-xl bg-gradient-to-r from-blue-500 via-indigo-500 to-violet-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 hover:brightness-110"
              >
                Save Preferences
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
