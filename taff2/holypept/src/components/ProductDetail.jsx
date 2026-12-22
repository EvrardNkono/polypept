import { useParams, Link } from 'react-router-dom';
import { getProductById } from '../data/products';
import { useNotification } from '../context/NotificationContext';

export default function ProductDetail() {
  const { id } = useParams();
  const { notify } = useNotification();
  const product = getProductById(id);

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

  return (
    <section className="bg-brand-ivory py-16 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Breadcrumb */}
        <nav className="text-xs uppercase tracking-wider text-brand-muted mb-8 flex items-center gap-2">
          <Link to="/" className="hover:text-brand-text transition">Home</Link>
          <span>/</span>
          <Link to="/products" className="hover:text-brand-text transition">Products</Link>
          <span>/</span>
          <span className="text-brand-text font-semibold">{product.name}</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Visual */}
          <div className="rounded-3xl border border-brand-border bg-white p-8 aspect-square flex items-center justify-center relative overflow-hidden shadow-xl">
            <div className="w-32 h-32 rounded-full bg-linear-to-br from-brand-red/15 to-brand-green/15 blur-2xl" />
            <span className="relative text-sm font-mono uppercase tracking-widest text-brand-muted">
              Poly Pept
            </span>
          </div>

          {/* Info */}
          <div>
            <span className={`inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${product.badgeColor}`}>
              {product.badge}
            </span>
            <p className="mt-4 text-xs uppercase tracking-wider text-brand-muted">
              {product.category}
            </p>
            <h1 className="text-4xl font-extrabold text-brand-text tracking-tight mt-1">
              {product.name}
            </h1>
            <p className="mt-4 text-lg font-extrabold text-brand-red">
              $ {product.price}

            </p>

            <p className="mt-6 text-brand-muted leading-relaxed">
              {product.description}
            </p>

            {/* Highlights */}
            <ul className="mt-6 space-y-2">
              {product.highlights.map((h, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-brand-text">
                  <span className="mt-1 w-4 h-4 rounded-full bg-brand-green/15 text-brand-green flex items-center justify-center text-[10px] font-bold shrink-0">
                    ✓
                  </span>
                  {h}
                </li>
              ))}
            </ul>

            {/* Actions */}
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                onClick={() => notify(`🛒 ${product.name} added to cart`, 'sale')}
                className="px-8 py-4 rounded-full bg-brand-text text-white font-semibold hover:bg-brand-red transition shadow-lg"
              >
                Add to cart
              </button>
              <button
                onClick={() => notify(`💎 ${product.name} added to wishlist`, 'info')}
                className="px-8 py-4 rounded-full border border-brand-border bg-white font-semibold text-brand-text hover:border-brand-gold transition"
              >
                Add to wishlist
              </button>
            </div>

            {/* Specs */}
            <div className="mt-10 rounded-2xl border border-brand-border bg-white p-6">
              <h3 className="text-sm uppercase tracking-widest text-brand-muted mb-4">
                Technical Specifications
              </h3>
              <div className="grid sm:grid-cols-2 gap-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-brand-muted">Molecular Weight</span>
                  <span className="font-semibold text-brand-text">{product.specs.molecularWeight}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-brand-muted">Purity</span>
                  <span className="font-semibold text-brand-green">{product.specs.purity}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-brand-muted">Form</span>
                  <span className="font-semibold text-brand-text">{product.specs.form}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-brand-muted">Sterility</span>
                  <span className="font-semibold text-brand-text">{product.specs.sterility}</span>
                </div>
                <div className="flex justify-between sm:col-span-2">
                  <span className="text-brand-muted">Storage</span>
                  <span className="font-semibold text-brand-text">{product.specs.storage}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}