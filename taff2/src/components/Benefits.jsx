import { Link } from 'react-router-dom';

const BENEFITS = [
  {
    title: 'Weight Loss',
    desc: 'Support metabolic research and fat-loss protocols with targeted compounds.',
    category: 'Longevity',
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=800&q=80',
    accent: 'text-brand-green',
  },
  {
    title: 'Muscle Growth',
    desc: 'Research-grade peptides studied for lean mass and strength protocols.',
    category: 'Performance',
    image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=800&q=80',
    accent: 'text-brand-red',
  },
  {
    title: 'Athletic Performance',
    desc: 'Endurance, recovery and output research compounds for high-level protocols.',
    category: 'Performance',
    image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=800&q=80',
    accent: 'text-brand-gold',
  },
  {
    title: 'Sexual Vitality',
    desc: 'Compounds studied for performance and wellness research.',
    category: 'Performance',
    image: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=800&q=80',
    accent: 'text-brand-red',
  },
  {
    title: 'Recovery & Repair',
    desc: 'Tissue repair, regeneration and post-exertion recovery protocols.',
    category: 'Recovery',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=800&q=80',
    accent: 'text-brand-green',
  },
  {
    title: 'Longevity & Cellular Health',
    desc: 'Research compounds targeting cellular aging and vitality pathways.',
    category: 'Longevity',
    image: 'https://images.unsplash.com/photo-1447452001602-7090c7ab2db3?auto=format&fit=crop&w=800&q=80',
    accent: 'text-brand-gold',
  },
];

export default function Benefits() {
  return (
    <section className="py-20 px-6 bg-white border-t border-brand-border">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-3">
            <span className="h-px w-8 bg-brand-gold" />
            <span className="text-xs font-semibold uppercase tracking-widest text-brand-muted">
              Proven research paths
            </span>
            <span className="h-px w-8 bg-brand-gold" />
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-brand-text tracking-tight">
            Benefits of Poly Pept
          </h2>
          <p className="mt-3 text-brand-muted max-w-xl mx-auto">
            Discover the protocols our community explores most — from metabolic support to recovery and longevity.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {BENEFITS.map((b) => (
            <Link
              key={b.title}
              to={`/products?category=${encodeURIComponent(b.category)}`}
              className="group rounded-2xl border border-brand-border bg-white overflow-hidden hover:border-brand-gold/50 hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              {/* Image */}
              <div className="aspect-video relative overflow-hidden bg-brand-ivory">
                <img
                  src={b.image}
                  alt={b.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/10 to-transparent" />
              </div>

              {/* Contenu */}
              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-lg font-bold text-brand-text group-hover:text-brand-red transition">
                  {b.title}
                </h3>
                <p className="mt-2 text-sm text-brand-muted leading-relaxed flex-1">
                  {b.desc}
                </p>
                <span className="mt-4 text-xs font-semibold uppercase tracking-wider text-brand-red group-hover:translate-x-1 transition inline-flex items-center gap-1">
                  Explore <span aria-hidden="true">→</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}