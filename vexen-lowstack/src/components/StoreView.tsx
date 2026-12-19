import { useMemo, useState } from 'react';
import { Coins, Search, ShoppingBag } from 'lucide-react';
import type { StoreCategory, StoreItem } from '../data/mockData';

interface StoreViewProps {
  items: StoreItem[];
  userPoints: number | null;
  onPurchase: (item: StoreItem) => void;
  onRequireLogin: () => void;
}

const CATEGORIES: StoreCategory[] = ['All', 'Peripherals', 'Crates', 'VIP', 'Studio'];

export function StoreView({
  items,
  userPoints,
  onPurchase,
  onRequireLogin,
}: StoreViewProps) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<StoreCategory>('All');
  const [sortBy, setSortBy] = useState<'price-asc' | 'price-desc' | 'stock-desc'>('price-asc');
  const [redeemableOnly, setRedeemableOnly] = useState(false);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items
      .filter((item) => {
        if (category !== 'All' && item.category !== category) return false;
        if (q && !item.title.toLowerCase().includes(q) && !item.description.toLowerCase().includes(q)) {
          return false;
        }
        if (redeemableOnly) {
          if (item.stock <= 0) return false;
          if (userPoints !== null && item.price > userPoints) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        return b.stock - a.stock;
      });
  }, [items, search, category, sortBy, redeemableOnly, userPoints]);

  return (
    <div className="space-y-12">
      {/* Page Title */}
      <div className="text-center max-w-[680px] mx-auto pt-4">
        <h1 className="font-display text-[52px] sm:text-[62px] leading-none text-white tracking-[0.05em]">
          STORE
        </h1>
        <div className="w-16 h-[3px] rounded-full ls-grad-brand mx-auto my-3" />
        <p className="text-sm sm:text-[15px] text-white/65">
          Spend community points earned from livestreams and seasonal races on custom peripherals, supply crates, and club passes.
        </p>
      </div>

      {/* Filter Bar */}
      <div className="ls-card p-4 grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
        <div className="relative md:col-span-5">
          <Search className="w-4 h-4 text-white/45 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            id="store-search"
            name="store-search"
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search store items..."
            className="w-full h-11 pl-10 pr-4 rounded-lg bg-black/70 border border-white/10 focus:border-[#7c3aed] focus:outline-none text-sm text-white placeholder:text-white/40"
          />
        </div>

        <label
          htmlFor="store-redeemable"
          className="md:col-span-3 flex items-center justify-between md:justify-center gap-2.5 h-11 px-3.5 rounded-lg bg-black/50 border border-white/10 cursor-pointer select-none"
        >
          <span className="text-xs font-bold uppercase tracking-[0.08em] text-white/80">
            Redeemable Items
          </span>
          <input
            id="store-redeemable"
            name="store-redeemable"
            type="checkbox"
            checked={redeemableOnly}
            onChange={(e) => setRedeemableOnly(e.target.checked)}
            className="accent-[#7c3aed] w-4 h-4 cursor-pointer"
          />
        </label>

        <select
          id="store-category"
          name="store-category"
          value={category}
          onChange={(e) => setCategory(e.target.value as StoreCategory)}
          aria-label="Filter store by category"
          className="md:col-span-2 h-11 px-3 rounded-lg bg-black/70 border border-white/10 focus:border-[#7c3aed] focus:outline-none text-sm text-white cursor-pointer"
        >
          {CATEGORIES.map((c) => (
            <option key={c} value={c} className="bg-[#0a0a0a]">
              {c === 'All' ? 'All Categories' : c}
            </option>
          ))}
        </select>

        <select
          id="store-sort"
          name="store-sort"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
          aria-label="Sort store items"
          className="md:col-span-2 h-11 px-3 rounded-lg bg-black/70 border border-white/10 focus:border-[#7c3aed] focus:outline-none text-sm text-white cursor-pointer"
        >
          <option value="price-asc" className="bg-[#0a0a0a]">
            Price: Low → High
          </option>
          <option value="price-desc" className="bg-[#0a0a0a]">
            Price: High → Low
          </option>
          <option value="stock-desc" className="bg-[#0a0a0a]">
            Most In Stock
          </option>
        </select>
      </div>

      {/* 4-Column Product Grid */}
      {filtered.length === 0 ? (
        <div className="ls-card p-12 text-center text-white/60 text-sm">
          No store rewards match your current filter settings.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filtered.map((item) => {
            const outOfStock = item.stock <= 0;
            const cantAfford = userPoints !== null && item.price > userPoints;
            return (
              <div
                key={item.id}
                className="ls-card flex flex-col justify-between group hover:-translate-y-0.5"
              >
                {/* Upper pitch-black chamber with 16:10 art */}
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden bg-black">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-black/35" />
                    <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded bg-black/80 border border-white/15 text-[10.5px] font-bold uppercase tracking-[0.08em] text-white/90">
                      {item.category}
                    </span>
                    <span
                      className={`absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded text-[10.5px] font-bold uppercase tracking-[0.08em] ${
                        outOfStock
                          ? 'bg-[#8c0a52] text-white'
                          : 'bg-[#7c3aed] text-white'
                      }`}
                    >
                      {outOfStock ? 'OUT OF STOCK' : `${item.stock} IN STOCK`}
                    </span>
                  </div>

                  <div className="px-4 pt-3.5 pb-4">
                    <h2 className="font-display text-[23px] leading-[1.08] text-white tracking-[0.04em]">
                      {item.title}
                    </h2>
                    <p className="text-[12.5px] text-white/62 leading-relaxed mt-1.5 line-clamp-2">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Lower violet-washed chamber with inset cyan price bar + Purchase CTA */}
                <div className="ls-card-band-violet p-4 space-y-3">
                  <div className="rounded-lg bg-black/60 border border-white/[0.08] px-3 py-2 flex items-center justify-between">
                    <span className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-white/50">
                      PRICE
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[16px] font-black tabular-nums text-[#00a6f4]">
                      <Coins className="w-4 h-4 text-[#0082c3]" />
                      {item.price.toLocaleString()}
                    </span>
                  </div>

                  <button
                    type="button"
                    disabled={outOfStock}
                    onClick={() => {
                      if (userPoints === null) {
                        onRequireLogin();
                        return;
                      }
                      onPurchase(item);
                    }}
                    className={`w-full py-2.5 rounded-lg text-xs font-bold uppercase tracking-[0.1em] inline-flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                      outOfStock
                        ? 'bg-white/10 text-white/40 cursor-not-allowed'
                        : cantAfford
                        ? 'bg-[#240037] hover:bg-[#350052] border border-white/15 text-white/80'
                        : 'bg-[#7c3aed] hover:bg-[#6d28d9] text-white shadow-[0_0_18px_rgba(124,58,237,0.35)]'
                    }`}
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>
                      {outOfStock
                        ? 'SOLD OUT'
                        : cantAfford
                        ? 'INSUFFICIENT POINTS'
                        : 'PURCHASE'}
                    </span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* 4-Column How The Store Works Strip */}
      <section className="pt-4">
        <h2 className="font-display text-[28px] tracking-[0.05em] text-white mb-4">
          HOW THE STORE WORKS
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { num: '1', title: 'SIGN IN', desc: 'Connect your creator hub profile to sync your stream point wallet.' },
            { num: '2', title: 'EARN POINTS', desc: 'Watch livestreams, join chat games, and finish high on leaderboards.' },
            { num: '3', title: 'PICK REWARD', desc: 'Browse in-stock hardware, supply crates, and exclusive club passes.' },
            { num: '4', title: 'CONFIRM ORDER', desc: 'Redeem points instantly and receive your claim receipt via Discord.' },
          ].map((s) => (
            <div key={s.num} className="ls-card flex flex-col">
              <div className="px-4 py-3.5 flex items-center justify-between">
                <span className="font-display text-[40px] leading-none text-[#7c3aed]">
                  {s.num}
                </span>
                <span className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-white/40">
                  STEP 0{s.num}
                </span>
              </div>
              <div className="ls-card-band-violet p-4 flex-1">
                <h3 className="font-display text-[21px] text-white tracking-[0.04em] mb-1">
                  {s.title}
                </h3>
                <p className="text-xs text-white/70 leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
