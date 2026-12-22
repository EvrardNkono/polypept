import { Link } from 'react-router-dom';
import { useState } from 'react';
import { useNotification } from '../context/NotificationContext';
import { useStore } from '../context/StoreContext';

export default function FavoriteCard({ product }) {
  const { notify } = useNotification();
  const { likeProduct } = useStore();
  const [liked, setLiked] = useState(true);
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

  const addToCart = () => {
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
    notify(`💎 ${product.name} added to cart`, 'info', product);
  };

  return (
    <article className="group shrink-0 snap-start w-72 rounded-2xl border-2 border-brand-gold/40 bg-white p-5 flex flex-col hover:shadow-2xl hover:border-brand-gold transition-all duration-300 relative overflow-hidden">
      <div className="absolute -top-10 -right-10 w-28 h-28 bg-brand-gold/10 rounded-full pointer-events-none" />

      <div className="relative flex items-center justify-between mb-3">
        <span className="text-xs font-bold uppercase tracking-widest text-brand-gold">
          Customer Favorite
        </span>
        <button
          onClick={handleLike}
          aria-label="Like"
          className={`flex items-center gap-1 text-xs font-semibold transition ${liked ? 'text-brand-gold' : 'text-brand-muted hover:text-brand-gold'}`}
        >
          <svg className="w-4 h-4" fill={liked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
          </svg>
          {likes}
        </button>
      </div>

      <Link
        to={`/products/${id}`}
        className="aspect-square rounded-xl bg-brand-ivory flex items-center justify-center mb-4 relative overflow-hidden"
      >
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <>
            <div className="w-20 h-20 rounded-full bg-brand-gold/20 blur-xl" />
            <span className="relative text-xs font-mono uppercase tracking-widest text-brand-muted">
              Poly Pept
            </span>
          </>
        )}
      </Link>

      <p className="text-xs uppercase tracking-widest text-brand-muted">{product.category}</p>
      <Link to={`/products/${id}`}>
        <h3 className="mt-0.5 text-base font-bold text-brand-text group-hover:text-brand-gold transition line-clamp-2">
          {product.name}
        </h3>
      </Link>

      <div className="mt-2 flex items-center gap-1.5">
        <div className="flex text-brand-gold text-xs">
          {'★'.repeat(Math.round(product.rating))}
          {'☆'.repeat(5 - Math.round(product.rating))}
        </div>
        <span className="text-xs text-brand-muted">({product.reviews})</span>
      </div>

      <div className="mt-4 pt-3 border-t border-brand-gold/20 flex items-center justify-between">
        <span className="text-base font-extrabold text-brand-text">$ {product.price}
</span>
        <div className="flex gap-2">
          <button
            onClick={addToCart}
            className="px-3 py-1.5 rounded-full border border-brand-border text-brand-text text-xs font-bold uppercase tracking-wider hover:border-brand-gold transition"
          >
            Add
          </button>
          <button
            onClick={handleLike}
            className="px-3 py-1.5 rounded-full bg-brand-gold text-white text-xs font-bold uppercase tracking-wider hover:opacity-90 transition"
          >
            {liked ? 'Liked' : 'Favorite'}
          </button>
        </div>
      </div>
    </article>
  );
}