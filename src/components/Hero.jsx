import { Link } from 'react-router-dom';
import { useNotification } from '../context/NotificationContext';
import bannerDesktop from '../assets/bannerdesktop.webp';
import bannerMobile from '../assets/bannermobile.webp';

export default function Hero() {
  const { notify } = useNotification();

  return (
    <section className="relative overflow-hidden bg-brand-ivory border-b border-brand-border">
      {/* Fond architectural subtil */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.35] bg-[linear-gradient(to_right,#e8e4dc_1px,transparent_1px),linear-gradient(to_bottom,#e8e4dc_1px,transparent_1px)] bg-size-[64px_64px]" />
      <div className="absolute -top-32 -left-32 w-500px h-500px bg-brand-red/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute -bottom-40 -right-20 w-500px h-500px bg-brand-green/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          
          {/* COLONNE GAUCHE : CONTENU ÉDITORIAL */}
          <div className="lg:col-span-6 xl:col-span-5 text-left">
            <div className="flex items-center gap-3 mb-6">
              <span className="h-px w-10 bg-brand-gold" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-brand-muted">
                Poly Pept • Research Grade
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight text-brand-text leading-[1.04]">
              Precision peptides
              <br />
              for{' '}
              <span className="bg-linear-to-r from-brand-red via-brand-gold to-brand-green bg-clip-text text-transparent">
                peak performance.
              </span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-brand-muted max-w-xl leading-relaxed">
              Engineered in certified laboratories, Poly Pept delivers ultra-pure
              compounds with third-party verified potency — where clinical rigor
              meets uncompromising refinement.
            </p>

            {/* CTA */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                to="/products"
                onClick={() => notify('✨ Exploring the Poly Pept collection', 'info')}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-brand-text text-white text-sm font-semibold hover:bg-neutral-800 transition shadow-lg shadow-black/10"
              >
                Explore the collection
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </Link>

              <Link
                to="/about"
                className="inline-flex items-center px-7 py-3.5 rounded-full border border-brand-border bg-white text-brand-text text-sm font-semibold hover:border-brand-gold transition"
              >
                Our standards
              </Link>
            </div>

            {/* Preuves / réassurance */}
            <div className="mt-12 pt-8 border-t border-brand-border grid grid-cols-3 gap-4 max-w-lg">
              <div>
                <p className="text-2xl font-extrabold text-brand-text">99.8%</p>
                <p className="text-[11px] uppercase tracking-wider text-brand-muted mt-1">Purity verified</p>
              </div>
              <div>
                <p className="text-2xl font-extrabold text-brand-text">3rd Party</p>
                <p className="text-[11px] uppercase tracking-wider text-brand-muted mt-1">Lab tested</p>
              </div>
              <div>
                <p className="text-2xl font-extrabold text-brand-text">24/7</p>
                <p className="text-[11px] uppercase tracking-wider text-brand-muted mt-1">Expert support</p>
              </div>
            </div>
          </div>

          {/* COLONNE DROITE : BANNIÈRE PREMIUM */}
          <div className="lg:col-span-6 xl:col-span-7 relative">
            <div className="relative rounded-2rem p-1px bg-linear-to-br from-brand-gold/60 via-brand-border to-brand-green/40 shadow-2xl shadow-black/10">
              <div className="rounded-[calc(2rem-1px)] overflow-hidden bg-white">
                {/* Bannière desktop */}
                <img
                  src={bannerDesktop}
                  alt="Poly Pept — Premium Peptides"
                  className="hidden sm:block w-full h-auto object-cover"
                />
                {/* Bannière mobile */}
                <img
                  src={bannerMobile}
                  alt="Poly Pept — Premium Peptides"
                  className="block sm:hidden w-full h-auto object-cover"
                />
              </div>
            </div>

            {/* Badge flottant discret */}
            <div className="absolute -bottom-5 left-6 sm:left-8 bg-white border border-brand-border rounded-2xl px-5 py-3 shadow-xl flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-brand-green animate-pulse" />
              <div className="leading-tight">
                <p className="text-xs font-bold text-brand-text">Batch Verified</p>
                <p className="text-[10px] uppercase tracking-wider text-brand-muted">COA included</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}