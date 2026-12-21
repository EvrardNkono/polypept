import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useNotification } from '../context/NotificationContext';

export default function Contact() {
  const { notify } = useNotification();
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    notify('✅ Message sent — our team will reply within 24h.', 'success');
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <div className="bg-brand-ivory min-h-screen">
      <section className="bg-white border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <nav className="text-xs uppercase tracking-widest text-brand-muted flex items-center gap-2 mb-4">
            <Link to="/" className="hover:text-brand-text transition">Home</Link>
            <span>/</span>
            <span className="text-brand-text font-semibold">Contact Us</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-extrabold text-brand-text tracking-tight">
            Contact Us
          </h1>
          <p className="mt-4 text-brand-muted max-w-2xl">
            Our concierge team replies within 24 hours, 7 days a week.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16 grid lg:grid-cols-2 gap-12">
        <form onSubmit={handleSubmit} className="rounded-2xl border border-brand-border bg-white p-8 space-y-5">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-widest text-brand-muted mb-2">
              Full name
            </label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-brand-border bg-brand-ivory text-sm outline-none focus:border-brand-green transition"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-widest text-brand-muted mb-2">
              Email
            </label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-brand-border bg-brand-ivory text-sm outline-none focus:border-brand-green transition"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-widest text-brand-muted mb-2">
              Message
            </label>
            <textarea
              required
              rows={5}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-brand-border bg-brand-ivory text-sm outline-none focus:border-brand-green transition resize-none"
            />
          </div>
          <button
            type="submit"
            className="w-full py-3 rounded-full bg-brand-text text-white font-semibold text-sm hover:bg-brand-red transition"
          >
            Send message
          </button>
        </form>

        <div className="space-y-6">
          <div className="rounded-2xl border border-brand-border bg-white p-6">
            <h3 className="text-sm font-semibold uppercase tracking-widest text-brand-muted mb-2">Email</h3>
            <p className="text-brand-text font-semibold">contact@Poly-pept.com</p>
          </div>
          <div className="rounded-2xl border border-brand-border bg-white p-6">
            <h3 className="text-sm font-semibold uppercase tracking-widest text-brand-muted mb-2">Phone</h3>
            <p className="text-brand-text font-semibold">+1 234 567 890</p>
          </div>
          <div className="rounded-2xl border border-brand-border bg-white p-6">
            <h3 className="text-sm font-semibold uppercase tracking-widest text-brand-muted mb-2">Support Hours</h3>
            <p className="text-brand-text">24/7 — Concierge support</p>
          </div>
        </div>
      </section>
    </div>
  );
}