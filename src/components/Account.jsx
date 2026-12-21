import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useNotification } from '../context/NotificationContext';
import { api } from '../lib/api';

export default function Account() {
  const { notify } = useNotification();
  const navigate = useNavigate();
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ email: '', password: '', name: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      let data;
      if (mode === 'login') {
        data = await api.login(form.email, form.password);
        notify('✅ Signed in successfully', 'success');
      } else {
        data = await api.register({ name: form.name, email: form.email, password: form.password });
        notify('✅ Account created successfully', 'success');
      }
      localStorage.setItem('hp_token', data.token);
      localStorage.setItem('hp_user', JSON.stringify(data.user));
      navigate('/');
    } catch (err) {
      notify(`❌ ${err.message}`, 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-brand-ivory min-h-screen">
      <section className="bg-white border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <nav className="text-xs uppercase tracking-widest text-brand-muted flex items-center gap-2 mb-4">
            <Link to="/" className="hover:text-brand-text transition">Home</Link>
            <span>/</span>
            <span className="text-brand-text font-semibold">Account</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-extrabold text-brand-text tracking-tight">
            {mode === 'login' ? 'Sign In' : 'Create Account'}
          </h1>
        </div>
      </section>

      <section className="max-w-md mx-auto px-6 py-16">
        <div className="rounded-2xl border border-brand-border bg-white p-8">
          <div className="flex gap-2 mb-6">
            <button
              onClick={() => setMode('login')}
              className={`flex-1 py-2 rounded-full text-sm font-semibold transition ${
                mode === 'login' ? 'bg-brand-text text-white' : 'bg-brand-ivory text-brand-muted'
              }`}
            >
              Sign in
            </button>
            <button
              onClick={() => setMode('register')}
              className={`flex-1 py-2 rounded-full text-sm font-semibold transition ${
                mode === 'register' ? 'bg-brand-text text-white' : 'bg-brand-ivory text-brand-muted'
              }`}
            >
              Register
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'register' && (
              <div>
                <label className="block text-xs font-semibold uppercase tracking-widest text-brand-muted mb-2">Full name</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-brand-border bg-brand-ivory text-sm outline-none focus:border-brand-green transition"
                />
              </div>
            )}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-widest text-brand-muted mb-2">Email</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-brand-border bg-brand-ivory text-sm outline-none focus:border-brand-green transition"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-widest text-brand-muted mb-2">Password</label>
              <input
                type="password"
                required
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-brand-border bg-brand-ivory text-sm outline-none focus:border-brand-green transition"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-full bg-brand-text text-white font-semibold text-sm hover:bg-brand-red transition disabled:opacity-60"
            >
              {loading ? 'Please wait…' : mode === 'login' ? 'Sign in' : 'Create account'}
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}