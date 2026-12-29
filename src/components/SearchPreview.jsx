import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

// Ignore les majuscules et les accents
const normalize = (value) =>
  String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();

export default function SearchPreview({ query, category, onSelect, onSeeAll }) {
  const { products, categories } = useStore();
  const search = normalize(query);
  if (!search) return null;

  const selected = categories.find((c) => c.name === category);
  const inCategory = (p) => {
    if (category === 'All Categories') return true;
    const value = p.category?.name || p.category?._id || p.category;
    return value === category || (!!value && value === (selected?._id || selected?.id));
  };

  const matches = (products || []).filter(
    (p) => inCategory(p) && normalize(p.name).includes(search)
  );

  return (
    <div
      // Garde la liste ouverte pendant le clic
      onMouseDown={(e) => e.preventDefault()}
      className="absolute left-0 right-0 top-full mt-2 z-60 rounded-2xl border border-brand-border bg-white text-brand-text shadow-2xl overflow-hidden"
    >
      {matches.length === 0 ? (
        <p className="p-4 text-sm text-brand-muted">No products found.</p>
      ) : (
        <>
          <ul className="max-h-[50vh] overflow-y-auto overscroll-contain">
            {matches.slice(0, 8).map((p) => {
              const id = p._id || p.id;
              return (
                <li key={id}>
                  <Link
                    to={`/products/${id}`}
                    onClick={onSelect}
                    className="flex items-center gap-3 px-4 py-2 hover:bg-brand-ivory transition"
                  >
                    <div className="w-12 h-12 shrink-0 rounded-lg bg-brand-ivory border border-brand-border overflow-hidden">
                      {p.image && (
                        <img src={p.image} alt="" className="w-full h-full object-cover" />
                      )}
                    </div>
                    <span className="flex-1 min-w-0 truncate text-sm font-semibold">{p.name}</span>
                    <span className="shrink-0 text-sm font-extrabold text-brand-red">€{p.price}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <button
            onClick={onSeeAll}
            className="w-full border-t border-brand-border py-3 text-sm font-semibold hover:text-brand-red"
          >
            See all results
          </button>
        </>
      )}
    </div>
  );
}