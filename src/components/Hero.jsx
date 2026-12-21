import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { useNotification } from '../context/NotificationContext';

export default function Hero() {
  const { banners } = useStore();
  const { notify } = useNotification();

  const desktopBanners = banners.desktop || [];
  const mobileBanners = banners.mobile || [];

  const [desktopIndex, setDesktopIndex] = useState(0);
  const [mobileIndex, setMobileIndex] = useState(0);

  useEffect(() => {
    if (desktopBanners.length <= 1) return;
    const timer = setInterval(() => {
      setDesktopIndex((i) => (i + 1) % desktopBanners.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [desktopBanners.length]);

  useEffect(() => {
    if (mobileBanners.length <= 1) return;
    const timer = setInterval(() => {
      setMobileIndex((i) => (i + 1) % mobileBanners.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [mobileBanners.length]);

  return (
    <section className="relative bg-brand-ivory border-b border-brand-border">
      {/* Bannière plein cadre */}
      <div className="relative w-full h-[60vh] min-h-[420px] max-h-[720px] overflow-hidden">
        {/* Desktop */}
        <div className="hidden sm:block absolute inset-0">
          {desktopBanners.length > 0 ? (
            desktopBanners.map((src, i) => (
              <img
                key={i}
                src={src}
                alt={`Banner ${i + 1}`}
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
                  i === desktopIndex ? 'opacity-100' : 'opacity-0'
                }`}
              />
            ))
          ) : (
            <div className="w-full h-full flex items-center justify-center text-brand-muted">
              No desktop banner
            </div>
          )}
        </div>

        {/* Mobile */}
        <div className="block sm:hidden absolute inset-0">
          {mobileBanners.length > 0 ? (
            mobileBanners.map((src, i) => (
              <img
                key={i}
                src={src}
                alt={`Banner ${i + 1}`}
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
                  i === mobileIndex ? 'opacity-100' : 'opacity-0'
                }`}
              />
            ))
          ) : (
            <div className="w-full h-full flex items-center justify-center text-brand-muted">
              No mobile banner
            </div>
          )}
        </div>

        {/* Voile sombre en bas pour lisibilité du bouton */}
        <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent pointer-events-none" />

        {/* Boutons posés sur la bannière */}
        <div className="absolute inset-x-0 bottom-8 sm:bottom-12 flex flex-col sm:flex-row items-center justify-center gap-4 px-6">
          <Link
            to="/products"
            onClick={() => notify('✨ Exploring the Poly Pept collection', 'info')}
            className="inline-flex items-center justify-center gap-2 px-10 py-5 rounded-full bg-brand-red text-white text-base sm:text-lg font-extrabold uppercase tracking-wider hover:bg-brand-text transition shadow-2xl shadow-black/40 border-2 border-white/80"
          >
            Shop the collection
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </Link>

          <Link
            to="/about"
            className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-white/95 text-brand-text text-sm sm:text-base font-semibold hover:bg-white transition shadow-xl"
          >
            Our standards
          </Link>
        </div>
      </div>
    </section>
  );
}