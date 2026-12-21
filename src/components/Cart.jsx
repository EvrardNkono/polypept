import { Link } from 'react-router-dom';
import { useState } from 'react';

const initialItems = [
  { id: 'bpc-157-elite', name: 'BPC-157 Elite', price: 89, qty: 1, purity: '99.8%' },
  { id: 'tb-500-pure', name: 'TB-500 Pure', price: 119, qty: 2, purity: '99.9%' },
];

export default function Cart() {
  const [items, setItems] = useState(initialItems);

  const updateQty = (id, delta) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, qty: Math.max(1, item.qty + delta) } : item
      )
    );
  };

  const removeItem = (id) => setItems((prev) => prev.filter((i) => i.id !== id));

  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const shipping = subtotal > 400 ? 0 : 15;
  const total = subtotal + shipping;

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
            <Link to="/products" className="inline-block px-8 py-4 rounded-full bg-brand-text text-white font-semibold hover:bg-brand-red transition shadow-lg">
              Continue shopping
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-8 space-y-4">
              {items.map((item) => (
                <div key={item.id} className="bg-white rounded-2xl border border-brand-border p-4 flex items-center gap-4">
                  <div className="w-20 h-20 rounded-xl bg-brand-ivory border border-brand-border flex items-center justify-center shrink-0">
                    <span className="text-xs font-mono text-brand-muted">HP</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <Link to={`/products/${item.id}`} className="text-base font-bold text-brand-text hover:text-brand-red transition">
                      {item.name}
                    </Link>
                    <p className="text-xs text-brand-muted mt-1">Purity {item.purity}</p>
                  </div>
                  <div className="flex items-center border border-brand-border rounded-full">
                    <button onClick={() => updateQty(item.id, -1)} className="w-8 h-8 flex items-center justify-center text-brand-text hover:text-brand-red">−</button>
                    <span className="w-8 text-center text-sm font-bold">{item.qty}</span>
                    <button onClick={() => updateQty(item.id, 1)} className="w-8 h-8 flex items-center justify-center text-brand-text hover:text-brand-red">+</button>
                  </div>
                  <p className="w-20 text-right text-base font-extrabold text-brand-text">€{item.price * item.qty}</p>
                  <button onClick={() => removeItem(item.id)} className="text-brand-muted hover:text-brand-red transition text-lg">×</button>
                </div>
              ))}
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
                    <span className="font-semibold text-brand-green">{shipping === 0 ? 'Free' : `€${shipping}`}</span>
                  </div>
                  <div className="pt-3 border-t border-brand-border flex justify-between">
                    <span className="font-bold text-brand-text">Total</span>
                    <span className="font-extrabold text-brand-text text-lg">€{total}</span>
                  </div>
                </div>
                <Link
                  to="/checkout"
                  className="mt-6 block text-center w-full py-3.5 rounded-full bg-brand-text text-white font-semibold text-sm hover:bg-brand-red transition"
                >
                  Proceed to checkout
                </Link>
                <Link to="/products" className="mt-3 block text-center text-xs text-brand-muted hover:text-brand-text transition">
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