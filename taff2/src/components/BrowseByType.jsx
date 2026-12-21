import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { products } from '../data/products';
import ProductCard from './ProductCard';

const CATEGORY_META = [
  { name: 'Recovery', image: '/images/recovery.jpg', desc: 'Tissue repair & regeneration' },
  { name: 'Research', image: '/images/research.jpg', desc: 'Reference-grade compounds' },
  { name: 'Longevity', image: '/images/longevity.jpg', desc: 'Cellular aging & vitality' },
  { name: 'Performance', image: '/images/performance.jpg', desc: 'Performance & secretagogues' },
  { name: 'Skin & Repair', image: '/images/skin.jpg', desc: 'Copper peptides & remodeling' },
  { name: 'Immunity', image: '/images/immunity.jpg', desc: 'Immune modulation research' },
];

export default function BrowseByType() {
  const [activeCategory, setActiveCategory] = useState(null);

  // Fermer avec Échap
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setActiveCategory(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Bloquer le scroll du body quand le modal est ouvert
  useEffect(() => {
    document.body.style.overflow = activeCategory ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [activeCategory]);

  const filtered = activeCategory
    ? products.filter((p) => p.category === activeCategory)
    : [];

  return (
    <section className="py-16 px-6 bg-brand-ivory border-t border-brand-border">
      <div className="max-w-7xl mx-auto">
        {/* Header compact */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="h-px w-8 bg-brand-gold" />
              <span className="text-xs font-semibold uppercase tracking-widest text-brand-muted">
                Explore the catalog
              </span>
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-brand-text tracking-tight">
              Browse by type
            </h2>
          </div>
          <p className="text-sm text-brand-muted max-w-md">
            Click a category to preview its products instantly — no page reload.
          </p>
        </div>

        {/* Cartes catégories fines */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {CATEGORY_META.map((cat) => (
            <button
              key={cat.name}
              onClick={() => setActiveCategory(cat.name)}
              className="group relative rounded-xl overflow-hidden text-left h-24 border border-brand-border hover:border-brand-gold transition-all duration-300 hover:shadow-lg"
            >
              <img
                src={cat.image}
                alt={cat.name}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                onError={(e) => { e.target.style.display = 'none'; }}
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/75 via-black/30 to-transparent" />
              <div className="absolute inset-0 flex flex-col justify-end p-3">
                <span className="text-sm font-bold text-white leading-tight">{cat.name}</span>
                <span className="text-xs text-white/70 leading-tight">{cat.desc}</span>
              </div>
              <span className="absolute top-2 right-2 w-6 h-6 rounded-full bg-white/20 backdrop-blur flex items-center justify-center text-white text-xs opacity-0 group-hover:opacity-100 transition">
                +
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* PREVIEW MODAL */}
      {activeCategory && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          onClick={() => setActiveCategory(null)}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

          {/* Panel */}
          <div
            className="relative w-full max-w-6xl max-h-[85vh] bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col animate-slide-in"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header du panel */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-brand-border bg-brand-ivory">
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-brand-gold">
                  Preview
                </span>
                <h3 className="text-xl font-extrabold text-brand-text">{activeCategory}</h3>
              </div>
              <div className="flex items-center gap-3">
                <Link
                  to={`/products?category=${encodeURIComponent(activeCategory)}`}
                  className="px-4 py-2 rounded-full bg-brand-text text-white text-xs font-semibold hover:bg-brand-red transition"
                >
                  Open in Shop
                </Link>
                <button
                  onClick={() => setActiveCategory(null)}
                  aria-label="Close preview"
                  className="w-9 h-9 rounded-full border border-brand-border bg-white flex items-center justify-center text-brand-muted hover:text-brand-red hover:border-brand-red transition text-lg"
                >
                  ×
                </button>
              </div>
            </div>

            {/* Grille produits scrollable */}
            <div className="p-6 overflow-y-auto">
              <p className="text-xs text-brand-muted mb-4">
                {filtered.length} product{filtered.length > 1 ? 's' : ''} in this category
              </p>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filtered.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}