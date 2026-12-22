import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useNotification } from '../context/NotificationContext';
import { useStore } from '../context/StoreContext';

export default function DealCard({ product }) {
  const { notify } = useNotification();
  const { likeProduct } = useStore();
  const [liked, setLiked] = useState(false);
  const [likes, setLikes] = useState(product.likes ?? product.reviews ?? 0);
  const [timeLeft, setTimeLeft] = useState({ h: 14, m: 32, s: 0 });

  const id = product._id || product.id;

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.s > 0) return { ...prev, s: prev.s - 1 };
        if (prev.m > 0) return { ...prev, m: prev.m - 1, s: 59 };
        if (prev.h > 0) return { ...prev, h: prev.h - 1, m: 59, s: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const pad = (n) => String(n).padStart(2, '0');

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
    notify(`⚡ Flash deal: ${product.name} added to cart`, 'sale', product);
  };

  return (
    <article className="group shrink-0 snap-start w-72 rounded-2xl bg-white border border-brand-border overflow-hidden hover:shadow-2xl transition-all duration-300 flex flex-col relative">
      <div className="absolute top-0 right-0 w-40 h-40 bg-brand-red/10 rounded-bl-full pointer-events-none" />

      <div className="relative p-5 flex-1">
        <div className="flex items-start justify-between">
          <span className="text-2xl font-extrabold text-brand-red">$ {product.price}
</span>
          {product.discount && (
            <span className="text-xs font-bold bg-brand-red text-white px-2 py-1 rounded-full">
              {product.discount}
            </span>
          )}
        </div>

        <Link
          to={`/products/${id}`}
          className="aspect-square rounded-xl bg-brand-ivory flex items-center justify-center my-4 relative overflow-hidden"
        >
          {product.image ? (
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <>
              <div className="w-24 h-24 rounded-full bg-brand-red/15 blur-xl" />
              <span className="relative text-xs font-mono uppercase tracking-widest text-brand-muted">
                Poly Pept
              </span>
            </>
          )}
        </Link>

        <div className="flex items-center justify-between">
          <p className="text-xs uppercase tracking-widest text-brand-muted">{product.category}</p>
          <button
            onClick={handleLike}
            aria-label="Like"
            className={`flex items-center gap-1 text-xs font-semibold transition ${liked ? 'text-brand-red' : 'text-brand-muted hover:text-brand-red'}`}
          >
            <svg className="w-4 h-4" fill={liked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
            </svg>
            {likes}
          </button>
        </div>

        <Link to={`/products/${id}`}>
          <h3 className="text-base font-bold text-brand-text group-hover:text-brand-red transition line-clamp-1">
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

        <div className="mt-3 flex items-center justify-between text-xs">
          <span className="text-brand-muted">Ends in</span>
          <span className="font-mono font-bold text-brand-red">
            {pad(timeLeft.h)}:{pad(timeLeft.m)}:{pad(timeLeft.s)}
          </span>
        </div>
      </div>

      <div className="px-5 pb-5">
        <button
          onClick={addToCart}
          className="w-full py-2.5 rounded-full bg-brand-red text-white text-xs font-bold uppercase tracking-wider hover:bg-brand-text transition"
        >
          Add to cart
        </button>
      </div>
    </article>
  );
}