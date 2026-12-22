import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

export default function Cart() {
  const { products, whatsappNumber } = useStore();
  const [items, setItems] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem('hp_cart');
    if (saved) {
      try {
        setItems(JSON.parse(saved));
      } catch {
        setItems([]);
      }
    }
  }, []);

  const persist = (next) => {
    setItems(next);
    localStorage.setItem('hp_cart', JSON.stringify(next));
    window.dispatchEvent(new Event('cart-updated'));
  };

  const updateQty = (id, delta) => {
    const next = items.map((item) =>
      item.id === id ? { ...item, qty: Math.max(1, item.qty + delta) } : item
    );
    persist(next);
  };

  const removeItem = (id) => {
    const next = items.filter((i) => i.id !== id);
    persist(next);
  };

  const subtotal = items.reduce((sum, i) => sum + Number(i.price) * i.qty, 0);
  const shipping = subtotal > 400 ? 0 : 15;
  const total = subtotal + shipping;

  const orderOnWhatsapp = () => {
    const rawNumber = (whatsappNumber || '').replace(/\D/g, '');
    if (!rawNumber) {
      alert('WhatsApp number is not configured.');
      return;
    }

    const lines = items.map(
      (i) => `- ${i.name} × ${i.qty} = €${Number(i.price) * i.qty}`
    );
    const message =
      `Hello PolyPEPT, I would like to place an order:\n\n` +
      `${lines.join('\n')}\n\n` +
      `Subtotal: €${subtotal}\n` +
      `Shipping: ${shipping === 0 ? 'Free' : `€${shipping}`}\n` +
      `Total: €${total}\n\n` +
      `Name: \nAddress: \n`;

    const url = `https://wa.me/${rawNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="bg-brand-ivory min-h-screen">
      <section className="bg-white border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <nav className="text-xs uppercase tracking-widest text-brand-muted flex items-center gap-2 mb-4">
            <Link to="/" className="hover:text-brand-text transition">Home</Link>
            <span>/</span>
            <span className="text-brand-text font-semibold">Cart</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-extrabold text-brand-text tracking-tight">
            Shopping Cart
          </h1>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16">
        {items.length === 0 ? (
          <div className="text-center py-24">
            <p className="text-brand-muted mb-6">Your cart is currently empty.</p>
            <Link
              to="/products"
              className="inline-block px-8 py-4 rounded-full bg-brand-text text-white font-semibold hover:bg-brand-red transition shadow-lg"
            >
              Continue shopping
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-8 space-y-4">
              {items.map((item) => {
                const product = products.find((p) => p._id === item.id || p.id === item.id);
                const id = item.id;

                return (
                  <div
                    key={id}
                    className="bg-white rounded-2xl border border-brand-border p-4 flex items-center gap-4"
                  >
                    <div className="w-20 h-20 rounded-xl bg-brand-ivory border border-brand-border flex items-center justify-center shrink-0 overflow-hidden">
                      {product?.image ? (
                        <img
                          src={product.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span className="text-xs font-mono text-brand-muted">HP</span>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <Link
                        to={`/products/${id}`}
                        className="text-base font-bold text-brand-text hover:text-brand-red transition"
                      >
                        {item.name}
                      </Link>
                      <p className="text-xs text-brand-muted mt-1">
                        Purity {product?.purity || item.purity}
                      </p>
                    </div>
                    <div className="flex items-center border border-brand-border rounded-full">
                      <button
                        onClick={() => updateQty(id, -1)}
                        className="w-8 h-8 flex items-center justify-center text-brand-text hover:text-brand-red"
                      >
                        −
                      </button>
                      <span className="w-8 text-center text-sm font-bold">{item.qty}</span>
                      <button
                        onClick={() => updateQty(id, 1)}
                        className="w-8 h-8 flex items-center justify-center text-brand-text hover:text-brand-red"
                      >
                        +
                      </button>
                    </div>
                    <p className="w-20 text-right text-base font-extrabold text-brand-text">
                      €{Number(item.price) * item.qty}
                    </p>
                    <button
                      onClick={() => removeItem(id)}
                      className="text-brand-muted hover:text-brand-red transition text-lg"
                    >
                      ×
                    </button>
                  </div>
                );
              })}
            </div>

            <aside className="lg:col-span-4">
              <div className="bg-white rounded-2xl border border-brand-border p-6 sticky top-28">
                <h3 className="text-sm font-semibold uppercase tracking-widest text-brand-muted mb-4">
                  Order Summary
                </h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-brand-muted">Subtotal</span>
                    <span className="font-semibold text-brand-text">€{subtotal}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-brand-muted">Shipping</span>
                    <span className="font-semibold text-brand-green">
                      {shipping === 0 ? 'Free' : `€${shipping}`}
                    </span>
                  </div>
                  <div className="pt-3 border-t border-brand-border flex justify-between">
                    <span className="font-bold text-brand-text">Total</span>
                    <span className="font-extrabold text-brand-text text-lg">€{total}</span>
                  </div>
                </div>

                <button
                  onClick={orderOnWhatsapp}
                  className="mt-6 w-full py-3.5 rounded-full bg-green-600 text-white font-semibold text-sm hover:bg-green-700 transition"
                >
                  Order on WhatsApp
                </button>

                <Link
                  to="/products"
                  className="mt-3 block text-center text-xs text-brand-muted hover:text-brand-text transition"
                >
                  Continue shopping
                </Link>
              </div>
            </aside>
          </div>
        )}
      </section>
    </div>
  );
}