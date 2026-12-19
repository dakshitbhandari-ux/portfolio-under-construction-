import { useMemo, useState } from 'react';
import { Check, CheckCircle2, Copy, ExternalLink, Search, Sparkles } from 'lucide-react';
import {
  PARTNER_OFFERS,
  type OfferCategory,
  type PartnerOffer,
} from '../data/mockData';

interface OffersBlockProps {
  fullPage?: boolean;
  onNotify: (msg: string) => void;
}

const CATEGORIES: OfferCategory[] = ['ALL', 'FEATURED', 'CRATES', 'GEAR', 'DIGITAL'];

export function OffersBlock({ fullPage = false, onNotify }: OffersBlockProps) {
  const [category, setCategory] = useState<OfferCategory>('ALL');
  const [search, setSearch] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const featuredOffer = useMemo(
    () => PARTNER_OFFERS.find((o) => o.featured) ?? PARTNER_OFFERS[0],
    [],
  );

  const filteredOffers = useMemo(() => {
    const q = search.trim().toLowerCase();
    return PARTNER_OFFERS.filter((o) => {
      if (!fullPage && o.featured && category === 'ALL') return false;
      const catMatch =
        category === 'ALL'
          ? true
          : category === 'FEATURED'
          ? Boolean(o.featured)
          : o.category === category;
      const textMatch =
        !q ||
        o.name.toLowerCase().includes(q) ||
        o.headline.toLowerCase().includes(q) ||
        o.code.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [category, search, fullPage]);

  const showSpotlight =
    (category === 'ALL' || category === 'FEATURED') &&
    (!search.trim() ||
      featuredOffer.name.toLowerCase().includes(search.trim().toLowerCase()));

  const copyCode = (offer: PartnerOffer) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(offer.code).catch(() => {});
    }
    setCopiedId(offer.id);
    onNotify(`Copied promo code "${offer.code}" for ${offer.name}`);
    window.setTimeout(() => {
      setCopiedId((cur) => (cur === offer.id ? null : cur));
    }, 1800);
  };

  return (
    <div className="space-y-6">
      {/* 5-Column Category Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
        {CATEGORIES.map((cat) => {
          const active = category === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`h-11 rounded-xl text-[13px] font-bold uppercase tracking-[0.1em] border transition-all cursor-pointer ${
                active
                  ? 'bg-[#7c3aed]/25 border-[#7c3aed] text-white ls-glow-violet'
                  : 'bg-[#0a0a0a]/75 border-white/10 text-white/65 hover:text-white hover:border-white/25'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Search bar on dedicated Offers page */}
      {fullPage && (
        <div className="relative">
          <Search className="w-4 h-4 text-white/45 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            id="offers-search"
            name="offers-search"
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search partner offers, gear discounts, or promo codes..."
            className="w-full h-12 pl-11 pr-4 rounded-xl bg-[#0a0a0a]/85 border border-white/10 focus:border-[#7c3aed] focus:outline-none text-sm text-white placeholder:text-white/40"
          />
        </div>
      )}

      {/* Featured Spotlight Card */}
      {showSpotlight && (
        <div className="ls-card border-[#7c3aed]/55 shadow-[0_0_32px_rgba(124,58,237,0.22)]">
          {/* Upper pitch-black chamber */}
          <div className="p-5 sm:p-7 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-xl bg-[#130824] border border-[#7c3aed]/60 flex items-center justify-center font-display text-[32px] text-white shadow-[0_0_24px_rgba(124,58,237,0.35)]">
                {featuredOffer.mark}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-[#7c3aed] text-white text-[11px] font-bold uppercase tracking-[0.1em]">
                    <Sparkles className="w-3 h-3" />
                    FEATURED
                  </span>
                  <span className="px-2.5 py-0.5 rounded-md bg-white/[0.08] border border-white/10 text-white/80 text-[11px] font-bold uppercase tracking-[0.1em]">
                    {featuredOffer.badgeText}
                  </span>
                </div>
                <h3 className="font-display text-[34px] sm:text-[38px] leading-none text-white tracking-[0.05em]">
                  {featuredOffer.name}
                </h3>
              </div>
            </div>

            <div className="text-left sm:text-right">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#a78bfa]">
                EXCLUSIVE CREATOR BONUS
              </p>
              <p className="text-lg sm:text-xl font-extrabold text-white mt-0.5">
                {featuredOffer.headline}
              </p>
            </div>
          </div>

          {/* Lower violet-washed 2-column chamber */}
          <div className="ls-card-band-violet p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-3">
              <p className="text-sm text-white/80 leading-relaxed">
                {featuredOffer.summary}
              </p>
              <ul className="space-y-2">
                {featuredOffer.perks.map((perk) => (
                  <li
                    key={perk}
                    className="flex items-start gap-2.5 text-sm text-white/90"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#00a6f4] shrink-0 mt-0.5" />
                    <span>{perk}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-3">
              <div className="rounded-xl bg-black/55 border-2 border-dashed border-[#7c3aed]/80 px-4 py-3 flex items-center justify-between">
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-white/50">
                    PROMO CODE
                  </span>
                  <span className="font-display text-[28px] leading-none text-white tracking-[0.12em]">
                    {featuredOffer.code}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => copyCode(featuredOffer)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#7c3aed] hover:bg-[#6d28d9] text-white text-xs font-bold uppercase tracking-[0.08em] transition-colors cursor-pointer"
                >
                  {copiedId === featuredOffer.id ? (
                    <>
                      <Check className="w-3.5 h-3.5" /> COPIED
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" /> COPY CODE
                    </>
                  )}
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  copyCode(featuredOffer);
                  onNotify(
                    `${featuredOffer.name} bonus preview unlocked with code ${featuredOffer.code} (portfolio demo).`,
                  );
                }}
                className="w-full h-12 rounded-xl bg-[#240037] hover:bg-[#380056] border border-[#7c3aed]/55 text-white font-bold text-sm uppercase tracking-[0.1em] inline-flex items-center justify-center gap-2 transition-all cursor-pointer shadow-[0_0_20px_rgba(124,58,237,0.28)]"
              >
                <span>CLAIM BONUS</span>
                <ExternalLink className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* More Partners Grid */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display text-[24px] tracking-[0.06em] text-white/90">
            {category === 'ALL' ? 'MORE PARTNERS' : `${category} PARTNERS`}
          </h3>
          <span className="text-xs font-semibold uppercase tracking-[0.12em] text-white/45">
            {(fullPage ? filteredOffers : filteredOffers.slice(0, 6)).length} ACTIVE
          </span>
        </div>

        {filteredOffers.length === 0 ? (
          <div className="ls-card p-10 text-center text-white/60 text-sm">
            No partner offers match your search filter.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {(fullPage ? filteredOffers : filteredOffers.slice(0, 6)).map((offer) => (
              <div
                key={offer.id}
                className="ls-card flex flex-col justify-between hover:-translate-y-0.5"
              >
                {/* Upper pitch-black chamber */}
                <div className="p-5">
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-11 h-11 rounded-lg flex items-center justify-center font-display text-[22px] text-white border border-white/15"
                        style={{
                          background: `linear-gradient(135deg, ${offer.accentColor}44, #090510)`,
                        }}
                      >
                        {offer.mark}
                      </div>
                      <div>
                        <h4 className="font-display text-[24px] leading-none text-white tracking-[0.05em]">
                          {offer.name}
                        </h4>
                        <span className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#00a6f4]">
                          {offer.badgeText}
                        </span>
                      </div>
                    </div>
                  </div>

                  <p className="text-[15px] font-bold text-white leading-snug mb-2">
                    {offer.headline}
                  </p>
                  <p className="text-[13px] text-white/65 leading-relaxed line-clamp-2">
                    {offer.summary}
                  </p>
                </div>

                {/* Lower violet-washed chamber */}
                <div className="ls-card-band-violet p-4 space-y-2.5">
                  <div className="flex items-center justify-between rounded-lg bg-black/55 border border-white/10 px-3 py-2">
                    <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-white/55">
                      CODE:{' '}
                      <strong className="text-white tracking-[0.08em]">
                        {offer.code}
                      </strong>
                    </span>
                    <button
                      type="button"
                      onClick={() => copyCode(offer)}
                      className="text-white/70 hover:text-white transition-colors cursor-pointer"
                      aria-label={`Copy code ${offer.code}`}
                    >
                      {copiedId === offer.id ? (
                        <Check className="w-4 h-4 text-[#09ae28]" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => copyCode(offer)}
                    className="w-full py-2.5 rounded-lg bg-[#240037] hover:bg-[#380056] border border-[#7c3aed]/45 text-white text-xs font-bold uppercase tracking-[0.1em] transition-colors cursor-pointer"
                  >
                    USE CODE
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
