import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

export default function DealsMegaMenu({ open, onClose }) {
  const { products } = useStore();
  if (!open) return null;

  const deals = products
    .filter((p) => (p.tags || []).includes('deal'))
    .sort((a, b) => (b.discount || '').localeCompare(a.discount || ''))
    .slice(0, 3);

  const productId = (p) => p._id || p.id;

  return (
    <div
      className="absolute left-0 top-full w-full max-w-3xl z-50"
      onMouseLeave={onClose}
    >
      <div className="h-2 w-full" />
      <div className="bg-white border border-brand-border rounded-2xl shadow-2xl overflow-hidden">
        <div className="px-6 py-3 bg-linear-to-r from-brand-red to-brand-gold text-white flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-widest">
            Flash deals
          </span>
          <Link to="/deals" onClick={onClose} className="text-xs font-semibold hover:underline">
            View all deals →
          </Link>
        </div>

        <div className="p-5 grid grid-cols-3 gap-4">
          {deals.map((p) => (
            <Link
              key={productId(p)}
              to={`/products/${productId(p)}`}
              onClick={onClose}
              className="group rounded-xl border border-brand-border overflow-hidden hover:shadow-lg transition flex flex-col"
            >
              <div className="aspect-video bg-brand-ivory relative overflow-hidden">
                {p.image ? (
                  <img
                    src={p.image}
                    alt={p.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-xs font-mono text-brand-muted">
                    HP
                  </div>
                )}
              </div>
              <div className="p-3">
                <p className="text-sm font-bold text-brand-text truncate">{p.name}</p>
                <p className="text-xs text-brand-muted line-clamp-2 mt-1">{p.shortDesc}</p>
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-base font-extrabold text-brand-red">{p.price}</span>
                  {p.discount && (
                    <span className="text-xs font-bold text-brand-gold">{p.discount}</span>
                  )}
                </div>
              </div>
            </Link>
          ))}
          {deals.length === 0 && (
            <p className="col-span-3 text-sm text-brand-muted">No active flash deals.</p>
          )}
        </div>
      </div>
    </div>
  );
}