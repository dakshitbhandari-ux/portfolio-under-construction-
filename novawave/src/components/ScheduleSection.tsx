import React, { useMemo, useState } from 'react';
import { Bell, CalendarDays, Clock, Globe, Sparkles } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { WEEKLY_SCHEDULE } from '../data/mockData';
import type { ScheduleEvent } from '../types';

function formatLocalTime(utcHour: number, utcMinute: number) {
  const d = new Date();
  d.setUTCHours(utcHour, utcMinute, 0, 0);
  return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const;

export const ScheduleSection: React.FC = () => {
  const { pushToast } = usePlatform();
  const [remindedIds, setRemindedIds] = useState<string[]>([]);

  const timezoneName = useMemo(
    () => Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC',
    []
  );
  const todayLabel = DAY_NAMES[new Date().getDay()];

  const weekdays = WEEKLY_SCHEDULE.slice(0, 5); // Mon-Fri
  const weekend = WEEKLY_SCHEDULE.slice(5); // Sat-Sun

  const toggleReminder = (ev: ScheduleEvent) => {
    const exists = remindedIds.includes(ev.id);
    setRemindedIds((prev) => (exists ? prev.filter((id) => id !== ev.id) : [...prev, ev.id]));
    pushToast(
      exists ? 'info' : 'success',
      exists ? 'Reminder Removed' : `Demo Reminder Set: ${ev.day}`,
      `${ev.title} at ${formatLocalTime(ev.utcHour, ev.utcMinute)} (${timezoneName}).`
    );
  };

  const renderDayCard = (ev: ScheduleEvent) => {
    const isToday = ev.day === todayLabel;
    const isGold = ev.category === 'Raffle Draw' || ev.category === 'Leaderboard';
    const localTime = formatLocalTime(ev.utcHour, ev.utcMinute);
    const utcTime = `${String(ev.utcHour).padStart(2, '0')}:${String(ev.utcMinute).padStart(2, '0')} UTC`;
    const reminded = remindedIds.includes(ev.id);

    return (
      <article
        key={ev.id}
        className={`flex flex-col justify-between rounded-[14px] border p-4 transition ${
          isToday
            ? 'border-[#1583fa] bg-[#09152c] shadow-[0_0_24px_rgba(32,119,248,0.22)]'
            : 'border-[#29436a]/75 bg-[#060c1a]'
        }`}
      >
        <div>
          <div className="flex items-center justify-between">
            <span className="font-display text-sm font-bold text-white">{ev.day}</span>
            {isToday && (
              <span className="rounded bg-[#2077f8]/25 px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase text-[#68c0fc]">
                TODAY
              </span>
            )}
          </div>

          <div
            className={`mt-3 rounded-xl border p-3 ${
              isGold
                ? 'border-[#f4b740]/45 bg-[#f4b740]/[0.11]'
                : 'border-[#1583fa]/45 bg-[#2077f8]/[0.12]'
            }`}
          >
            <span
              className={`font-mono text-[9.5px] font-bold uppercase tracking-wider ${
                isGold ? 'text-[#f4b740]' : 'text-[#68c0fc]'
              }`}
            >
              {ev.category}
            </span>
            <h2 className="mt-1 font-display text-sm font-bold leading-snug text-white">
              {ev.title}
            </h2>
            <p className="mt-1.5 text-[11px] leading-relaxed text-[#a1abbc]">{ev.highlight}</p>
            <div className="mt-2.5 flex items-center gap-1 font-mono text-[10.5px] text-white">
              <Clock className="h-3 w-3 text-[#68c0fc]" />
              <span>{localTime}</span>
              <span className="text-[#8a96ab]">({utcTime})</span>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => toggleReminder(ev)}
          className={`mt-3 flex w-full items-center justify-center gap-1.5 rounded-lg border py-2 text-[11px] font-semibold transition ${
            reminded
              ? 'border-[#2e8545] bg-[#37ff00]/10 text-[#37ff00]'
              : 'border-[#29436a] bg-[#050a16] text-[#c8d2e3] hover:border-[#1583fa]'
          }`}
        >
          {reminded ? <Sparkles className="h-3 w-3" /> : <Bell className="h-3 w-3" />}
          {reminded ? 'Reminder Active' : 'Remind Me'}
        </button>
      </article>
    );
  };

  return (
    <section className="px-4 py-6 sm:px-6 lg:px-7">
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#0099ff]">
              <CalendarDays className="h-3.5 w-3.5" />
              WEEKLY SCHEDULE
            </span>
            <h1 className="mt-1 font-display text-3xl font-extrabold text-white">Pick your day.</h1>
            <p className="mt-1 flex items-center gap-1.5 text-xs text-[#8a96ab]">
              <Globe className="h-3.5 w-3.5 text-[#0099ff]" />
              Localized automatically to <strong className="font-mono text-white">{timezoneName}</strong>
            </p>
          </div>

          <div className="flex items-center gap-4 text-[11px] text-[#a1abbc]">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-[#2077f8]" />
              Livestream / Event
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-[#f4b740]" />
              Draw / Leaderboard
            </span>
          </div>
        </div>

        {/* Mon-Fri 5-Column Grid (matching schneckyirl.com/schedule) */}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {weekdays.map(renderDayCard)}
        </div>

        {/* Sat-Sun 2-Column Grid */}
        <div className="grid gap-3 sm:grid-cols-2">{weekend.map(renderDayCard)}</div>
      </div>
    </section>
  );
};
