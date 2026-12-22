import { Link } from 'react-router-dom';
import { useState } from 'react';
import { useNotification } from '../context/NotificationContext';

export default function ProductCard({ product }) {
  const { notify } = useNotification();
  const [liked, setLiked] = useState(false);
  const [likes, setLikes] = useState(product.reviews || 0);

  const handleLike = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setLiked(!liked);
    setLikes(liked ? likes - 1 : likes + 1);
    notify(liked ? `Removed from favorites` : `Added ${product.name} to favorites`, 'info', product);
  };

  return (
    <article className="group shrink-0 snap-start w-72 bg-white rounded-2xl border border-brand-border overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col">
      <Link
        to={`/products/${product.id}`}
        className="relative aspect-square bg-brand-ivory flex items-center justify-center p-8"
      >
        <div className="w-24 h-24 rounded-full bg-linear-to-br from-brand-red/10 to-brand-green/10 blur-xl" />
        <span className="relative text-xs font-mono uppercase tracking-widest text-brand-muted">
          Poly Pept
        </span>
        {product.badge && (
          <span className={`absolute top-3 left-3 text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${product.badgeColor}`}>
            {product.badge}
          </span>
        )}
      </Link>

      <div className="p-5 flex flex-col flex-1">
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

        <Link to={`/products/${product.id}`}>
          <h3 className="mt-1 text-base font-bold text-brand-text group-hover:text-brand-red transition line-clamp-1">
            {product.name}
          </h3>
        </Link>

        <div className="mt-2 flex items-center gap-1.5">
          <div className="flex text-brand-gold text-xs">
            {'★'.repeat(Math.round(product.rating))}
            {'☆'.repeat(5 - Math.round(product.rating))}
          </div>
          <span className="text-xs font-semibold text-brand-text">{product.rating}</span>
          <span className="text-xs text-brand-muted">({product.reviews})</span>
        </div>

        <div className="mt-4 pt-3 border-t border-brand-border flex items-center justify-between">
          <span className="text-base font-extrabold text-brand-text">$ {product.price}
</span>
          <button
            onClick={() => notify(`🛒 ${product.name} added to cart`, 'sale', product)}
            className="text-xs font-semibold text-brand-red hover:underline"
          >
            Add to cart
          </button>
        </div>
      </div>
    </article>
  );
}