import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useNotification } from '../context/NotificationContext';

export default function Checkout() {
  const { notify } = useNotification();
  const [form, setForm] = useState({ name: '', email: '', address: '', city: '', country: '', zip: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    notify('🎉 Order placed successfully! A confirmation email has been sent.', 'success');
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
          <button type="submit" className="w-full py-3.5 rounded-full bg-brand-text text-white font-semibold text-sm hover:bg-brand-red transition">
            Place order
          </button>
        </form>
      </section>
    </div>
  );
}