import { Link } from 'react-router-dom';

export default function About() {
  return (
    <div className="bg-brand-ivory min-h-screen">
      <section className="bg-white border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <nav className="text-xs uppercase tracking-widest text-brand-muted flex items-center gap-2 mb-4">
            <Link to="/" className="hover:text-brand-text transition">Home</Link>
            <span>/</span>
            <span className="text-brand-text font-semibold">About Us</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-extrabold text-brand-text tracking-tight">
            The Poly Pept Standard
          </h1>
          <p className="mt-4 text-brand-muted max-w-2xl leading-relaxed">
            Founded on the belief that research-grade compounds deserve the same rigor as luxury goods, Poly Pept bridges laboratory precision and uncompromising refinement.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <span className="h-px w-8 bg-brand-gold" />
            <span className="text-xs font-semibold uppercase tracking-widest text-brand-muted">
              Our Story
            </span>
          </div>
          <h2 className="text-3xl font-extrabold text-brand-text tracking-tight leading-tight">
            Science first. Luxury always.
          </h2>
          <p className="mt-5 text-brand-muted leading-relaxed">
            Every vial that leaves our facility is the result of a disciplined chain: synthesis under sterile conditions, independent verification by HPLC and mass spectrometry, then cold-chain delivery in tamper-evident packaging.
          </p>
          <p className="mt-4 text-brand-muted leading-relaxed">
            We do not compromise on purity, documentation, or discretion. That is the Poly Pept standard.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {[
            { value: '99.8%', label: 'Average purity' },
            { value: '100%', label: 'Third-party tested' },
            { value: '24/7', label: 'Concierge support' },
            { value: '12+', label: 'Signature compounds' },
          ].map((stat, i) => (
            <div key={i} className="rounded-2xl border border-brand-border bg-white p-6">
              <p className="text-3xl font-extrabold text-brand-text">{stat.value}</p>
              <p className="mt-1 text-xs uppercase tracking-widest text-brand-muted">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white border-y border-brand-border py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-extrabold text-brand-text tracking-tight mb-10">
            What we stand for
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'Uncompromising Purity', text: 'Every batch is verified by independent laboratories. No exceptions.' },
              { title: 'Radical Transparency', text: 'Certificates of Analysis ship with every order — identity, purity, sterility, storage.' },
              { title: 'Discreet Excellence', text: 'Luxury packaging, cold-chain logistics, and total confidentiality.' },
            ].map((v, i) => (
              <div key={i} className="rounded-2xl border border-brand-border bg-brand-ivory p-6">
                <h3 className="text-lg font-bold text-brand-text mb-2">{v.title}</h3>
                <p className="text-sm text-brand-muted leading-relaxed">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-6 py-20 text-center">
        <h2 className="text-3xl font-extrabold text-brand-text tracking-tight">
          Ready to elevate your protocol?
        </h2>
        <p className="mt-4 text-brand-muted max-w-xl mx-auto">
          Explore the collection or speak with an advisor.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link to="/products" className="px-8 py-4 rounded-full bg-brand-text text-white font-semibold hover:bg-brand-red transition shadow-lg">
            Shop the collection
          </Link>
          <Link to="/contact" className="px-8 py-4 rounded-full border border-brand-border bg-white text-brand-text font-semibold hover:border-brand-gold transition">
            Contact us
          </Link>
        </div>
      </section>
    </div>
  );
}