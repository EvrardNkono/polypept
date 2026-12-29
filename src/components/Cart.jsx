import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5001/api';

export default function Cart() {
  const { products, whatsappNumber } = useStore();
  const [items, setItems] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
  });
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

  const updateField = (field, value) => {
    setForm((f) => ({ ...f, [field]: value }));
  };

  const validate = () => {
    if (!form.name.trim()) return 'Le nom est requis';
    if (!form.email.trim() || !/^\S+@\S+\.\S+$/.test(form.email)) return 'Email invalide';
    if (!form.phone.trim()) return 'Le téléphone est requis';
    if (!form.address.trim()) return 'L’adresse est requise';
    return null;
  };

  const closeForm = () => {
    if (sending) return;
    setShowForm(false);
    setMessage(null);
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
        throw new Error(errData.message || 'Erreur lors de l’envoi du reçu');
      }

      // Si WhatsApp est configuré, on ouvre aussi le message pré-rempli
      const rawNumber = (whatsappNumber || '').replace(/\D/g, '');
      if (rawNumber) {
        const lines = items.map(
          (i) => `- ${i.name} × ${i.qty} = $${Number(i.price) * i.qty}`
        );
        const msg =
          `Bonjour PolyPEPT, je souhaite passer une commande :\n\n` +
          `${lines.join('\n')}\n\n` +
          `Sous-total : $${subtotal}\n` +
          `Livraison : ${shipping === 0 ? 'Gratuite' : `$${shipping}`}\n` +
          `Total : $${total}\n\n` +
          `Nom : ${form.name}\n` +
          `Email : ${form.email}\n` +
          `Téléphone : ${form.phone}\n` +
          `Adresse : ${form.address}\n`;
        window.open(
          `https://wa.me/${rawNumber}?text=${encodeURIComponent(msg)}`,
          '_blank'
        );
      }

      setMessage({
        type: 'success',
        text: 'Commande envoyée ! Le reçu a été envoyé par email.',
      });
    } catch (err) {
      setMessage({ type: 'error', text: err.message });
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="bg-brand-ivory min-h-screen">
      <section className="bg-white border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <nav className="text-xs uppercase tracking-widest text-brand-muted flex items-center gap-2 mb-4">
            <Link to="/" className="hover:text-brand-text transition">Accueil</Link>
            <span>/</span>
            <span className="text-brand-text font-semibold">Panier</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-extrabold text-brand-text tracking-tight">
            Panier
          </h1>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16">
        {items.length === 0 ? (
          <div className="text-center py-24">
            <p className="text-brand-muted mb-6">Votre panier est vide.</p>
            <Link
              to="/products"
              className="inline-block px-8 py-4 rounded-full bg-brand-text text-white font-semibold hover:bg-brand-red transition shadow-lg"
            >
              Continuer les achats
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
                        Pureté {product?.purity || item.purity}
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
                      ${Number(item.price) * item.qty}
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
                  Récapitulatif de commande
                </h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-brand-muted">Sous-total</span>
                    <span className="font-semibold text-brand-text">${subtotal}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-brand-muted">Livraison</span>
                    <span className="font-semibold text-brand-green">
                      {shipping === 0 ? 'Gratuite' : `$${shipping}`}
                    </span>
                  </div>
                  <div className="pt-3 border-t border-brand-border flex justify-between">
                    <span className="font-bold text-brand-text">Total</span>
                    <span className="font-extrabold text-brand-text text-lg">${total}</span>
                  </div>
                </div>

                <button
                  onClick={() => setShowForm(true)}
                  className="mt-6 w-full py-3.5 rounded-full bg-brand-text text-white font-semibold text-sm hover:bg-brand-red transition"
                >
                  Commander
                </button>

                <Link
                  to="/products"
                  className="mt-3 block text-center text-xs text-brand-muted hover:text-brand-text transition"
                >
                  Continuer les achats
                </Link>
              </div>
            </aside>
          </div>
        )}
      </section>

      {/* MODALE FORMULAIRE */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={closeForm} />
          <div className="relative bg-white rounded-2xl border border-brand-border shadow-2xl w-full max-w-lg p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-brand-text">Vos informations</h3>
              <button
                onClick={closeForm}
                className="text-brand-muted hover:text-brand-red text-xl"
                aria-label="Fermer"
              >
                ×
              </button>
            </div>

            <div className="space-y-3">
              <input
                type="text"
                value={form.name}
                onChange={(e) => updateField('name', e.target.value)}
                placeholder="Nom complet"
                className="w-full px-4 py-2.5 rounded-xl border border-brand-border bg-brand-ivory text-sm outline-none focus:border-brand-green"
              />
              <input
                type="email"
                value={form.email}
                onChange={(e) => updateField('email', e.target.value)}
                placeholder="Email"
                className="w-full px-4 py-2.5 rounded-xl border border-brand-border bg-brand-ivory text-sm outline-none focus:border-brand-green"
              />
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => updateField('phone', e.target.value)}
                placeholder="Téléphone"
                className="w-full px-4 py-2.5 rounded-xl border border-brand-border bg-brand-ivory text-sm outline-none focus:border-brand-green"
              />
              <textarea
                rows={3}
                value={form.address}
                onChange={(e) => updateField('address', e.target.value)}
                placeholder="Adresse de livraison"
                className="w-full px-4 py-2.5 rounded-xl border border-brand-border bg-brand-ivory text-sm outline-none focus:border-brand-green resize-none"
              />
            </div>

            {message && (
              <p
                className={`mt-4 text-sm ${
                  message.type === 'error' ? 'text-brand-red' : 'text-brand-green'
                }`}
              >
                {message.text}
              </p>
            )}

            <button
              onClick={sendReceiptEmail}
              disabled={sending}
              className="mt-6 w-full py-3.5 rounded-full bg-brand-text text-white font-semibold text-sm hover:bg-brand-red transition disabled:opacity-60"
            >
              {sending ? 'Envoi du reçu…' : 'Valider et recevoir le reçu par email'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}