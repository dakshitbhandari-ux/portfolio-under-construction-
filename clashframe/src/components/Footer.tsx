import { Link } from 'react-router-dom';
import { ExternalLink, Radio } from 'lucide-react';
import { useArena } from '../context/ArenaContext';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  const { isConnectedMode } = useArena();

  return (
    <footer className="border-t border-[#282A30] bg-[#0B0C0F] mt-20">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-5 flex flex-col gap-4">
          <BrandLogo />
          <p className="text-sm text-[#94979E] max-w-md leading-relaxed">
            Every moment deserves an arena. Interactive creator clip-battle competitions, single-elimination
            brackets, live audience voting, and transparent OBS overlays built strictly for community points
            and digital trophies.
          </p>
          <div className="inline-flex items-center gap-2 self-start px-3 py-1.5 bg-[#17181B] border border-[#282A30]">
            <Radio className={`w-3.5 h-3.5 ${isConnectedMode ? 'text-[#42FF87]' : 'text-[#FF8A00]'}`} />
            <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.14em] text-[#F5F5F5]">
              {isConnectedMode ? 'Connected Mode — Supabase Realtime' : 'Portfolio Demo Mode — Local Sync'}
            </span>
          </div>
        </div>

        <div className="md:col-span-3">
          <h3 className="font-mono-tech text-[11px] tracking-[0.2em] uppercase text-[#94979E] mb-4">
            Arena Routes
          </h3>
          <ul className="flex flex-col gap-2.5 text-sm">
            {[
              { to: '/battles', label: 'Live Battles' },
              { to: '/tournaments', label: 'Tournament Brackets' },
              { to: '/rankings', label: 'Community Rankings' },
              { to: '/trophy-room', label: '3D Trophy Room' },
            ].map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-[#F5F5F5]/80 hover:text-[#FF5722] transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-4">
          <h3 className="font-mono-tech text-[11px] tracking-[0.2em] uppercase text-[#94979E] mb-4">
            Broadcast Tools
          </h3>
          <ul className="flex flex-col gap-2.5 text-sm">
            <li>
              <Link to="/control" className="text-[#F5F5F5]/80 hover:text-[#00D9FF] transition-colors">
                Creator Control Room
              </Link>
            </li>
            <li>
              <Link
                to="/overlay/comp-neon-open"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#F5F5F5]/80 hover:text-[#00D9FF] transition-colors"
              >
                OBS Overlay (Season 04)
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>
            </li>
            <li>
              <a
                href="https://dakshit.xyz"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#F5F5F5]/80 hover:text-[#FF5722] transition-colors"
              >
                PixelhausGoat Portfolio
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[#1F2127] bg-[#090909]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#94979E]">
          <p>
            Concept &amp; Engineering by <span className="text-[#F5F5F5]">PixelhausGoat — Dakshit Bhandari</span>. ©{' '}
            {new Date().getFullYear()} CLASHFRAME.
          </p>
          <p className="font-mono-tech text-[10.5px] uppercase tracking-[0.12em]">
            No wagering · No deposits · Community points only
          </p>
        </div>
      </div>
    </footer>
  );
}
