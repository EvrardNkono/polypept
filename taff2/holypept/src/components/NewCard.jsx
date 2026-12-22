import { Link } from 'react-router-dom';
import { useState } from 'react';
import { useNotification } from '../context/NotificationContext';

export default function NewCard({ product }) {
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
    <article className="group shrink-0 snap-start w-80 rounded-2xl overflow-hidden border border-brand-border bg-white flex hover:shadow-2xl transition-all duration-300">
      <Link
        to={`/products/${product.id}`}
        className="w-2/5 bg-brand-ivory flex items-center justify-center p-4 relative"
      >
        <div className="w-16 h-16 rounded-full bg-linear-to-br from-brand-green/20 to-brand-gold/20 blur-lg" />
        <span className="relative text-xs font-mono uppercase tracking-widest text-brand-muted rotate--90deg whitespace-nowrap">
          NEW
        </span>
      </Link>

      <div className="flex-1 bg-brand-green/10 p-4 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-green">
              New Arrival
            </span>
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
            <h3 className="mt-2 text-base font-bold text-brand-text group-hover:text-brand-green transition line-clamp-2">
              {product.name}
            </h3>
          </Link>
          <p className="mt-1 text-xs text-brand-muted line-clamp-2">{product.shortDesc}</p>
        </div>

        <div className="mt-2 flex items-center gap-1.5">
          <div className="flex text-brand-gold text-xs">
            {'★'.repeat(Math.round(product.rating))}
            {'☆'.repeat(5 - Math.round(product.rating))}
          </div>
          <span className="text-xs text-brand-muted">({product.reviews})</span>
        </div>

        <div className="mt-3 flex items-center justify-between">
          <span className="text-lg font-extrabold text-brand-text">$ {product.price}
</span>
          <button
            onClick={() => notify(`✨ ${product.name} added to cart`, 'info', product)}
            className="px-3 py-1.5 rounded-full bg-white text-brand-green text-xs font-bold uppercase tracking-wider border border-brand-green/30 hover:bg-brand-green hover:text-white transition"
          >
            Add
          </button>
        </div>
      </div>
    </article>
  );
}