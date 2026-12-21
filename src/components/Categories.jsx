import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

export default function Categories() {
  const { products, categories, loading } = useStore();
  const [hovered, setHovered] = useState(null);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-brand-ivory">
        <p className="text-brand-muted">Loading categories…</p>
      </div>
    );
  }

  return (
    <div className="bg-brand-ivory min-h-screen">
      <section className="bg-white border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <nav className="text-xs uppercase tracking-widest text-brand-muted flex items-center gap-2 mb-4">
            <Link to="/" className="hover:text-brand-text transition">Home</Link>
            <span>/</span>
            <span className="text-brand-text font-semibold">Categories</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-extrabold text-brand-text tracking-tight">
            Explore by Category
          </h1>
          <p className="mt-4 text-brand-muted max-w-2xl">
            Hover a category to preview sub-collections, click to browse all products.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat) => {
            const count = products.filter((p) => p.category === cat.name).length;

            const subcategories = cat.subcategories?.length
              ? cat.subcategories
              : ['Peptides', 'Stacks', 'Specials'];

            return (
              <Link
                key={cat._id || cat.id || cat.name}
                to={`/products?category=${encodeURIComponent(cat.name)}`}
                onMouseEnter={() => setHovered(cat.name)}
                onMouseLeave={() => setHovered(null)}
                className="group relative rounded-2xl border border-brand-border bg-white overflow-hidden hover:shadow-2xl hover:border-brand-gold/50 transition-all duration-300"
              >
                <div className="aspect-video bg-brand-ivory relative overflow-hidden">
                  {cat.image ? (
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      onError={(e) => { e.target.style.display = 'none'; }}
                    />
                  ) : null}
                  <div className="absolute inset-0 bg-linear-to-t from-black/50 to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between">
                    <h2 className="text-lg font-bold text-white">{cat.name}</h2>
                    <span className="text-xs font-mono text-white/90">{count} products</span>
                  </div>
                </div>

                <div className="p-5 relative">
                  <p className="text-xs text-brand-muted leading-relaxed">
                    {cat.desc || 'Explore research-grade compounds in this category.'}
                  </p>

                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      hovered === cat.name ? 'max-h-40 opacity-100 mt-4' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <div className="flex flex-wrap gap-2">
                      {subcategories.map((sub) => (
                        <span
                          key={sub}
                          className="px-2.5 py-1 rounded-full text-xs font-semibold bg-brand-ivory border border-brand-border text-brand-text"
                        >
                          {sub}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}