import { Link } from 'react-router-dom';
import { useState } from 'react';
import { useNotification } from '../context/NotificationContext';
import { useStore } from '../context/StoreContext';

export default function ProductCard({ product }) {
  const { notify } = useNotification();
  const { likeProduct } = useStore();
  const [liked, setLiked] = useState(false);
  const [likes, setLikes] = useState(product.likes ?? product.reviews ?? 0);

  const id = product._id || product.id;

  const handleLike = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const nextLiked = !liked;
    setLiked(nextLiked);
    setLikes(nextLiked ? likes + 1 : likes - 1);
    likeProduct(id);

    try {
      const saved = JSON.parse(localStorage.getItem('hp_wishlist') || '[]');
      const without = saved.filter((x) => x !== id);
      const next = nextLiked ? [...without, id] : without;
      localStorage.setItem('hp_wishlist', JSON.stringify(next));
      window.dispatchEvent(new Event('wishlist-updated'));
    } catch {
      // ignore
    }

    notify(
      nextLiked ? `Added ${product.name} to favorites` : 'Removed from favorites',
      'info',
      product
    );
  };

  const addToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      const saved = JSON.parse(localStorage.getItem('hp_cart') || '[]');
      const existing = saved.find((i) => i.id === id);
      if (existing) {
        existing.qty += 1;
      } else {
        saved.push({
          id,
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

  return (
    <article className="group w-full bg-white rounded-xl sm:rounded-2xl border border-brand-border overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col">
      <Link
        to={`/products/${id}`}
        className="relative aspect-square bg-brand-ivory flex items-center justify-center p-2 sm:p-6"
      >
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <>
            <div className="w-12 h-12 sm:w-20 sm:h-20 rounded-full bg-linear-to-br from-brand-red/10 to-brand-green/10 blur-xl" />
            <span className="relative text-[9px] sm:text-xs font-mono uppercase tracking-widest text-brand-muted">
              Poly Pept
            </span>
          </>
        )}
        {product.badge && (
          <span className={`absolute top-1.5 left-1.5 sm:top-3 sm:left-3 text-[9px] sm:text-xs font-bold uppercase tracking-wider px-1.5 sm:px-2.5 py-0.5 sm:py-1 rounded-full ${product.badgeColor}`}>
            {product.badge}
          </span>
        )}
      </Link>

      <div className="p-2.5 sm:p-5 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-1">
          <p className="text-[9px] sm:text-xs uppercase tracking-widest text-brand-muted truncate">
            {product.category}
          </p>
          <button
            onClick={handleLike}
            aria-label="Like"
            className={`flex items-center gap-0.5 sm:gap-1 text-[9px] sm:text-xs font-semibold transition shrink-0 ${liked ? 'text-brand-red' : 'text-brand-muted hover:text-brand-red'}`}
          >
            <svg className="w-3 h-3 sm:w-4 sm:h-4" fill={liked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
            </svg>
            {likes}
          </button>
        </div>

        <Link to={`/products/${id}`}>
          <h3 className="mt-1 text-xs sm:text-base font-bold text-brand-text group-hover:text-brand-red transition line-clamp-2">
            {product.name}
          </h3>
        </Link>

        <div className="mt-1 sm:mt-2 flex items-center gap-1 sm:gap-1.5">
          <div className="flex text-brand-gold text-[9px] sm:text-xs">
            {'★'.repeat(Math.round(product.rating || 0))}
            {'☆'.repeat(5 - Math.round(product.rating || 0))}
          </div>
          <span className="text-[9px] sm:text-xs text-brand-muted hidden sm:inline">
            ({product.reviews})
          </span>
        </div>

        <div className="mt-auto pt-2 sm:pt-4 border-t border-brand-border flex items-center justify-between gap-1">
          <span className="text-xs sm:text-base font-extrabold text-brand-text truncate">
            $ $ {product.price}

          </span>
          <button
            onClick={addToCart}
            className="text-[9px] sm:text-xs font-semibold text-brand-red hover:underline whitespace-nowrap"
          >
            Add
          </button>
        </div>
      </div>
    </article>
  );
}