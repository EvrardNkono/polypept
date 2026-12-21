import { Link } from 'react-router-dom';

const posts = [
  { id: 1, title: 'Understanding Peptide Purity: HPLC vs Mass Spectrometry', date: 'March 12, 2025', category: 'Science', excerpt: 'Why two analytical methods are better than one — and how we verify every batch.' },
  { id: 2, title: 'Cold-Chain Logistics: Why Temperature Matters', date: 'February 28, 2025', category: 'Logistics', excerpt: 'From synthesis to doorstep, how we preserve compound integrity.' },
  { id: 3, title: 'Reading a Certificate of Analysis', date: 'February 10, 2025', category: 'Guide', excerpt: 'A plain-English walkthrough of the COA included with every Poly Pept order.' },
];

export default function Blog() {
  return (
    <div className="bg-brand-ivory min-h-screen">
      <section className="bg-white border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <nav className="text-xs uppercase tracking-widest text-brand-muted flex items-center gap-2 mb-4">
            <Link to="/" className="hover:text-brand-text transition">Home</Link>
            <span>/</span>
            <span className="text-brand-text font-semibold">Blog</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-extrabold text-brand-text tracking-tight">
            Journal
          </h1>
          <p className="mt-4 text-brand-muted max-w-2xl">
            Research notes, quality guides, and stories from the Poly Pept laboratory.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-3 gap-8">
        {posts.map((post) => (
          <article key={post.id} className="rounded-2xl border border-brand-border bg-white p-6 flex flex-col hover:shadow-lg transition">
            <span className="text-xs font-semibold uppercase tracking-widest text-brand-red">
              {post.category}
            </span>
            <h2 className="mt-3 text-lg font-bold text-brand-text leading-snug">
              {post.title}
            </h2>
            <p className="mt-2 text-sm text-brand-muted leading-relaxed flex-1">
              {post.excerpt}
            </p>
            <p className="mt-4 text-xs text-brand-muted">{post.date}</p>
          </article>
        ))}
      </section>
    </div>
  );
}