import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

export default function CategoryMegaMenu({ open, onClose }) {
  const { categories, products } = useStore();
  const [activeId, setActiveId] = useState(categories[0]?.id || null);

  if (!open) return null;

  const active = categories.find((c) => c.id === activeId) || categories[0];
  const activeCount = active
    ? products.filter((p) => p.category === active.name).length
    : 0;

  return (
    <div
      className="absolute left-0 top-full mt-2 w-[680px] bg-white border border-brand-border rounded-2xl shadow-2xl overflow-hidden z-50"
      onMouseLeave={onClose}
    >
      {/* Bandeau supérieur */}
      <div className="px-6 py-3 bg-brand-ivory border-b border-brand-border flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-widest text-brand-muted">
          Browse by category
        </span>
        <Link
          to="/categories"
          onClick={onClose}
          className="text-xs font-semibold text-brand-red hover:underline"
        >
          View all →
        </Link>
      </div>

      <div className="grid grid-cols-12">
        {/* Colonne gauche : liste des catégories */}
        <div className="col-span-6 border-r border-brand-border py-2">
          {categories.map((cat) => {
            const isActive = cat.id === active?.id;
            const count = products.filter((p) => p.category === cat.name).length;
            return (
              <button
                key={cat.id}
                onMouseEnter={() => setActiveId(cat.id)}
                onClick={onClose}
                className={`w-full text-left px-6 py-3 flex items-center justify-between transition ${
                  isActive
                    ? 'bg-brand-ivory text-brand-text'
                    : 'text-brand-muted hover:bg-brand-ivory hover:text-brand-text'
                }`}
              >
                <span className="flex items-center gap-3">
                  <span
                    className={`h-1.5 w-1.5 rounded-full transition ${
                      isActive ? 'bg-brand-gold' : 'bg-transparent'
                    }`}
                  />
                  <span className="text-sm font-semibold">{cat.name}</span>
                </span>
                <span className="text-xs text-brand-muted">{count}</span>
              </button>
            );
          })}
        </div>

        {/* Colonne droite : aperçu de la catégorie active */}
        <div className="col-span-6 p-6 flex flex-col justify-between bg-linear-to-br from-white to-brand-ivory">
          {active ? (
            <>
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-brand-gold">
                  Category preview
                </span>
                <h3 className="mt-2 text-2xl font-extrabold text-brand-text tracking-tight">
                  {active.name}
                </h3>
                <p className="mt-3 text-sm text-brand-muted leading-relaxed">
                  {active.desc || 'Explore research-grade compounds in this category.'}
                </p>
                <div className="mt-4 flex items-center gap-2 text-xs text-brand-muted">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-green" />
                  {activeCount} product{activeCount > 1 ? 's' : ''} available
                </div>
              </div>

              <Link
                to={`/products?category=${encodeURIComponent(active.name)}`}
                onClick={onClose}
                className="mt-6 inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-brand-text text-white text-xs font-semibold hover:bg-brand-red transition"
              >
                Explore {active.name} →
              </Link>
            </>
          ) : (
            <p className="text-sm text-brand-muted">No category available.</p>
          )}
        </div>
      </div>
    </div>
  );
}