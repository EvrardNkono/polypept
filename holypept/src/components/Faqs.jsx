import { useState } from 'react';
import { Link } from 'react-router-dom';

const faqs = [
  { q: 'What purity can I expect?', a: 'All Poly Pept compounds are verified above 99% purity by independent HPLC and mass spectrometry. The exact value is stated on each product page and on the Certificate of Analysis.' },
  { q: 'Do you provide a Certificate of Analysis?', a: 'Yes. Every order includes a batch-specific COA detailing identity, purity, sterility, and storage conditions.' },
  { q: 'How are products shipped?', a: 'All orders ship via temperature-controlled cold-chain logistics in discreet, tamper-evident packaging.' },
  { q: 'How long does delivery take?', a: 'Standard delivery takes 2–4 business days within the EU and 5–7 business days internationally.' },
  { q: 'What is your return policy?', a: 'Due to the sensitive nature of our products, returns are accepted only for damaged or incorrect items. Contact support within 48 hours of delivery.' },
];

export default function Faqs() {
  const [open, setOpen] = useState(null);

  return (
    <div className="bg-brand-ivory min-h-screen">
      <section className="bg-white border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <nav className="text-xs uppercase tracking-widest text-brand-muted flex items-center gap-2 mb-4">
            <Link to="/" className="hover:text-brand-text transition">Home</Link>
            <span>/</span>
            <span className="text-brand-text font-semibold">FAQs</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-extrabold text-brand-text tracking-tight">
            Frequently Asked Questions
          </h1>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-6 py-16 space-y-4">
        {faqs.map((item, i) => (
          <div key={i} className="rounded-2xl border border-brand-border bg-white overflow-hidden">
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="w-full text-left px-6 py-4 flex items-center justify-between gap-4"
            >
              <span className="text-sm font-bold text-brand-text">{item.q}</span>
              <span className="text-brand-muted text-lg leading-none">
                {open === i ? '−' : '+'}
              </span>
            </button>
            {open === i && (
              <div className="px-6 pb-5 text-sm text-brand-muted leading-relaxed">
                {item.a}
              </div>
            )}
          </div>
        ))}
      </section>
    </div>
  );
}