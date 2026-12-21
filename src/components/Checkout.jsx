import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useNotification } from '../context/NotificationContext';
import { api } from '../lib/api';

export default function Checkout() {
  const { notify } = useNotification();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', address: '', city: '', country: '', zip: '' });
  const [items, setItems] = useState([]);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('hp_cart');
    if (saved) {
      try { setItems(JSON.parse(saved)); } catch { setItems([]); }
    }
  }, []);

  const subtotal = items.reduce((sum, i) => sum + Number(i.price) * i.qty, 0);
  const shipping = subtotal > 400 ? 0 : 15;
  const total = subtotal + shipping;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (items.length === 0) {
      notify('Your cart is empty.', 'error');
      return;
    }

    const token = localStorage.getItem('hp_token');
    if (!token) {
      notify('Please sign in to place an order.', 'error');
      navigate('/account');
      return;
    }

    setSubmitting(true);
    try {
      await api.createOrder(
        {
          items: items.map((i) => ({
            product: i.id,
            name: i.name,
            price: i.price,
            qty: i.qty,
          })),
          total: `€${total}`,
          address: form,
        },
        token
      );
      localStorage.removeItem('hp_cart');
      notify('🎉 Order placed successfully! A confirmation email has been sent.', 'success');
      navigate('/');
    } catch (err) {
      notify(`Order failed: ${err.message}`, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-brand-ivory min-h-screen">
      <section className="bg-white border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <nav className="text-xs uppercase tracking-widest text-brand-muted flex items-center gap-2 mb-4">
            <Link to="/" className="hover:text-brand-text transition">Home</Link>
            <span>/</span>
            <Link to="/cart" className="hover:text-brand-text transition">Cart</Link>
            <span>/</span>
            <span className="text-brand-text font-semibold">Checkout</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-extrabold text-brand-text tracking-tight">
            Checkout
          </h1>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-6 py-16">
        {items.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-brand-muted mb-6">Your cart is empty.</p>
            <Link to="/products" className="inline-block px-8 py-4 rounded-full bg-brand-text text-white font-semibold hover:bg-brand-red transition">
              Browse products
            </Link>
          </div>
        ) : (
          <>
            <div className="rounded-2xl border border-brand-border bg-white p-6 mb-6">
              <h2 className="text-sm font-semibold uppercase tracking-widest text-brand-muted mb-4">
                Order Summary
              </h2>
              <div className="space-y-2 text-sm">
                {items.map((i) => (
                  <div key={i.id} className="flex justify-between">
                    <span className="text-brand-text">{i.name} × {i.qty}</span>
                    <span className="font-semibold text-brand-text">€{Number(i.price) * i.qty}</span>
                  </div>
                ))}
                <div className="pt-3 border-t border-brand-border flex justify-between">
                  <span className="text-brand-muted">Shipping</span>
                  <span className="font-semibold text-brand-green">{shipping === 0 ? 'Free' : `€${shipping}`}</span>
                </div>
                <div className="flex justify-between text-base font-extrabold text-brand-text">
                  <span>Total</span>
                  <span>€{total}</span>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="rounded-2xl border border-brand-border bg-white p-8 space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-widest text-brand-muted mb-2">Full name</label>
                  <input type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-brand-border bg-brand-ivory text-sm outline-none focus:border-brand-green transition" />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-widest text-brand-muted mb-2">Email</label>
                  <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-brand-border bg-brand-ivory text-sm outline-none focus:border-brand-green transition" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-widest text-brand-muted mb-2">Address</label>
                <input type="text" required value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-brand-border bg-brand-ivory text-sm outline-none focus:border-brand-green transition" />
              </div>
              <div className="grid sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-widest text-brand-muted mb-2">City</label>
                  <input type="text" required value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-brand-border bg-brand-ivory text-sm outline-none focus:border-brand-green transition" />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-widest text-brand-muted mb-2">ZIP</label>
                  <input type="text" required value={form.zip} onChange={(e) => setForm({ ...form, zip: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-brand-border bg-brand-ivory text-sm outline-none focus:border-brand-green transition" />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-widest text-brand-muted mb-2">Country</label>
                  <input type="text" required value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-brand-border bg-brand-ivory text-sm outline-none focus:border-brand-green transition" />
                </div>
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 rounded-full bg-brand-text text-white font-semibold text-sm hover:bg-brand-red transition disabled:opacity-60"
              >
                {submitting ? 'Placing order…' : 'Place order'}
              </button>
            </form>
          </>
        )}
      </section>
    </div>
  );
}