import { useState } from 'react';
import partner1 from '../assets/partner1.png';
import partner2 from '../assets/partner2.webp';
import partner3 from '../assets/partner3.png';
import partner4 from '../assets/partner4.jpg';
import partner5 from '../assets/partner5.jpg';
import partner6 from '../assets/partner6.png';
import partner7 from '../assets/partner7.png';

const partners = [
  { name: 'Partner 01', logo: partner1 },
  { name: 'Partner 02', logo: partner2 },
  { name: 'Partner 03', logo: partner3 },
  { name: 'Partner 04', logo: partner4 },
  { name: 'Partner 05', logo: partner5 },
  { name: 'Partner 06', logo: partner6 },
  { name: 'Partner 07', logo: partner7 },
];

export default function Partners() {
  const [isPaused, setIsPaused] = useState(false);
  const loop = [...partners, ...partners];

  return (
    <section className="py-16 px-6 bg-white border-t border-brand-border">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-3 mb-3">
            <span className="h-px w-8 bg-brand-gold" />
            <span className="text-xs font-semibold uppercase tracking-widest text-brand-muted">
              Trusted By
            </span>
            <span className="h-px w-8 bg-brand-gold" />
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-brand-text tracking-tight">
            Our partners
          </h2>
        </div>

        <div
          className="relative overflow-hidden"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-24 bg-linear-to-r from-white to-transparent z-10" />
          <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-24 bg-linear-to-l from-white to-transparent z-10" />

          <div
            className="flex gap-8 w-max animate-marquee items-center"
            style={{ animationPlayState: isPaused ? 'paused' : 'running' }}
          >
            {loop.map((partner, i) => (
              <div
                key={`${partner.name}-${i}`}
                className="shrink-0 w-40 h-24 rounded-2xl border border-brand-border bg-white flex items-center justify-center p-3 hover:border-brand-gold/50 hover:shadow-md transition"
              >
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className="max-h-14 max-w-full object-contain opacity-70 hover:opacity-100 transition-opacity duration-300"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}