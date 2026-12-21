import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useNotification } from '../context/NotificationContext';
import { useStore } from '../context/StoreContext';
import Hero from './Hero';
import ProductCard from './ProductCard';
import DealCard from './DealCard';
import NewCard from './NewCard';
import Partners from './Partners';
import FavoriteCard from './FavoriteCard';
import ProductSlider from './ProductSlider';

function Reveal({ children }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('reveal-visible');
          obs.unobserve(el);
        }
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return <div ref={ref} className="reveal">{children}</div>;
}

export default function Home() {
  const { notify } = useNotification();
  const { products, loading } = useStore();

  useEffect(() => {
    notify('✅ Popup test — it works!', 'info');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const productId = (p) => p._id || p.id;

  const deals = products.filter((p) => (p.tags || []).includes('deal'));
  const bestSellers = products.filter((p) => (p.tags || []).includes('best-seller'));
  const newArrivals = products.filter((p) => (p.tags || []).includes('new'));
  const favorites = products.filter((p) => (p.tags || []).includes('favorite'));
  const topRated = products.filter((p) => (p.tags || []).includes('top-rated'));

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-brand-ivory">
        <p className="text-brand-muted">Loading products…</p>
      </div>
    );
  }

  return (
    <>
      <Hero />

      {/* TRUST BAR */}
      <section className="border-b border-brand-border bg-white">
        <div className="max-w-7xl mx-auto px-6 py-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center md:text-left">
          {[
            { title: 'Third-Party Tested', sub: 'Every batch with COA' },
            { title: 'Cold-Chain Shipping', sub: 'Temperature controlled' },
            { title: '99.8% Avg. Purity', sub: 'HPLC & MS verified' },
            { title: 'Discreet Packaging', sub: 'Secure & anonymous' },
          ].map((item, i) => (
            <div key={i} className="flex flex-col md:flex-row items-center md:items-start gap-3">
              <span className="w-2 h-2 rounded-full bg-brand-gold mt-2 shrink-0 hidden md:block" />
              <div>
                <p className="text-sm font-bold text-brand-text">{item.title}</p>
                <p className="text-xs text-brand-muted">{item.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* BEST DEALS */}
      <section className="py-20 px-6 bg-brand-ivory border-b border-brand-border">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <ProductSlider title="Best deals of the week" subtitle="Limited-time offers" accent="red">
              {deals.map((p) => <DealCard key={productId(p)} product={p} />)}
            </ProductSlider>
          </Reveal>
        </div>
      </section>

      {/* BEST SELLERS */}
      <section className="py-20 px-6 bg-white border-b border-brand-border">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <ProductSlider title="Best sellers" subtitle="Most requested by our community" accent="red">
              {bestSellers.map((p) => <ProductCard key={productId(p)} product={p} />)}
            </ProductSlider>
          </Reveal>
        </div>
      </section>

      {/* NEW ARRIVALS */}
      <section className="py-20 px-6 bg-brand-ivory border-b border-brand-border">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <ProductSlider title="New arrivals" subtitle="Freshly released compounds" accent="green">
              {newArrivals.map((p) => <NewCard key={productId(p)} product={p} />)}
            </ProductSlider>
          </Reveal>
        </div>
      </section>

      {/* FAVORITES */}
      <section className="py-20 px-6 bg-white border-b border-brand-border">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <ProductSlider title="Customer favorites" subtitle="Loved by our clients" accent="gold">
              {favorites.map((p) => <FavoriteCard key={productId(p)} product={p} />)}
            </ProductSlider>
          </Reveal>
        </div>
      </section>

      {/* TOP RATED */}
      <section className="py-20 px-6 bg-brand-ivory border-b border-brand-border">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <ProductSlider title="Top rated" subtitle="Highest purity and satisfaction" accent="gold">
              {topRated.map((p) => <ProductCard key={productId(p)} product={p} />)}
            </ProductSlider>
          </Reveal>
        </div>
      </section>

      <Partners />

      {/* EXPLICATION PÉDAGOGIQUE */}
      <section className="py-24 px-6 bg-white border-b border-brand-border">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <div className="max-w-3xl mb-14">
              <div className="flex items-center gap-3 mb-4">
                <span className="h-px w-8 bg-brand-gold" />
                <span className="text-xs font-semibold uppercase tracking-widest text-brand-muted">
                  Understanding peptides
                </span>
              </div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-brand-text tracking-tight">
                What are peptides, and why purity matters.
              </h2>
              <p className="mt-4 text-brand-muted leading-relaxed">
                Peptides are short chains of amino acids — the building blocks of proteins. In research, their precise structure and purity determine their reliability. At Poly Pept, every compound is synthesized under strict sterile conditions and independently verified.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                { title: 'What is a peptide?', text: 'A peptide is a short chain of amino acids linked by peptide bonds. Peptides play key roles in cellular signaling and are widely studied in biochemistry.' },
                { title: 'Why purity matters', text: 'Impurities can alter research outcomes. Our compounds are tested by HPLC and mass spectrometry to ensure 99%+ purity on every batch.' },
                { title: 'How we verify', text: 'Each batch ships with a Certificate of Analysis, detailing identity, purity, sterility, and storage conditions.' },
              ].map((item, i) => (
                <div key={i} className="rounded-2xl border border-brand-border bg-brand-ivory p-6">
                  <h3 className="text-lg font-bold text-brand-text mb-2">{item.title}</h3>
                  <p className="text-sm text-brand-muted leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* SCIENCE & PURITY (COA) */}
      <section className="py-24 px-6 bg-brand-ivory relative overflow-hidden">
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 bg-brand-green/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <Reveal>
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="h-px w-8 bg-brand-gold" />
                <span className="text-xs font-semibold uppercase tracking-widest text-brand-muted">
                  The Poly Pept Standard
                </span>
              </div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-brand-text tracking-tight leading-tight">
                Where laboratory precision meets absolute luxury.
              </h2>
              <p className="mt-5 text-brand-muted leading-relaxed">
                Each compound is synthesized under strict sterile conditions, verified by independent mass spectrometry, and delivered with a complete Certificate of Analysis.
              </p>
              <ul className="mt-8 space-y-4">
                {['HPLC & Mass Spectrometry verified purity', 'Endotoxin-free & sterile filtration', 'Tamper-evident luxury packaging', 'Dedicated concierge support'].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-brand-text">
                    <span className="mt-1 w-4 h-4 rounded-full bg-brand-green/15 text-brand-green flex items-center justify-center text-xs font-bold shrink-0">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal>
            <div className="relative rounded-3xl border border-brand-border bg-white p-8 shadow-xl shimmer-gold">
              <div className="flex items-center justify-between border-b border-brand-border pb-4 mb-6">
                <span className="text-xs font-mono uppercase tracking-widest text-brand-muted">
                  Certificate of Analysis
                </span>
                <span className="text-xs font-bold px-2 py-1 rounded-full bg-brand-green/10 text-brand-green uppercase">
                  Verified
                </span>
              </div>
              <div className="space-y-4 text-sm">
                <div className="flex justify-between"><span className="text-brand-muted">Compound</span><span className="font-semibold text-brand-text">BPC-157 Elite</span></div>
                <div className="flex justify-between"><span className="text-brand-muted">Purity (HPLC)</span><span className="font-semibold text-brand-green">99.84%</span></div>
                <div className="flex justify-between"><span className="text-brand-muted">Mass (MS)</span><span className="font-semibold text-brand-text">1419.53 Da</span></div>
                <div className="flex justify-between"><span className="text-brand-muted">Sterility</span><span className="font-semibold text-brand-green">Passed</span></div>
                <div className="flex justify-between"><span className="text-brand-muted">Batch ID</span><span className="font-mono text-xs text-brand-text">#HP-2025-089</span></div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 bg-white border-t border-brand-border">
        <Reveal>
          <div className="max-w-5xl mx-auto rounded-3xl bg-linear-to-r from-brand-red/5 via-brand-ivory to-brand-green/5 border border-brand-border p-10 md:p-14 text-center">
            <h2 className="text-3xl md:text-4xl font-extrabold text-brand-text tracking-tight">
              Ready to elevate your protocol?
            </h2>
            <p className="mt-4 text-brand-muted max-w-xl mx-auto">
              Join a community of researchers and athletes who demand uncompromising purity.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link to="/products" className="px-8 py-4 rounded-full bg-brand-text text-white font-semibold hover:bg-brand-red transition shadow-lg">
                Shop the collection
              </Link>
              <Link to="/contact" className="px-8 py-4 rounded-full border border-brand-border bg-white text-brand-text font-semibold hover:border-brand-gold transition">
                Speak to an advisor
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}