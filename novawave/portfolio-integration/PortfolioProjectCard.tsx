import React from 'react';
import { ExternalLink, Sparkles, Trophy } from 'lucide-react';

interface NovaWavePortfolioCardProps {
  /**
   * Replace with your deployed NovaWave URL (e.g., https://novawave-club.vercel.app
   * or https://dakshit.xyz/novawave/).
   */
  liveUrl?: string;
  /**
   * Path to the bundled thumbnail image copied into your portfolio's public/assets folder.
   */
  thumbnailSrc?: string;
}

export const NovaWavePortfolioCard: React.FC<NovaWavePortfolioCardProps> = ({
  liveUrl = 'https://novawave-club.vercel.app',
  thumbnailSrc = '/images/novawave-thumbnail.jpg',
}) => {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-3xl border border-slate-800 bg-[#090d1a] shadow-2xl transition duration-300 hover:-translate-y-1 hover:border-blue-500/50 hover:shadow-blue-950/50">
      {/* Screenshot-style Project Thumbnail */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#06080f]">
        <img
          src={thumbnailSrc}
          alt="NovaWave — Creator Rewards Platform live interface preview"
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090d1a] via-transparent to-black/25" />

        {/* Concept / Demo Identification Badge */}
        <div className="absolute left-3.5 top-3.5 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-400/40 bg-blue-500/20 px-3 py-1 text-[11px] font-semibold text-sky-200 backdrop-blur-md">
            <Sparkles className="h-3 w-3" />
            Self-Initiated Concept / Demo
          </span>
        </div>
      </div>

      {/* Project Details */}
      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium text-sky-400">
            <Trophy className="h-3.5 w-3.5" />
            <span>Creator Rewards &amp; Community Leaderboard Web App</span>
          </div>

          <h3 className="mt-2 text-xl font-bold tracking-tight text-white">
            NovaWave — Creator Rewards Platform
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
            Self-initiated creator rewards &amp; community hub built with a 3-column app shell,
            live leaderboards, VIP rank ladder, 3D Wheel Jackpot studio, Spank the Bank, Bonus
            Hunts, Weekly Schedule, live Rain Pool chat, 10 playable Originals mini-games, Member
            Hub, and Admin Console.
          </p>

          {/* Tech Stack Pills */}
          <div className="mt-4 flex flex-wrap gap-2">
            {['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Custom 3D Art'].map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-slate-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Prominent Live Preview CTA */}
        <div className="mt-6 flex items-center justify-between gap-3 border-t border-white/10 pt-5">
          <span className="text-[11px] font-medium text-slate-500">
            Concept Demo • Non-Client Work
          </span>
          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 via-indigo-500 to-violet-600 px-5 py-2.5 text-xs font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:brightness-110"
          >
            Live Preview
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </article>
  );
};
