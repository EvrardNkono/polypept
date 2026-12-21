import { Link } from 'react-router-dom';

export default function ContactMegaMenu({ open, onClose }) {
  if (!open) return null;

  return (
    <div
      className="absolute left-0 top-full w-full max-w-md z-50"
      onMouseLeave={onClose}
    >
      <div className="h-2 w-full" />
      <div className="bg-white border border-brand-border rounded-2xl shadow-2xl overflow-hidden p-6">
        <h4 className="text-lg font-extrabold text-brand-text mb-1">Talk to our concierge</h4>
        <p className="text-sm text-brand-muted mb-4">
          Replies within 24 hours, 7 days a week.
        </p>

        <div className="space-y-3 text-sm">
          <div>
            <p className="text-xs uppercase tracking-widest text-brand-muted">Email</p>
            <p className="font-semibold text-brand-text">contact@Poly-pept.com</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-brand-muted">Phone</p>
            <p className="font-semibold text-brand-text">+1 234 567 890</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-brand-muted">Hours</p>
            <p className="font-semibold text-brand-text">24/7 — Concierge support</p>
          </div>
        </div>

        <Link
          to="/contact"
          onClick={onClose}
          className="mt-5 inline-flex items-center justify-center w-full px-5 py-2.5 rounded-full bg-brand-text text-white text-xs font-semibold hover:bg-brand-red transition"
        >
          Open contact form →
        </Link>
      </div>
    </div>
  );
}