import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

export default function SaleMegaMenu({ open, onClose }) {
  const { products } = useStore();
  if (!open) return null;

  const deals = products.filter((p) => p.tags?.includes('deal')).slice(0, 4);

  return (
    <div className="absolute left-0 top-full w-720px z-50" onMouseLeave={onClose}>
      <div className="h-2 w-full" />
      <div className="bg-white border border-brand-border rounded-2xl shadow-2xl overflow-hidden">
        <div className="px-6 py-3 bg-brand-ivory border-b border-brand-border flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-widest text-brand-muted">
            On sale now
          </span>
          <Link to="/products?tag=deal" onClick={onClose} className="text-xs font-semibold text-brand-red hover:underline">
            See all deals →
          </Link>
        </div>

        <div className="p-5 grid grid-cols-4 gap-4">
          {deals.map((p) => (
            <Link
              key={p.id}
              to={`/products/${p.id}`}
              onClick={onClose}
              className="group rounded-xl border border-brand-border overflow-hidden hover:border-brand-red transition"
            >
              <div className="aspect-square bg-brand-ivory relative overflow-hidden">
                {p.image ? (
                  <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-xs font-mono text-brand-muted">
                    HP
                  </div>
                )}
                {p.discount && (
                  <span className="absolute top-2 left-2 bg-brand-red text-white text-xs font-bold px-2 py-0.5 rounded-full">
                    {p.discount}
                  </span>
                )}
              </div>
              <div className="p-3">
                <p className="text-xs font-semibold text-brand-text truncate group-hover:text-brand-red transition">
                  {p.name}
                </p>
                <div className="flex items-baseline gap-1.5 mt-1">
                  <span className="text-sm font-extrabold text-brand-text">{p.price}</span>
                  {p.oldPrice && (
                    <span className="text-xs text-brand-muted line-through">{p.oldPrice}</span>
                  )}
                </div>
              </div>
            </Link>
          ))}
          {deals.length === 0 && (
            <p className="col-span-4 text-sm text-brand-muted">No active deals.</p>
          )}
        </div>
      </div>
    </div>
  );
}