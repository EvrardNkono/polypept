import { useParams, Link } from 'react-router-dom';
import { useState, useRef } from 'react';
import { useNotification } from '../context/NotificationContext';
import { useStore } from '../context/StoreContext';

// --- Mini carte pour les slides "More in category" ---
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
            $ {product.price}

          </span>
          <span className="text-[9px] sm:text-[10px] font-semibold text-brand-red whitespace-nowrap">
            View →
          </span>
        </div>
      </div>
    </Link>
  );
}

// --- Slider horizontal ---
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
          <h3 className="text-lg sm:text-xl font-extrabold text-brand-text">
            More in {category}
          </h3>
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

export default function ProductDetail() {
  const { id } = useParams();
  const { notify } = useNotification();
  const { products, loading, likeProduct } = useStore();
  const [liked, setLiked] = useState(false);

  if (loading) {
    return (
      <section className="max-w-4xl mx-auto px-6 py-24 text-center">
        <p className="text-brand-muted">Loading product…</p>
      </section>
    );
  }

  const product = products.find((p) => p._id === id || p.id === id);

  if (!product) {
    return (
      <section className="max-w-4xl mx-auto px-6 py-24 text-center">
        <h1 className="text-3xl font-extrabold text-brand-text mb-4">Product not found</h1>
        <Link to="/products" className="text-brand-red font-semibold hover:underline">
          Back to collection
        </Link>
      </section>
    );
  }

  const productId = product._id || product.id;

  // Produits de la même catégorie (exclure le produit courant)
  const relatedProducts = products.filter(
    (p) =>
      p.category === product.category &&
      (p._id || p.id) !== productId
  );

  const addToCart = () => {
    try {
      const saved = JSON.parse(localStorage.getItem('hp_cart') || '[]');
      const existing = saved.find((i) => i.id === productId);
      if (existing) {
        existing.qty += 1;
      } else {
        saved.push({
          id: productId,
          name: product.name,
          price: product.price,
          qty: 1,
          purity: product.purity,
        });
      }
      localStorage.setItem('hp_cart', JSON.stringify(saved));
      window.dispatchEvent(new Event('cart-updated'));
    } catch {
      // ignore
    }
    notify(`🛒 ${product.name} added to cart`, 'sale', product);
  };

  const addToWishlist = () => {
    const nextLiked = !liked;
    setLiked(nextLiked);
    likeProduct(productId);

    try {
      const saved = JSON.parse(localStorage.getItem('hp_wishlist') || '[]');
      const without = saved.filter((x) => x !== productId);
      const next = nextLiked ? [...without, productId] : without;
      localStorage.setItem('hp_wishlist', JSON.stringify(next));
      window.dispatchEvent(new Event('wishlist-updated'));
    } catch {
      // ignore
    }

    notify(
      nextLiked ? `💎 ${product.name} added to wishlist` : 'Removed from wishlist',
      'info',
      product
    );
  };

  return (
    <section className="bg-brand-ivory py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <nav className="text-xs uppercase tracking-wider text-brand-muted mb-8 flex items-center gap-2">
          <Link to="/" className="hover:text-brand-text transition">Home</Link>
          <span>/</span>
          <Link to="/products" className="hover:text-brand-text transition">Products</Link>
          <span>/</span>
          <span className="text-brand-text font-semibold">{product.name}</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="rounded-3xl border border-brand-border bg-white p-8 aspect-square flex items-center justify-center relative overflow-hidden shadow-xl">
            {product.image ? (
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <>
                <div className="w-32 h-32 rounded-full bg-linear-to-br from-brand-red/15 to-brand-green/15 blur-2xl" />
                <span className="relative text-sm font-mono uppercase tracking-widest text-brand-muted">
                  Poly Pept
                </span>
              </>
            )}
          </div>

          <div>
            {product.badge && (
              <span className={`inline-block text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${product.badgeColor}`}>
                {product.badge}
              </span>
            )}
            <p className="mt-4 text-xs uppercase tracking-wider text-brand-muted">
              {product.category}
            </p>
            <h1 className="text-4xl font-extrabold text-brand-text tracking-tight mt-1">
              {product.name}
            </h1>
            <div className="mt-4 flex items-baseline gap-3">
              <p className="text-lg font-extrabold text-brand-red">$ {product.price}
</p>
              {product.oldPrice && (
                <p className="text-sm text-brand-muted line-through">{product.oldPrice}</p>
              )}
              {product.discount && (
                <p className="text-xs font-bold text-brand-red">{product.discount}</p>
              )}
            </div>

            <div className="mt-3 flex items-center gap-2 text-sm text-brand-muted">
              <span className="text-brand-gold">★ {product.rating}</span>
              <span>({product.reviews} reviews)</span>
              <span>•</span>
              <span className="font-mono text-brand-green">{product.purity} purity</span>
            </div>

            <p className="mt-6 text-brand-muted leading-relaxed">
              {product.description}
            </p>

            <ul className="mt-6 space-y-2">
              {(product.highlights || []).map((h, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-brand-text">
                  <span className="mt-1 w-4 h-4 rounded-full bg-brand-green/15 text-brand-green flex items-center justify-center text-xs font-bold shrink-0">
                    ✓
                  </span>
                  {h}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                onClick={addToCart}
                className="px-8 py-4 rounded-full bg-brand-text text-white font-semibold hover:bg-brand-red transition shadow-lg"
              >
                Add to cart
              </button>
              <button
                onClick={addToWishlist}
                className="px-8 py-4 rounded-full border border-brand-border bg-white font-semibold text-brand-text hover:border-brand-gold transition"
              >
                {liked ? 'Remove from wishlist' : 'Add to wishlist'}
              </button>
            </div>

            <div className="mt-10 rounded-2xl border border-brand-border bg-white p-6">
              <h3 className="text-sm uppercase tracking-widest text-brand-muted mb-4">
                Technical Specifications
              </h3>
              <div className="grid sm:grid-cols-2 gap-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-brand-muted">Molecular Weight</span>
                  <span className="font-semibold text-brand-text">{product.specs?.molecularWeight}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-brand-muted">Purity</span>
                  <span className="font-semibold text-brand-green">{product.specs?.purity}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-brand-muted">Form</span>
                  <span className="font-semibold text-brand-text">{product.specs?.form}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-brand-muted">Sterility</span>
                  <span className="font-semibold text-brand-text">{product.specs?.sterility}</span>
                </div>
                <div className="flex justify-between sm:col-span-2">
                  <span className="text-brand-muted">Storage</span>
                  <span className="font-semibold text-brand-text">{product.specs?.storage}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* --- Related products in same category --- */}
        {relatedProducts.length > 0 && (
          <div className="mt-16">
            <CategorySlider category={product.category} products={relatedProducts} />
          </div>
        )}
      </div>
    </section>
  );
}