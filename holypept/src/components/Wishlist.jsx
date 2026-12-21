import { Link } from 'react-router-dom';
import { products } from '../data/products';
import FavoriteCard from './FavoriteCard';

export default function Wishlist() {
  const favorites = products.filter((p) => p.tags.includes('favorite'));

  return (
    <div className="bg-brand-ivory min-h-screen">
      <section className="bg-white border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <nav className="text-xs uppercase tracking-widest text-brand-muted flex items-center gap-2 mb-4">
            <Link to="/" className="hover:text-brand-text transition">Home</Link>
            <span>/</span>
            <span className="text-brand-text font-semibold">Wishlist</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-extrabold text-brand-text tracking-tight">
            Your Wishlist
          </h1>
          <p className="mt-4 text-brand-muted max-w-2xl">
            Products you have saved for later.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16">
        {favorites.length === 0 ? (
          <div className="text-center py-24">
            <p className="text-brand-muted mb-6">Your wishlist is empty.</p>
            <Link to="/products" className="inline-block px-8 py-4 rounded-full bg-brand-text text-white font-semibold hover:bg-brand-red transition shadow-lg">
              Browse products
            </Link>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {favorites.map((p) => (
              <FavoriteCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}