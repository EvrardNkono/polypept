import logo from '../assets/logo.webp';

export default function Footer() {
  return (
    <footer className="border-t border-brand-border bg-white py-16 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <img src={logo} alt="Poly Pept" className="h-10 w-auto" />
            <span className="text-xl font-extrabold text-brand-text">
              <span className="text-brand-red">Poly</span>
              <span className="text-brand-green">Pept</span>
            </span>
          </div>
          <p className="text-sm text-brand-muted leading-relaxed">
            The excellence of peptides, at the frontier of science and luxury.
          </p>
        </div>

        <div>
          <h4 className="text-sm uppercase tracking-widest text-brand-muted mb-4">Navigation</h4>
          <ul className="space-y-2 text-sm text-brand-muted">
            <li><a href="/" className="hover:text-brand-text transition">Home</a></li>
            <li><a href="/products" className="hover:text-brand-text transition">Products</a></li>
            <li><a href="/about" className="hover:text-brand-text transition">About</a></li>
            <li><a href="/contact" className="hover:text-brand-text transition">Contact</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm uppercase tracking-widest text-brand-muted mb-4">Contact</h4>
          <ul className="space-y-2 text-sm text-brand-muted">
            <li>contact@Poly-pept.com</li>
            <li>+1 234 567 890</li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm uppercase tracking-widest text-brand-muted mb-4">Follow Us</h4>
          <ul className="space-y-2 text-sm text-brand-muted">
            <li><a href="#" className="hover:text-brand-text transition">Instagram</a></li>
            <li><a href="#" className="hover:text-brand-text transition">LinkedIn</a></li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-brand-border text-center text-xs text-brand-muted">
        © {new Date().getFullYear()} Poly Pept. All rights reserved.
      </div>
    </footer>
  );
}