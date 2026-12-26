import { Link } from 'react-router-dom';
import { ExternalLink, Radio } from 'lucide-react';
import { useArena } from '../context/ArenaContext';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  const { isConnectedMode } = useArena();

  return (
    <footer className="border-t border-[#282A30] bg-[#0B0C0F] mt-20">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-5 flex flex-col gap-4">
          <BrandLogo />
          <p className="text-sm sm:text-base text-[#B2B6C0] max-w-md leading-relaxed">
            Turn your best clips into head-to-head community competitions with interactive brackets, live
            voting, custom trophies, and transparent stream overlays.
          </p>
          <div className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 bg-[#17181B] border border-[#282A30]">
            <Radio className={`w-4 h-4 ${isConnectedMode ? 'text-[#42FF87]' : 'text-[#FF8A00]'}`} />
            <span className="font-mono-tech text-xs text-[#F5F5F5]">
              {isConnectedMode ? 'Live Arena Connected' : 'Demo Mode — Sample Competition Data'}
            </span>
          </div>
        </div>

        <div className="md:col-span-3">
          <h3 className="font-heading text-xs font-bold tracking-[0.14em] uppercase text-[#B2B6C0] mb-4">
            Explore
          </h3>
          <ul className="flex flex-col gap-2.5 text-sm">
            {[
              { to: '/battles', label: 'Battles' },
              { to: '/tournaments', label: 'Tournaments' },
              { to: '/rankings', label: 'Community Rankings' },
              { to: '/trophy-room', label: 'Trophy Room' },
            ].map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-[#F5F5F5]/90 hover:text-[#FF5722] transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-4">
          <h3 className="font-heading text-xs font-bold tracking-[0.14em] uppercase text-[#B2B6C0] mb-4">
            Host &amp; Broadcast
          </h3>
          <ul className="flex flex-col gap-2.5 text-sm">
            <li>
              <Link to="/control?tab=create" className="text-[#F5F5F5]/90 hover:text-[#00D9FF] transition-colors">
                Host a Battle
              </Link>
            </li>
            <li>
              <Link
                to="/overlay/comp-neon-open"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#F5F5F5]/90 hover:text-[#00D9FF] transition-colors"
              >
                Open Live Stream Overlay
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>
            </li>
            <li>
              <a
                href="https://dakshit.xyz"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#F5F5F5]/90 hover:text-[#FF5722] transition-colors"
              >
                PixelhausGoat Portfolio
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[#1F2127] bg-[#090909]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-[#B2B6C0]">
          <p>
            Created by <span className="text-[#F5F5F5]">PixelhausGoat — Dakshit Bhandari</span>. ©{' '}
            {new Date().getFullYear()} CLASHFRAME.
          </p>
          <p className="font-mono-tech text-xs">
            Community points &amp; digital trophies only
          </p>
        </div>
      </div>
    </footer>
  );
}
