import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

export default function ShopMegaMenu({ open, onClose }) {
  const { products } = useStore();
  if (!open) return null;

  const sections = [
    { id: 'best-seller', label: 'Best Sellers', link: '/products?tag=best-seller' },
    { id: 'new', label: 'New Arrivals', link: '/products?tag=new' },
    { id: 'deal', label: 'Top Deals', link: '/products?tag=deal' },
  ];

  return (
    <div className="absolute left-0 top-full w-860px z-50" onMouseLeave={onClose}>
      <div className="h-2 w-full" />
      <div className="bg-white border border-brand-border rounded-2xl shadow-2xl overflow-hidden">
        <div className="px-6 py-3 bg-brand-ivory border-b border-brand-border flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-widest text-brand-muted">
            Featured collections
          </span>
          <Link to="/products" onClick={onClose} className="text-xs font-semibold text-brand-red hover:underline">
            View all products →
          </Link>
        </div>

        <div className="grid grid-cols-3 divide-x divide-brand-border">
          {sections.map((section) => {
            const items = products.filter((p) => p.tags?.includes(section.id)).slice(0, 2);
            return (
              <div key={section.id} className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-sm font-bold text-brand-text">{section.label}</h4>
                  <Link to={section.link} onClick={onClose} className="text-xs font-semibold text-brand-red hover:underline">
                    More →
                  </Link>
                </div>

                <div className="space-y-3">
                  {items.map((p) => (
                    <Link
                      key={p.id}
                      to={`/products/${p.id}`}
                      onClick={onClose}
                      className="flex items-center gap-3 group"
                    >
                      <div className="w-16 h-16 rounded-lg border border-brand-border bg-brand-ivory overflow-hidden flex items-center justify-center shrink-0">
                        {p.image ? (
                          <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                        ) : (
                          <span className="text-xs font-mono text-brand-muted">HP</span>
                        )}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-brand-text truncate group-hover:text-brand-red transition">
                          {p.name}
                        </p>
                        <p className="text-xs text-brand-muted">★ {p.rating}</p>
                        <p className="text-sm font-extrabold text-brand-text">{p.price}</p>
                      </div>
                    </Link>
                  ))}
                  {items.length === 0 && (
                    <p className="text-xs text-brand-muted">No products in this collection.</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}