import { useMemo, useState, useEffect, useRef } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import ProductCard from './ProductCard';

const TAGS = [
  { id: 'all', label: 'All' },
  { id: 'best-seller', label: 'Best Sellers' },
  { id: 'new', label: 'New Arrivals' },
  { id: 'deal', label: 'Deals' },
  { id: 'favorite', label: 'Favorites' },
  { id: 'top-rated', label: 'Top Rated' },
];

// --- Mini carte pour les slides par catégorie ---
function MiniProductCard({ product }) {
  const id = product._id || product.id;
  return (
    <Link
      to={`/products/${id}`}
      className="group snap-start shrink-0 w-36 sm:w-44 bg-white rounded-xl sm:rounded-2xl border border-brand-border overflow-hidden hover:shadow-lg transition flex flex-col"
    >
      <div className="aspect-square bg-brand-ivory flex items-center justify-center p-2 sm:p-4 overflow-hidden">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <span className="text-[9px] sm:text-xs font-mono uppercase tracking-widest text-brand-muted">
            Poly Pept
          </span>
        )}
      </div>
      <div className="p-2 sm:p-3 flex flex-col flex-1">
        <p className="text-[9px] sm:text-[10px] uppercase tracking-widest text-brand-muted truncate">
          {product.category}
        </p>
        <h4 className="mt-0.5 text-xs sm:text-sm font-bold text-brand-text group-hover:text-brand-red transition line-clamp-2">
          {product.name}
        </h4>
        <div className="mt-auto pt-2 flex items-center justify-between gap-1">
          <span className="text-xs sm:text-sm font-extrabold text-brand-text truncate">
            {product.price}
          </span>
          <span className="text-[9px] sm:text-[10px] font-semibold text-brand-red whitespace-nowrap">
            View →
          </span>
        </div>
      </div>
    </Link>
  );
}

// --- Slider horizontal par catégorie ---
function CategorySlider({ category, products }) {
  const scrollRef = useRef(null);

  const scrollBy = (dir) => {
    if (!scrollRef.current) return;
    const amount = dir === 'left' ? -300 : 300;
    scrollRef.current.scrollBy({ left: amount, behavior: 'smooth' });
  };

  return (
    <div className="bg-white rounded-2xl border border-brand-border p-4 sm:p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg sm:text-xl font-extrabold text-brand-text">{category}</h3>
          <p className="text-xs text-brand-muted">
            {products.length} product{products.length > 1 ? 's' : ''}
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => scrollBy('left')}
            aria-label="Scroll left"
            className="w-8 h-8 rounded-full border border-brand-border flex items-center justify-center text-brand-text hover:bg-brand-ivory transition"
          >
            ‹
          </button>
          <button
            onClick={() => scrollBy('right')}
            aria-label="Scroll right"
            className="w-8 h-8 rounded-full border border-brand-border flex items-center justify-center text-brand-text hover:bg-brand-ivory transition"
          >
            ›
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="flex gap-3 sm:gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-2"
        style={{ scrollbarWidth: 'none' }}
      >
        {products.map((p) => (
          <MiniProductCard key={p._id || p.id} product={p} />
        ))}
      </div>
    </div>
  );
}

export default function Shop() {
  const { products, categories, loading } = useStore();
  const [searchParams, setSearchParams] = useSearchParams();

  const [category, setCategory] = useState('All');
  const [tag, setTag] = useState('all');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [maxPrice, setMaxPrice] = useState(200);
  const [minPurity, setMinPurity] = useState(0);
  const [minRating, setMinRating] = useState(0);
  const [view, setView] = useState('grid');
  const [mobileFilters, setMobileFilters] = useState(false);

  const categoryNames = ['All', ...categories.map((c) => c.name)];

  useEffect(() => {
    const tagParam = searchParams.get('tag');
    const searchParam = searchParams.get('search');
    const categoryParam = searchParams.get('category');

    if (tagParam) setTag(tagParam);
    if (searchParam !== null) setSearch(searchParam);
    if (categoryParam && categoryParam !== 'All Categories') {
      setCategory(categoryParam);
    } else if (!categoryParam) {
      setCategory('All');
    }
  }, [searchParams]);

  const updateParams = (updates) => {
    const params = new URLSearchParams(searchParams);
    Object.entries(updates).forEach(([key, value]) => {
      if (!value || value === 'All' || value === 'all' || value === '') {
        params.delete(key);
      } else {
        params.set(key, value);
      }
    });
    setSearchParams(params);
  };

  const handleCategoryChange = (c) => {
    setCategory(c);
    updateParams({ category: c === 'All' ? null : c });
  };

  const handleTagChange = (t) => {
    setTag(t);
    updateParams({ tag: t === 'all' ? null : t });
  };

  const handleSearchChange = (value) => setSearch(value);

  const applySearchToUrl = () => {
    updateParams({ search: search.trim() || null });
  };

  const resetFilters = () => {
    setCategory('All');
    setTag('all');
    setSearch('');
    setSortBy('featured');
    setMaxPrice(200);
    setMinPurity(0);
    setMinRating(0);
    setSearchParams(new URLSearchParams());
  };

  const productId = (p) => p._id || p.id;

  const filtered = useMemo(() => {
    let list = [...products];

    if (category !== 'All') list = list.filter((p) => p.category === category);
    if (tag !== 'all') list = list.filter((p) => (p.tags || []).includes(tag));
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (p) =>
          p.name?.toLowerCase().includes(q) ||
          p.category?.toLowerCase().includes(q) ||
          p.shortDesc?.toLowerCase().includes(q)
      );
    }
    list = list.filter((p) => parseFloat(String(p.price).replace('€', '')) <= maxPrice);
    list = list.filter((p) => parseFloat(String(p.purity)) >= minPurity);
    list = list.filter((p) => (p.rating || 0) >= minRating);

    switch (sortBy) {
      case 'price-asc':
        list.sort((a, b) => parseFloat(a.price.replace('€', '')) - parseFloat(b.price.replace('€', '')));
        break;
      case 'price-desc':
        list.sort((a, b) => parseFloat(b.price.replace('€', '')) - parseFloat(a.price.replace('€', '')));
        break;
      case 'purity':
        list.sort((a, b) => parseFloat(b.purity) - parseFloat(a.purity));
        break;
      case 'rating':
        list.sort((a, b) => b.rating - a.rating);
        break;
      default:
        break;
    }
    return list;
  }, [products, category, tag, search, sortBy, maxPrice, minPurity, minRating]);

  const renderCard = (p) => <ProductCard key={productId(p)} product={p} />;

  const activeCategory = category !== 'All' ? category : null;
  const activeTag = tag !== 'all' ? TAGS.find((t) => t.id === tag)?.label : null;

  // Regrouper les produits par catégorie pour les slides
  const productsByCategory = useMemo(() => {
    const map = {};
    products.forEach((p) => {
      if (!p.category) return;
      if (!map[p.category]) map[p.category] = [];
      map[p.category].push(p);
    });
    return map;
  }, [products]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-brand-ivory">
        <p className="text-brand-muted">Loading products…</p>
      </div>
    );
  }

  const FiltersPanel = () => (
    <div className="space-y-8">
      <div>
        <h4 className="text-xs font-semibold uppercase tracking-widest text-brand-muted mb-3">Search</h4>
        <div className="flex gap-2">
          <input
            type="text"
            value={search}
            onChange={(e) => handleSearchChange(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') applySearchToUrl(); }}
            placeholder="Search peptides..."
            className="flex-1 px-4 py-2.5 rounded-xl border border-brand-border bg-white text-sm outline-none focus:border-brand-green transition"
          />
          <button
            onClick={applySearchToUrl}
            className="px-3 py-2.5 rounded-xl bg-brand-text text-white text-xs font-semibold hover:bg-brand-red transition"
          >
            Go
          </button>
        </div>
      </div>

      <div>
        <h4 className="text-xs font-semibold uppercase tracking-widest text-brand-muted mb-3">Category</h4>
        <ul className="space-y-1.5">
          {categoryNames.map((c) => (
            <li key={c}>
              <button
                onClick={() => handleCategoryChange(c)}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm transition ${
                  category === c
                    ? 'bg-brand-text text-white font-semibold'
                    : 'text-brand-text hover:bg-brand-ivory'
                }`}
              >
                {c}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h4 className="text-xs font-semibold uppercase tracking-widest text-brand-muted mb-3">Collections</h4>
        <div className="flex flex-wrap gap-2">
          {TAGS.map((t) => (
            <button
              key={t.id}
              onClick={() => handleTagChange(t.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition ${
                tag === t.id
                  ? 'bg-brand-text text-white border-brand-text'
                  : 'border-brand-border text-brand-text hover:border-brand-gold'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h4 className="text-xs font-semibold uppercase tracking-widest text-brand-muted mb-3">
          Max price: €{maxPrice}
        </h4>
        <input
          type="range"
          min="50"
          max="200"
          step="5"
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-brand-red"
        />
      </div>

      <div>
        <h4 className="text-xs font-semibold uppercase tracking-widest text-brand-muted mb-3">
          Min purity: {minPurity}%
        </h4>
        <input
          type="range"
          min="0"
          max="99.9"
          step="0.1"
          value={minPurity}
          onChange={(e) => setMinPurity(Number(e.target.value))}
          className="w-full accent-brand-green"
        />
      </div>

      <div>
        <h4 className="text-xs font-semibold uppercase tracking-widest text-brand-muted mb-3">Minimum rating</h4>
        <div className="flex gap-2">
          {[0, 4, 4.5, 4.8].map((r) => (
            <button
              key={r}
              onClick={() => setMinRating(r)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition ${
                minRating === r
                  ? 'bg-brand-gold text-white border-brand-gold'
                  : 'border-brand-border text-brand-text hover:border-brand-gold'
              }`}
            >
              {r === 0 ? 'All' : `${r}★+`}
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={resetFilters}
        className="w-full py-2.5 rounded-full border border-brand-border text-sm font-semibold text-brand-text hover:border-brand-red hover:text-brand-red transition"
      >
        Reset filters
      </button>
    </div>
  );

  return (
    <div className="bg-brand-ivory min-h-screen">
      <section className="bg-white border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-6 py-10">
          <nav className="text-xs uppercase tracking-widest text-brand-muted flex items-center gap-2 mb-4">
            <Link to="/" className="hover:text-brand-text transition">Home</Link>
            <span>/</span>
            <Link to="/products" className="hover:text-brand-text transition">Shop</Link>
            {activeCategory && (
              <>
                <span>/</span>
                <span className="text-brand-text font-semibold">{activeCategory}</span>
              </>
            )}
          </nav>

          <h1 className="text-4xl md:text-5xl font-extrabold text-brand-text tracking-tight">
            {activeCategory ? activeCategory : 'The Poly Pept Collection'}
          </h1>

          {activeCategory ? (
            <p className="mt-3 text-brand-muted max-w-2xl">
              Showing all products in <span className="font-semibold text-brand-text">{activeCategory}</span> — refine with filters below.
            </p>
          ) : (
            <p className="mt-3 text-brand-muted max-w-2xl">
              Research-grade peptides, verified by independent laboratories, delivered with full analytical documentation.
            </p>
          )}

          {activeTag && (
            <div className="mt-4 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-ivory border border-brand-border text-xs font-semibold text-brand-text">
              <span>Collection: {activeTag}</span>
              <button onClick={() => handleTagChange('all')} className="text-brand-muted hover:text-brand-red">×</button>
            </div>
          )}
        </div>
      </section>

      <section className="border-b border-brand-border bg-white">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-brand-muted">
            <span className="font-semibold text-brand-text">{filtered.length}</span> product{filtered.length > 1 ? 's' : ''} found
          </p>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileFilters(true)}
              className="lg:hidden px-4 py-2 rounded-full border border-brand-border text-sm font-semibold"
            >
              Filters
            </button>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 rounded-full border border-brand-border bg-white text-sm font-medium outline-none focus:border-brand-green"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="purity">Highest Purity</option>
              <option value="rating">Top Rated</option>
            </select>

            <div className="hidden sm:flex border border-brand-border rounded-full overflow-hidden">
              <button
                onClick={() => setView('grid')}
                className={`px-4 py-2 text-xs font-semibold ${view === 'grid' ? 'bg-brand-text text-white' : 'bg-white text-brand-text'}`}
              >
                Grid
              </button>
              <button
                onClick={() => setView('list')}
                className={`px-4 py-2 text-xs font-semibold ${view === 'list' ? 'bg-brand-text text-white' : 'bg-white text-brand-text'}`}
              >
                List
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid lg:grid-cols-12 gap-10">
          <aside className="hidden lg:block lg:col-span-3">
            <div className="sticky top-28 bg-white rounded-2xl border border-brand-border p-6">
              <FiltersPanel />
            </div>
          </aside>

          <div className="lg:col-span-9">
            {filtered.length === 0 ? (
              <div className="text-center py-24">
                <h3 className="text-xl font-bold text-brand-text mb-2">No products match your filters</h3>
                <p className="text-sm text-brand-muted mb-6">Try adjusting your search or resetting the filters.</p>
                <button
                  onClick={resetFilters}
                  className="px-6 py-3 rounded-full bg-brand-text text-white text-sm font-semibold hover:bg-brand-red transition"
                >
                  Reset filters
                </button>
              </div>
            ) : view === 'grid' ? (
              <div className="grid grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-6">
                {filtered.map(renderCard)}
              </div>
            ) : (
              <div className="space-y-4">
                {filtered.map((p) => (
                  <div
                    key={productId(p)}
                    className="bg-white rounded-2xl border border-brand-border p-4 flex flex-col md:flex-row items-start md:items-center gap-4 hover:shadow-lg transition"
                  >
                    <div className="w-24 h-24 rounded-xl bg-brand-ivory border border-brand-border flex items-center justify-center shrink-0 overflow-hidden">
                      {p.image ? (
                        <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                      ) : (
                        <span className="text-xs font-mono text-brand-muted">Poly Pept</span>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs uppercase tracking-widest text-brand-muted">{p.category}</p>
                      <Link to={`/products/${productId(p)}`}>
                        <h3 className="text-lg font-bold text-brand-text hover:text-brand-red transition">{p.name}</h3>
                      </Link>
                      <p className="text-xs text-brand-muted mt-1 line-clamp-2">{p.shortDesc}</p>
                    </div>
                    <div className="flex items-center gap-4 shrink-0">
                      <div className="text-right">
                        <p className="text-base font-extrabold text-brand-text">{p.price}</p>
                        <p className="text-xs text-brand-muted">★ {p.rating} ({p.reviews})</p>
                      </div>
                      <Link
                        to={`/products/${productId(p)}`}
                        className="px-4 py-2 rounded-full border border-brand-border text-xs font-semibold hover:border-brand-gold transition"
                      >
                        Details
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* --- Slides par catégorie --- */}
      <section className="max-w-7xl mx-auto px-6 pb-16 space-y-6">
        {Object.entries(productsByCategory)
          .filter(([, list]) => list.length > 1)
          .map(([cat, list]) => (
            <CategorySlider key={cat} category={cat} products={list} />
          ))}
      </section>

      {mobileFilters && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setMobileFilters(false)} />
          <div className="absolute right-0 top-0 bottom-0 w-80 max-w-[85vw] bg-white p-6 overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-brand-text">Filters</h3>
              <button onClick={() => setMobileFilters(false)} className="text-brand-muted text-xl">×</button>
            </div>
            <FiltersPanel />
            <button
              onClick={() => setMobileFilters(false)}
              className="mt-6 w-full py-3 rounded-full bg-brand-text text-white font-semibold text-sm"
            >
              Show {filtered.length} results
            </button>
          </div>
        </div>
      )}
    </div>
  );
}