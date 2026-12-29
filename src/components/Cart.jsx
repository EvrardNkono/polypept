import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5001/api';

const money = (value) => `$${Number(value).toFixed(2)}`;

const inputClass =
  'w-full px-4 py-3 rounded-xl border border-brand-border bg-brand-ivory text-base outline-none focus:border-brand-green';

export default function Cart() {
  const { products, whatsappNumber } = useStore();
  const [items, setItems] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', address: '' });
  const [sending, setSending] = useState(false);
  const [message, setMessage] = useState(null);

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
    persist(
      items.map((item) =>
        item.id === id ? { ...item, qty: Math.max(1, item.qty + delta) } : item
      )
    );
  };

  const removeItem = (id) => persist(items.filter((i) => i.id !== id));

  const subtotal = items.reduce((sum, i) => sum + Number(i.price) * i.qty, 0);
  const shipping = subtotal > 400 ? 0 : 15;
  const total = subtotal + shipping;

  const updateField = (field, value) => setForm((f) => ({ ...f, [field]: value }));

  const validate = () => {
    if (!form.name.trim()) return 'Name is required';
    if (!form.email.trim() || !/^\S+@\S+\.\S+$/.test(form.email)) return 'Invalid email';
    if (!form.phone.trim()) return 'Phone is required';
    if (!form.address.trim()) return 'Address is required';
    return null;
  };

  const closeForm = () => {
    if (sending) return;
    setShowForm(false);
    setMessage(null);
  };

  const openWhatsApp = () => {
    const rawNumber = (whatsappNumber || '').replace(/\D/g, '');
    if (!rawNumber) {
      alert('WhatsApp number is not configured.');
      return;
    }

    const lines = items.map(
      (i) => `- ${i.name} × ${i.qty} = ${money(Number(i.price) * i.qty)}`
    );
    const msg =
      `Hello PolyPEPT, I would like to place an order:\n\n` +
      `${lines.join('\n')}\n\n` +
      `Subtotal: ${money(subtotal)}\n` +
      `Shipping: ${shipping === 0 ? 'Free' : money(shipping)}\n` +
      `Total: ${money(total)}\n\n` +
      `Name: ${form.name}\n` +
      `Email: ${form.email}\n` +
      `Phone: ${form.phone}\n` +
      `Address: ${form.address}\n`;

    window.open(`https://wa.me/${rawNumber}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  const sendReceiptEmail = async () => {
    const error = validate();
    if (error) {
      setMessage({ type: 'error', text: error });
      return;
    }

    setSending(true);
    setMessage(null);

    try {
      const res = await fetch(`${API_BASE}/receipts/send-receipt`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: form.email.trim(),
          name: form.name.trim(),
          phone: form.phone.trim(),
          address: form.address.trim(),
          items,
          subtotal,
          shipping,
          total,
        }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.message || 'Error sending receipt');
      }

      openWhatsApp();
      setMessage({ type: 'success', text: 'Order sent! The receipt has been emailed to you.' });
    } catch (err) {
      setMessage({ type: 'error', text: err.message });
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="bg-brand-ivory min-h-screen">
      <section className="bg-white border-b border-brand-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 text-center">
          <nav className="text-xs uppercase tracking-widest text-brand-muted flex justify-center gap-2 mb-3">
            <Link to="/" className="hover:text-brand-text transition">Home</Link>
            <span>/</span>
            <span className="text-brand-text font-semibold">Cart</span>
          </nav>
          <h1 className="text-3xl md:text-5xl font-extrabold text-brand-text tracking-tight">
            Shopping Cart
          </h1>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {items.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-brand-muted mb-6">Your cart is currently empty.</p>
            <Link
              to="/products"
              className="inline-block px-8 py-4 rounded-full bg-brand-text text-white font-semibold hover:bg-brand-red transition shadow-lg"
            >
              Continue shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-start">
            <ul className="lg:col-span-2 space-y-4 min-w-0">
              {items.map((item) => {
                const product = products.find((p) => p._id === item.id || p.id === item.id);
                const purity = product?.purity || item.purity;
                const id = item.id;

                return (
                  <li
                    key={id}
                    className="bg-white rounded-2xl border border-brand-border p-4 shadow-sm flex gap-4"
                  >
                    <div className="w-20 h-20 sm:w-24 sm:h-24 shrink-0 rounded-xl bg-brand-ivory border border-brand-border overflow-hidden flex items-center justify-center">
                      {product?.image ? (
                        <img src={product.image} alt={item.name} className="w-full h-full object-contain" />
                      ) : (
                        <span className="text-xs font-mono text-brand-muted">HP</span>
                      )}
                    </div>

                    <div className="flex-1 min-w-0 flex flex-col justify-between gap-3">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <Link
                            to={`/products/${id}`}
                            className="block font-bold text-brand-text wrap-break-word hover:text-brand-red transition"
                          >
                            {item.name}
                          </Link>
                          {purity && <p className="text-xs text-brand-muted mt-1">Purity {purity}</p>}
                        </div>
                        <button
                          onClick={() => removeItem(id)}
                          aria-label={`Remove ${item.name}`}
                          className="shrink-0 w-8 h-8 -mt-1 -mr-1 rounded-full text-xl text-brand-muted hover:text-brand-red hover:bg-brand-ivory transition"
                        >
                          ×
                        </button>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center border border-brand-border rounded-full">
                          <button
                            onClick={() => updateQty(id, -1)}
                            aria-label="Decrease quantity"
                            className="w-9 h-9 hover:text-brand-red"
                          >
                            −
                          </button>
                          <span className="w-8 text-center text-sm font-bold">{item.qty}</span>
                          <button
                            onClick={() => updateQty(id, 1)}
                            aria-label="Increase quantity"
                            className="w-9 h-9 hover:text-brand-red"
                          >
                            +
                          </button>
                        </div>
                        <p className="text-base sm:text-lg font-extrabold text-brand-text">
                          {money(Number(item.price) * item.qty)}
                        </p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <aside className="bg-white rounded-2xl border border-brand-border p-6 shadow-sm lg:sticky lg:top-48">
              <h3 className="text-sm font-semibold uppercase tracking-widest text-brand-muted mb-4">
                Order Summary
              </h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between gap-4">
                  <span className="text-brand-muted">Subtotal</span>
                  <span className="font-semibold">{money(subtotal)}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-brand-muted">Shipping</span>
                  <span className="font-semibold text-brand-green">
                    {shipping === 0 ? 'Free' : money(shipping)}
                  </span>
                </div>
                <div className="pt-3 border-t border-brand-border flex justify-between gap-4">
                  <span className="font-bold">Total</span>
                  <span className="font-extrabold text-xl">{money(total)}</span>
                </div>
              </div>

              <button
                onClick={() => setShowForm(true)}
                className="mt-6 w-full py-3.5 rounded-full bg-brand-text text-white font-semibold text-sm hover:bg-brand-red transition"
              >
                Place Order
              </button>
              <Link
                to="/products"
                className="mt-3 block text-center text-xs text-brand-muted hover:text-brand-text transition"
              >
                Continue shopping
              </Link>
            </aside>
          </div>
        )}
      </section>

      {showForm && (
        <div className="fixed inset-0 z-60 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={closeForm} />
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg p-5 sm:p-6 max-h-[90dvh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-brand-text">Your Information</h3>
              <button
                onClick={closeForm}
                className="text-brand-muted hover:text-brand-red text-2xl p-1"
                aria-label="Close"
              >
                ×
              </button>
            </div>

            <div className="space-y-3">
              <input type="text" value={form.name} onChange={(e) => updateField('name', e.target.value)} placeholder="Full name" className={inputClass} />
              <input type="email" value={form.email} onChange={(e) => updateField('email', e.target.value)} placeholder="Email" className={inputClass} />
              <input type="tel" value={form.phone} onChange={(e) => updateField('phone', e.target.value)} placeholder="Phone" className={inputClass} />
              <textarea rows={3} value={form.address} onChange={(e) => updateField('address', e.target.value)} placeholder="Shipping address" className={`${inputClass} resize-none`} />
            </div>

            {message && (
              <p className={`mt-4 text-sm ${message.type === 'error' ? 'text-brand-red' : 'text-brand-green'}`}>
                {message.text}
              </p>
            )}

            <button
              onClick={sendReceiptEmail}
              disabled={sending}
              className="mt-6 w-full py-3.5 rounded-full bg-brand-text text-white font-semibold text-sm hover:bg-brand-red transition disabled:opacity-60"
            >
              {sending ? 'Sending receipt…' : 'Confirm and receive receipt by email'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}