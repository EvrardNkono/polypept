import { useState } from 'react';
import { Link } from 'react-router-dom';
import { products } from '../data/products';
import DealCard from './DealCard';

const DEAL_CATEGORIES = [
  { name: 'All', image: '/images/all-deals.jpg', desc: 'Every active offer in one place.' },
  { name: 'Recovery', image: '/images/recovery.jpg', desc: 'Tissue repair deals.' },
  { name: 'Research', image: '/images/research.jpg', desc: 'Reference-grade offers.' },
  { name: 'Longevity', image: '/images/longevity.jpg', desc: 'Longevity protocols on sale.' },
  { name: 'Performance', image: '/images/performance.jpg', desc: 'Performance compounds deals.' },
  { name: 'Skin & Repair', image: '/images/skin.jpg', desc: 'Skin research offers.' },
  { name: 'Immunity', image: '/images/immunity.jpg', desc: 'Immune research deals.' },
];

export default function Deals() {
  const [active, setActive] = useState('All');

  const allDeals = products.filter((p) => p.tags.includes('deal'));
  const filtered = active === 'All'
    ? allDeals
    : allDeals.filter((p) => p.category === active);

  return (
    <div className="bg-brand-ivory min-h-screen">
      {/* HEADER */}
      <section className="bg-white border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <nav className="text-xs uppercase tracking-widest text-brand-muted flex items-center gap-2 mb-4">
            <Link to="/" className="hover:text-brand-text transition">Home</Link>
            <span>/</span>
            <span className="text-brand-text font-semibold">Top Deals</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-extrabold text-brand-text tracking-tight">
            Top Deals
          </h1>
          <p className="mt-4 text-brand-muted max-w-2xl">
            Limited-time offers on verified, research-grade compounds. Filter by category to find the right protocol.
          </p>
        </div>
      </section>

      {/* CATÉGORIES DE DEALS */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {DEAL_CATEGORIES.map((cat) => {
            const isActive = active === cat.name;
            return (
              <button
                key={cat.name}
                onClick={() => setActive(cat.name)}
                className={`group relative rounded-2xl overflow-hidden text-left border transition-all duration-300 ${
                  isActive
                    ? 'border-brand-gold shadow-2xl scale-[1.02]'
                    : 'border-brand-border hover:border-brand-gold/50 hover:shadow-lg'
                }`}
              >
                <div className="aspect-video bg-brand-ivory relative overflow-hidden">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => { e.target.style.display = 'none'; }}
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/65 via-black/10 to-transparent" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="text-sm font-bold text-white">{cat.name}</h3>
                  <p className="text-xs text-white/80 line-clamp-1">{cat.desc}</p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* GRILLE DES DEALS */}
      <section className="max-w-7xl mx-auto px-6 pb-16">
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-brand-muted">
            <span className="font-semibold text-brand-text">{filtered.length}</span> deal{filtered.length > 1 ? 's' : ''} found
            {active !== 'All' && (
              <> in <span className="font-semibold text-brand-text">{active}</span></>
            )}
          </p>
          {active !== 'All' && (
            <button
              onClick={() => setActive('All')}
              className="text-xs font-semibold text-brand-red hover:underline"
            >
              Clear category
            </button>
          )}
        </div>

        {filtered.length === 0 ? (
          <p className="text-center text-brand-muted py-24">
            No deals in this category at the moment.
          </p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filtered.map((p) => (
              <DealCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}