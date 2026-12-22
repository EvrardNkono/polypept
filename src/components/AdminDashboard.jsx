import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

export default function AdminDashboard() {
  const [tab, setTab] = useState('overview');
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    try {
      const user = JSON.parse(localStorage.getItem('hp_user') || 'null');
      setIsAdmin(!!(user && user.isAdmin));
    } catch {
      setIsAdmin(false);
    }
  }, []);

  if (!isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-brand-ivory px-6">
        <div className="max-w-md text-center rounded-2xl border border-brand-border bg-white p-8">
          <h1 className="text-2xl font-extrabold text-brand-text mb-3">Admin access required</h1>
          <p className="text-sm text-brand-muted mb-6">
            Sign in with an administrator account to access the dashboard.
          </p>
          <Link
            to="/account"
            className="inline-block px-6 py-3 rounded-full bg-brand-text text-white text-sm font-semibold"
          >
            Go to sign in
          </Link>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'products', label: 'Products' },
    { id: 'categories', label: 'Categories' },
    { id: 'partners', label: 'Partners' },
    { id: 'banners', label: 'Banners' },
  ];

  return (
    <div className="min-h-screen bg-brand-ivory flex">
      <aside className="w-64 bg-white border-r border-brand-border p-6 flex flex-col">
        <Link to="/" className="text-xl font-extrabold tracking-tight mb-8">
          <span className="text-brand-red">Poly</span>
          <span className="text-brand-green">PEPT</span>
          <span className="block text-xs font-normal text-brand-muted uppercase tracking-widest">
            Admin
          </span>
        </Link>
        <nav className="space-y-1">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold transition ${
                tab === t.id ? 'bg-brand-text text-white' : 'text-brand-text hover:bg-brand-ivory'
              }`}
            >
              {t.label}
            </button>
          ))}
        </nav>
        <Link to="/" className="mt-auto text-xs text-brand-muted hover:text-brand-red transition">
          ← Back to site
        </Link>
      </aside>

      <main className="flex-1 p-8 overflow-y-auto">
        {tab === 'overview' && <Overview />}
        {tab === 'products' && <ProductsManager />}
        {tab === 'categories' && <CategoriesManager />}
        {tab === 'partners' && <PartnersManager />}
        {tab === 'banners' && <BannersManager />}
      </main>
    </div>
  );
}

function Overview() {
  const { products, categories, partners, whatsappNumber, updateWhatsapp } = useStore();
  const [number, setNumber] = useState(whatsappNumber || '');
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState(null);

  useEffect(() => {
    setNumber(whatsappNumber || '');
  }, [whatsappNumber]);

  const totalLikes = products.reduce((s, p) => s + (p.likes || 0), 0);
  const deals = products.filter((p) => (p.tags || []).includes('deal')).length;

  const stats = [
    { label: 'Products', value: products.length },
    { label: 'Categories', value: categories.length },
    { label: 'Partners', value: (partners || []).length },
    { label: 'Total Likes', value: totalLikes },
    { label: 'Active Deals', value: deals },
  ];

  const saveWhatsapp = async () => {
    setSaving(true);
    setSavedMsg(null);
    try {
      await updateWhatsapp(number);
      setSavedMsg('WhatsApp number saved');
    } catch (err) {
      setSavedMsg(`Error: ${err.message}`);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-extrabold text-brand-text mb-6">Overview</h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl border border-brand-border bg-white p-5">
            <p className="text-xs uppercase tracking-widest text-brand-muted">{s.label}</p>
            <p className="text-3xl font-extrabold text-brand-text mt-1">{s.value}</p>
          </div>
        ))}
      </div>

      {/* WhatsApp number */}
      <div className="mt-8 rounded-2xl border border-brand-border bg-white p-6 max-w-md">
        <h3 className="text-sm font-semibold uppercase tracking-widest text-brand-muted mb-4">
          WhatsApp Order Number
        </h3>
        <Input
          label="Number (international format, e.g. 33612345678)"
          value={number}
          onChange={setNumber}
        />
        <button
          onClick={saveWhatsapp}
          disabled={saving}
          className="mt-4 px-6 py-2.5 rounded-full bg-brand-text text-white text-sm font-semibold disabled:opacity-60"
        >
          {saving ? 'Saving…' : 'Save number'}
        </button>
        {savedMsg && (
          <p className={`mt-3 text-sm ${savedMsg.startsWith('Error') ? 'text-brand-red' : 'text-brand-green'}`}>
            {savedMsg}
          </p>
        )}
      </div>
    </div>
  );
}

function ProductsManager() {
  const { products, addProduct, updateProduct, deleteProduct, categories } = useStore();
  const [editing, setEditing] = useState(null);
  const emptyForm = {
    name: '',
    category: categories[0]?.name || 'Recovery',
    price: '',
    oldPrice: '',
    discount: '',
    purity: '99.8%',
    rating: '4.8',
    reviews: '0',
    likes: '0',
    badge: '',
    badgeColor: 'bg-brand-red text-white',
    shortDesc: '',
    description: '',
    tags: [],
    image: '',
  };
  const [form, setForm] = useState(emptyForm);

  const productId = (p) => p._id || p.id;

  const startNew = () => {
    setEditing('new');
    setForm({ ...emptyForm, category: categories[0]?.name || 'Recovery' });
  };

  const startEdit = (p) => {
    setEditing(productId(p));
    setForm({ ...p, tags: p.tags || [] });
  };

  const save = async () => {
    if (!form.name.trim()) return;
    const data = {
      ...form,
      rating: Number(form.rating) || 0,
      reviews: Number(form.reviews) || 0,
      likes: Number(form.likes) || 0,
      tags: form.tags || [],
    };
    if (editing === 'new') await addProduct(data);
    else await updateProduct(editing, data);
    setEditing(null);
  };

  const toggleTag = (tag) => {
    setForm((f) => ({
      ...f,
      tags: f.tags.includes(tag) ? f.tags.filter((t) => t !== tag) : [...f.tags, tag],
    }));
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-extrabold text-brand-text">Products</h1>
        <button
          onClick={startNew}
          className="px-5 py-2.5 rounded-full bg-brand-text text-white text-sm font-semibold"
        >
          + Add Product
        </button>
      </div>

      {editing && (
        <div className="rounded-2xl border border-brand-border bg-white p-6 mb-8 grid md:grid-cols-2 gap-4">
          <Input label="Name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} />
          <Select
            label="Category"
            value={form.category}
            onChange={(v) => setForm({ ...form, category: v })}
            options={categories.map((c) => c.name)}
          />
          <Input label="Price (€)" value={form.price} onChange={(v) => setForm({ ...form, price: v })} />
          <Input label="Old Price" value={form.oldPrice} onChange={(v) => setForm({ ...form, oldPrice: v })} />
          <Input label="Discount" value={form.discount} onChange={(v) => setForm({ ...form, discount: v })} />
          <Input label="Purity" value={form.purity} onChange={(v) => setForm({ ...form, purity: v })} />
          <Input label="Rating (0-5)" value={form.rating} onChange={(v) => setForm({ ...form, rating: v })} />
          <Input label="Reviews" value={form.reviews} onChange={(v) => setForm({ ...form, reviews: v })} />
          <Input label="Likes" value={form.likes} onChange={(v) => setForm({ ...form, likes: v })} />
          <Input label="Badge" value={form.badge} onChange={(v) => setForm({ ...form, badge: v })} />

          <ImageInput value={form.image} onChange={(v) => setForm({ ...form, image: v })} />

          <div className="md:col-span-2">
            <label className="block text-xs font-semibold uppercase tracking-widest text-brand-muted mb-2">
              Tags
            </label>
            <div className="flex flex-wrap gap-2">
              {['best-seller', 'new', 'deal', 'favorite', 'top-rated'].map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => toggleTag(t)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold border ${
                    form.tags.includes(t)
                      ? 'bg-brand-text text-white border-brand-text'
                      : 'border-brand-border text-brand-text'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <Textarea
            label="Short Description"
            value={form.shortDesc}
            onChange={(v) => setForm({ ...form, shortDesc: v })}
            className="md:col-span-2"
          />
          <Textarea
            label="Description"
            value={form.description}
            onChange={(v) => setForm({ ...form, description: v })}
            className="md:col-span-2"
          />

          <div className="md:col-span-2 flex gap-3">
            <button onClick={save} className="px-6 py-2.5 rounded-full bg-brand-red text-white text-sm font-semibold">
              Save
            </button>
            <button
              onClick={() => setEditing(null)}
              className="px-6 py-2.5 rounded-full border border-brand-border text-sm font-semibold"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      <div className="space-y-3">
        {products.map((p) => (
          <div
            key={productId(p)}
            className="rounded-2xl border border-brand-border bg-white p-4 flex items-center justify-between gap-4"
          >
            <div className="flex items-center gap-4 min-w-0">
              <div className="w-14 h-14 rounded-xl bg-brand-ivory border border-brand-border flex items-center justify-center shrink-0 overflow-hidden">
                {p.image ? (
                  <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                ) : (
                  <span className="text-xs font-mono text-brand-muted">HP</span>
                )}
              </div>
              <div className="min-w-0">
                <p className="font-bold text-brand-text truncate">{p.name}</p>
                <p className="text-xs text-brand-muted">
                  {p.category} · {p.price} · ★ {p.rating} · ❤ {p.likes || 0}
                </p>
                <div className="flex gap-1 mt-1 flex-wrap">
                  {(p.tags || []).map((t) => (
                    <span
                      key={t}
                      className="text-xs px-2 py-0.5 rounded-full bg-brand-ivory border border-brand-border text-brand-muted"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex gap-2 shrink-0">
              <button
                onClick={() => startEdit(p)}
                className="px-4 py-2 rounded-full border border-brand-border text-xs font-semibold"
              >
                Edit
              </button>
              <button
                onClick={() => deleteProduct(productId(p))}
                className="px-4 py-2 rounded-full border border-brand-red text-brand-red text-xs font-semibold"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CategoriesManager() {
  const { categories, addCategory, updateCategory, deleteCategory, products, updateProduct } = useStore();
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: '', desc: '', image: '' });

  const categoryId = (c) => c._id || c.id;
  const productId = (p) => p._id || p.id;

  const startNew = () => {
    setEditing('new');
    setForm({ name: '', desc: '', image: '' });
  };

  const startEdit = (c) => {
    setEditing(categoryId(c));
    setForm({ name: c.name || '', desc: c.desc || '', image: c.image || '' });
  };

  const handleSave = async () => {
    if (!form.name.trim()) return;

    if (editing === 'new') {
      await addCategory(form);
    } else {
      const old = categories.find((c) => categoryId(c) === editing);
      await updateCategory(editing, form);

      // Si le nom change, propager aux produits
      if (old && old.name !== form.name) {
        const impacted = products.filter((p) => p.category === old.name);
        for (const p of impacted) {
          await updateProduct(productId(p), { ...p, category: form.name });
        }
      }
    }

    setEditing(null);
    setForm({ name: '', desc: '', image: '' });
  };

  const handleCancel = () => {
    setEditing(null);
    setForm({ name: '', desc: '', image: '' });
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-extrabold text-brand-text">Categories</h1>
        <button
          onClick={startNew}
          className="px-5 py-2.5 rounded-full bg-brand-text text-white text-sm font-semibold"
        >
          + Add Category
        </button>
      </div>

      {editing && (
        <div className="rounded-2xl border border-brand-border bg-white p-6 mb-8 grid md:grid-cols-3 gap-4">
          <Input label="Name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} />
          <Input label="Description" value={form.desc} onChange={(v) => setForm({ ...form, desc: v })} />
          <ImageInput value={form.image} onChange={(v) => setForm({ ...form, image: v })} />

          <div className="md:col-span-3 flex gap-3">
            <button
              onClick={handleSave}
              className="px-6 py-2.5 rounded-full bg-brand-red text-white text-sm font-semibold"
            >
              Save
            </button>
            <button
              onClick={handleCancel}
              className="px-6 py-2.5 rounded-full border border-brand-border text-sm font-semibold"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((c) => {
          const count = products.filter((p) => p.category === c.name).length;
          return (
            <div key={categoryId(c)} className="rounded-2xl border border-brand-border bg-white overflow-hidden">
              <div className="aspect-video bg-brand-ivory relative">
                {c.image && (
                  <img src={c.image} alt={c.name} className="w-full h-full object-cover" />
                )}
              </div>
              <div className="p-4">
                <p className="font-bold text-brand-text">{c.name}</p>
                <p className="text-xs text-brand-muted line-clamp-2">{c.desc}</p>
                <p className="text-xs text-brand-muted mt-2">
                  {count} product{count > 1 ? 's' : ''}
                </p>
                <div className="mt-3 flex gap-2">
                  <button
                    onClick={() => startEdit(c)}
                    className="px-3 py-1.5 rounded-full border border-brand-border text-brand-text text-xs font-semibold"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => deleteCategory(categoryId(c))}
                    className="px-3 py-1.5 rounded-full border border-brand-red text-brand-red text-xs font-semibold"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function PartnersManager() {
  const { partners, addPartner, deletePartner } = useStore();
  const [form, setForm] = useState({ name: '', logo: '' });

  const partnerId = (p) => p._id || p.id;

  const handleAdd = async () => {
    if (!form.name.trim()) return;
    await addPartner(form);
    setForm({ name: '', logo: '' });
  };

  return (
    <div>
      <h1 className="text-3xl font-extrabold text-brand-text mb-6">Partners</h1>

      <div className="rounded-2xl border border-brand-border bg-white p-6 mb-8 grid md:grid-cols-3 gap-4">
        <Input label="Name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} />
        <ImageInput value={form.logo} onChange={(v) => setForm({ ...form, logo: v })} />
        <div className="md:col-span-3">
          <button
            onClick={handleAdd}
            className="px-6 py-2.5 rounded-full bg-brand-text text-white text-sm font-semibold"
          >
            + Add Partner
          </button>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {partners.map((p) => (
          <div
            key={partnerId(p)}
            className="rounded-2xl border border-brand-border bg-white p-4 flex flex-col items-center"
          >
            <div className="h-16 flex items-center justify-center mb-2">
              {p.logo ? (
                <img src={p.logo} alt={p.name} className="max-h-12 object-contain" />
              ) : (
                <span className="text-xs text-brand-muted">No logo</span>
              )}
            </div>
            <p className="text-sm font-bold text-brand-text">{p.name}</p>
            <button
              onClick={() => deletePartner(partnerId(p))}
              className="mt-3 px-3 py-1.5 rounded-full border border-brand-red text-brand-red text-xs font-semibold"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function BannersManager() {
  const { banners, updateBanners } = useStore();
  const [desktop, setDesktop] = useState(
    Array.isArray(banners.desktop) ? banners.desktop : banners.desktop ? [banners.desktop] : []
  );
  const [mobile, setMobile] = useState(
    Array.isArray(banners.mobile) ? banners.mobile : banners.mobile ? [banners.mobile] : []
  );
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    setDesktop(Array.isArray(banners.desktop) ? banners.desktop : banners.desktop ? [banners.desktop] : []);
    setMobile(Array.isArray(banners.mobile) ? banners.mobile : banners.mobile ? [banners.mobile] : []);
  }, [banners]);

  const add = (type) => {
    if (type === 'desktop') setDesktop([...desktop, '']);
    else setMobile([...mobile, '']);
  };

  const setAt = (type, index, value) => {
    if (type === 'desktop') {
      const next = [...desktop];
      next[index] = value;
      setDesktop(next);
    } else {
      const next = [...mobile];
      next[index] = value;
      setMobile(next);
    }
  };

  const remove = (type, index) => {
    if (type === 'desktop') setDesktop(desktop.filter((_, i) => i !== index));
    else setMobile(mobile.filter((_, i) => i !== index));
  };

  const save = async () => {
    setSaving(true);
    setMessage(null);
    try {
      await updateBanners({ desktop, mobile });
      setMessage('Banners saved successfully');
    } catch (err) {
      console.error('Save banners error:', err);
      setMessage(`Error: ${err.message}`);
    } finally {
      setSaving(false);
    }
  };

  const renderList = (type, list) => (
    <div className="space-y-4">
      {list.map((img, i) => (
        <div key={i} className="rounded-xl border border-brand-border bg-brand-ivory p-4">
          <ImageInput value={img} onChange={(v) => setAt(type, i, v)} />
          <button
            onClick={() => remove(type, i)}
            className="mt-2 text-xs font-semibold text-brand-red hover:underline"
          >
            Remove banner
          </button>
        </div>
      ))}
      <button
        onClick={() => add(type)}
        className="px-4 py-2 rounded-full border border-brand-border text-xs font-semibold"
      >
        + Add {type} banner
      </button>
    </div>
  );

  return (
    <div>
      <h1 className="text-3xl font-extrabold text-brand-text mb-6">Banners</h1>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-brand-border bg-white p-6">
          <h3 className="text-sm font-semibold uppercase tracking-widest text-brand-muted mb-4">
            Desktop Banners
          </h3>
          {renderList('desktop', desktop)}
        </div>
        <div className="rounded-2xl border border-brand-border bg-white p-6">
          <h3 className="text-sm font-semibold uppercase tracking-widest text-brand-muted mb-4">
            Mobile Banners
          </h3>
          {renderList('mobile', mobile)}
        </div>
      </div>

      {message && (
        <p className={`mt-4 text-sm ${message.startsWith('Error') ? 'text-brand-red' : 'text-brand-green'}`}>
          {message}
        </p>
      )}

      <button
        onClick={save}
        disabled={saving}
        className="mt-6 px-6 py-2.5 rounded-full bg-brand-red text-white text-sm font-semibold disabled:opacity-60"
      >
        {saving ? 'Saving…' : 'Save banners'}
      </button>
    </div>
  );
}

function ImageInput({ value, onChange }) {
  const [mode, setMode] = useState('url');
  const safeValue = typeof value === 'string' ? value : '';

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => onChange(reader.result);
    reader.readAsDataURL(file);
  };

  return (
    <div className="md:col-span-2 rounded-xl border border-brand-border bg-brand-ivory p-4">
      <div className="flex items-center justify-between mb-3">
        <label className="text-xs font-semibold uppercase tracking-widest text-brand-muted">
          Image
        </label>
        <div className="flex gap-1 border border-brand-border rounded-full overflow-hidden bg-white">
          <button
            type="button"
            onClick={() => setMode('url')}
            className={`px-3 py-1 text-xs font-semibold ${
              mode === 'url' ? 'bg-brand-text text-white' : 'text-brand-text'
            }`}
          >
            URL
          </button>
          <button
            type="button"
            onClick={() => setMode('upload')}
            className={`px-3 py-1 text-xs font-semibold ${
              mode === 'upload' ? 'bg-brand-text text-white' : 'text-brand-text'
            }`}
          >
            Upload
          </button>
        </div>
      </div>

      {mode === 'url' ? (
        <input
          type="text"
          value={safeValue.startsWith('data:') ? '' : safeValue}
          onChange={(e) => onChange(e.target.value)}
          placeholder="https://... or /assets/product.jpg"
          className="w-full px-4 py-2.5 rounded-xl border border-brand-border bg-white text-sm outline-none focus:border-brand-green"
        />
      ) : (
        <input
          type="file"
          accept="image/*"
          onChange={handleFile}
          className="w-full text-sm text-brand-muted file:mr-3 file:px-4 file:py-2 file:rounded-full file:border-0 file:bg-brand-text file:text-white file:text-xs file:font-semibold"
        />
      )}

      {safeValue && (
        <div className="mt-3 flex items-center gap-3">
          <div className="w-20 h-20 rounded-xl border border-brand-border bg-white overflow-hidden flex items-center justify-center">
            <img src={safeValue} alt="Preview" className="w-full h-full object-contain" />
          </div>
          <button
            type="button"
            onClick={() => onChange('')}
            className="text-xs font-semibold text-brand-red hover:underline"
          >
            Remove image
          </button>
        </div>
      )}
    </div>
  );
}

function Input({ label, value, onChange }) {
  return (
    <div>
      <label className="block text-xs font-semibold uppercase tracking-widest text-brand-muted mb-1">
        {label}
      </label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-4 py-2.5 rounded-xl border border-brand-border bg-brand-ivory text-sm outline-none focus:border-brand-green"
      />
    </div>
  );
}

function Select({ label, value, onChange, options }) {
  return (
    <div>
      <label className="block text-xs font-semibold uppercase tracking-widest text-brand-muted mb-1">
        {label}
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-4 py-2.5 rounded-xl border border-brand-border bg-brand-ivory text-sm outline-none"
      >
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </div>
  );
}

function Textarea({ label, value, onChange, className = '' }) {
  return (
    <div className={className}>
      <label className="block text-xs font-semibold uppercase tracking-widest text-brand-muted mb-1">
        {label}
      </label>
      <textarea
        rows={3}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-4 py-2.5 rounded-xl border border-brand-border bg-brand-ivory text-sm outline-none focus:border-brand-green resize-none"
      />
    </div>
  );
}