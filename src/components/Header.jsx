import { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Link, useNavigate } from 'react-router-dom';
import logo from '../assets/logo.png';
import CategoryMegaMenu from './CategoryMegaMenu';
import ShopMegaMenu from './ShopMegaMenu';
import SaleMegaMenu from './SaleMegaMenu';
import DealsMegaMenu from './DealsMegaMenu';
import ContactMegaMenu from './ContactMegaMenu';
import SearchPreview from './SearchPreview';
import { useStore } from '../context/StoreContext';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [activeMenu, setActiveMenu] = useState(null);
  const [cartCount, setCartCount] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(0);
  const [visible, setVisible] = useState(true);

  const [searchOpen, setSearchOpen] = useState(false);
  const [headerHeight, setHeaderHeight] = useState(140);

  const headerRef = useRef(null);
  const closeTimer = useRef(null);
  const navigate = useNavigate();
  const { categories } = useStore();

  const openMenu = (menu) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setActiveMenu(menu);
  };

  const scheduleClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setActiveMenu(null), 250);
  };

  const goSearch = () => {
    const params = new URLSearchParams();
    if (searchQuery.trim()) params.set('search', searchQuery.trim());
    if (selectedCategory !== 'All Categories') params.set('category', selectedCategory);
    navigate(`/products?${params.toString()}`);
    setSearchOpen(false);
  };

  // Ouvre l'aperçu pendant la saisie et le ferme quand on quitte la recherche
  const searchAreaProps = {
    onFocus: () => setSearchOpen(true),
    onChange: () => setSearchOpen(true),
    onBlur: (e) => {
      if (!e.currentTarget.contains(e.relatedTarget)) setSearchOpen(false);
    },
    onKeyDown: (e) => {
      if (e.key === 'Escape') setSearchOpen(false);
    },
  };

  const preview = searchOpen && (
    <SearchPreview
      query={searchQuery}
      category={selectedCategory}
      onSelect={() => {
        setSearchOpen(false);
        setSearchQuery('');
      }}
      onSeeAll={goSearch}
    />
  );

  const readCounts = () => {
    try {
      const cart = JSON.parse(localStorage.getItem('hp_cart') || '[]');
      const wishlist = JSON.parse(localStorage.getItem('hp_wishlist') || '[]');
      setCartCount(cart.reduce((sum, i) => sum + (i.qty || 1), 0));
      setWishlistCount(wishlist.length);
    } catch {
      setCartCount(0);
      setWishlistCount(0);
    }
  };

  useEffect(() => {
    readCounts();
    window.addEventListener('cart-updated', readCounts);
    window.addEventListener('wishlist-updated', readCounts);
    window.addEventListener('storage', readCounts);
    return () => {
      window.removeEventListener('cart-updated', readCounts);
      window.removeEventListener('wishlist-updated', readCounts);
      window.removeEventListener('storage', readCounts);
    };
  }, []);

  // Mesurer le header pour que l'espaceur ait la même hauteur
  useEffect(() => {
    const observer = new ResizeObserver(() => {
      setHeaderHeight(headerRef.current.offsetHeight);
    });
    observer.observe(headerRef.current);
    return () => observer.disconnect();
  }, []);

  // Bloquer le défilement de la page quand le menu mobile est ouvert
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [mobileMenuOpen]);

  // Masquer le header au scroll vers le bas, réafficher vers le haut
  useEffect(() => {
    let lastY = window.scrollY;

    const onScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastY;

      if (delta > 8 && currentY > 80) {
        setVisible(false);
      } else if (delta < -8) {
        setVisible(true);
      }
      if (currentY < 10) setVisible(true);

      lastY = currentY;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Header fixe */}
      <header
        ref={headerRef}
        className={`fixed top-0 left-0 right-0 z-50 bg-white shadow-sm transition-transform duration-300 overflow-visible ${
          visible ? 'translate-y-0' : '-translate-y-full'
        }`}
      >
        {/* 1. TOP ANNOUNCEMENT BAR */}
        <div className="border-b border-brand-border bg-brand-ivory text-xs">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 h-9 flex items-center justify-between">
            <p className="tracking-wide text-brand-text">
              <span className="underline decoration-brand-red decoration-2 underline-offset-2 font-semibold">
                FREE SHIPPING
              </span>{' '}
              ON ORDERS OVER $1000! 🔥🔥🔥
            </p>
            <div className="hidden md:flex items-center gap-4 text-brand-muted">
              <Link to="/about" className="hover:text-brand-red transition">About Us</Link>
              <span className="text-brand-border">|</span>
              <Link to="/blog" className="hover:text-brand-red transition">Blog</Link>
              <span className="text-brand-border">|</span>
              <Link to="/contact" className="hover:text-brand-red transition">Contact Us</Link>
              <span className="text-brand-border">|</span>
              <Link to="/faqs" className="hover:text-brand-red transition">FAQs</Link>
            </div>
          </div>
        </div>

        {/* 2. MAIN HEADER BAR */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2.5 shrink-0 group">
            <img
              src={logo}
              alt="Poly Pept"
              className="h-11 w-auto transition-transform group-hover:scale-105"
            />
            <div className="leading-none">
              <span className="block text-xs uppercase tracking-widest text-brand-muted">
                Premium Peptides
              </span>
              <span className="text-2xl font-extrabold tracking-tight">
                <span className="text-brand-red">Poly</span>
                <span className="text-brand-green">PEP</span>
              </span>
            </div>
          </Link>

          {/* Search Bar (desktop) */}
          <div className="hidden lg:flex relative flex-1 max-w-2xl mx-6" {...searchAreaProps}>
            <div className="flex w-full items-center rounded-full border border-brand-border bg-brand-ivory focus-within:border-brand-green focus-within:ring-2 focus-within:ring-brand-green/20 transition">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="bg-transparent text-sm text-brand-text font-medium pl-5 pr-3 py-3 rounded-l-full outline-none cursor-pointer border-r border-brand-border"
              >
                <option>All Categories</option>
                {categories.map((c) => (
                  <option key={c._id || c.id || c.name}>{c.name}</option>
                ))}
              </select>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') goSearch(); }}
                placeholder="Search products..."
                className="flex-1 bg-transparent px-4 py-3 text-sm text-brand-text placeholder-brand-muted outline-none"
              />
              <button
                onClick={goSearch}
                className="mr-1 px-6 py-2.5 rounded-full bg-linear-to-r from-brand-red to-brand-green text-white text-sm font-semibold hover:opacity-95 transition shadow-sm"
              >
                Search
              </button>
            </div>
            {preview}
          </div>

          {/* Icons */}
          <div className="flex items-center gap-3 sm:gap-5 text-brand-text">
            <Link to="/account" className="flex items-center hover:text-brand-red transition" aria-label="Account">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
              </svg>
            </Link>

            <Link to="/wishlist" className="relative flex items-center hover:text-brand-red transition" aria-label="Wishlist">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
              </svg>
              <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-brand-green text-white text-xs font-bold flex items-center justify-center leading-none">
                {wishlistCount}
              </span>
            </Link>

            <Link to="/cart" className="relative flex items-center hover:text-brand-red transition" aria-label="Cart">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
              </svg>
              <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-brand-red text-white text-xs font-bold flex items-center justify-center leading-none">
                {cartCount}
              </span>
            </Link>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden ml-1 flex items-center"
              aria-label="Menu"
              aria-expanded={mobileMenuOpen}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
              </svg>
            </button>
          </div>
        </div>

        {/* Barre de recherche (mobile et tablette) */}
        <div className="lg:hidden px-4 sm:px-6 pb-3">
          <div className="relative" {...searchAreaProps}>
          <div className="flex w-full items-center rounded-full border border-brand-border bg-brand-ivory focus-within:border-brand-green">
            <input
              type="search"
              enterKeyHint="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') goSearch(); }}
              placeholder="Search products..."
              aria-label="Search products"
              className="flex-1 min-w-0 bg-transparent px-4 py-2.5 text-base text-brand-text placeholder-brand-muted outline-none"
            />
            <button
              onClick={goSearch}
              className="mr-1 shrink-0 px-4 py-2 rounded-full bg-linear-to-r from-brand-red to-brand-green text-white text-sm font-semibold"
            >
              Search
            </button>
          </div>
            {preview}
          </div>
        </div>

        {/* 3. CATEGORY NAVIGATION BAR */}
        <div className="bg-linear-to-r from-brand-red via-brand-red/95 to-brand-green text-white relative z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center relative">
            {/* SHOP BY CATEGORY */}
            <div
              onMouseEnter={() => openMenu('shop-by-category')}
              onMouseLeave={scheduleClose}
            >
              <Link
                to="/categories"
                onClick={() => setActiveMenu(null)}
                className="hidden md:flex items-center gap-2 bg-black/25 hover:bg-black/35 transition px-5 py-3.5 text-sm font-bold uppercase tracking-wider"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                </svg>
                Shop By Category
              </Link>
              <CategoryMegaMenu
                open={activeMenu === 'shop-by-category'}
                onClose={scheduleClose}
              />
            </div>

            <nav className="flex flex-wrap min-w-0 items-center gap-1 text-sm font-medium">
              <Link to="/" className="px-4 py-3.5 hover:bg-black/10 transition whitespace-nowrap">
                Home
              </Link>

              {/* SHOP */}
              <div
                onMouseEnter={() => openMenu('shop')}
                onMouseLeave={scheduleClose}
              >
                <Link
                  to="/products"
                  aria-haspopup="true"
                  onClick={() => setActiveMenu(null)}
                  className="px-4 py-3.5 hover:bg-black/10 transition flex items-center gap-1 whitespace-nowrap"
                >
                  Shop
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                  </svg>
                </Link>
                <ShopMegaMenu open={activeMenu === 'shop'} onClose={scheduleClose} />
              </div>

              {/* CATEGORIES (HOT) */}
              <div
                onMouseEnter={() => openMenu('categories')}
                onMouseLeave={scheduleClose}
              >
                <Link
                  to="/categories"
                  onClick={() => setActiveMenu(null)}
                  className="px-4 py-3.5 hover:bg-black/10 transition flex items-center gap-2 whitespace-nowrap"
                >
                  Categories
                  <span className="bg-white text-brand-red text-xs font-extrabold px-1.5 py-0.5 rounded uppercase">
                    Hot
                  </span>
                </Link>
                <CategoryMegaMenu
                  open={activeMenu === 'categories'}
                  onClose={scheduleClose}
                />
              </div>

              {/* PRODUCTS (SALE) */}
              <div
                onMouseEnter={() => openMenu('sale')}
                onMouseLeave={scheduleClose}
              >
                <Link
                  to="/products?tag=deal"
                  onClick={() => setActiveMenu(null)}
                  className="px-4 py-3.5 hover:bg-black/10 transition flex items-center gap-2 whitespace-nowrap"
                >
                  Products
                  <span className="bg-brand-gold text-black text-xs font-extrabold px-1.5 py-0.5 rounded uppercase">
                    Sale
                  </span>
                </Link>
                <SaleMegaMenu open={activeMenu === 'sale'} onClose={scheduleClose} />
              </div>

              {/* TOP DEALS */}
              <div
                onMouseEnter={() => openMenu('deals')}
                onMouseLeave={scheduleClose}
              >
                <Link
                  to="/deals"
                  onClick={() => setActiveMenu(null)}
                  className="px-4 py-3.5 hover:bg-black/10 transition flex items-center gap-1 whitespace-nowrap"
                >
                  Top Deals
                </Link>
                <DealsMegaMenu open={activeMenu === 'deals'} onClose={scheduleClose} />
              </div>

              {/* CONTACT US */}
              <div
                onMouseEnter={() => openMenu('contact')}
                onMouseLeave={scheduleClose}
              >
                <Link
                  to="/contact"
                  onClick={() => setActiveMenu(null)}
                  className="px-4 py-3.5 hover:bg-black/10 transition whitespace-nowrap"
                >
                  Contact Us
                </Link>
                <ContactMegaMenu open={activeMenu === 'contact'} onClose={scheduleClose} />
              </div>
            </nav>
          </div>
        </div>
      </header>

      {/* MOBILE MENU : affiché directement dans <body> grâce au portail */}
      {mobileMenuOpen && createPortal(
        <div className="lg:hidden fixed inset-0 z-60">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="absolute right-0 top-0 bottom-0 w-80 max-w-[85vw] bg-white p-6 overflow-y-auto overscroll-contain shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-brand-text">Categories</h3>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="text-brand-muted text-2xl p-1"
                aria-label="Close menu"
              >
                ×
              </button>
            </div>

            <ul className="space-y-2">
              {categories.map((c) => (
                <li key={c._id || c.id || c.name}>
                  <Link
                    to={`/products?category=${encodeURIComponent(c.name)}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-2 px-3 rounded-lg text-brand-text hover:bg-brand-ivory hover:text-brand-red transition"
                  >
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        </div>,
        document.body
      )}

      {/* Spacer pour compenser le header fixe */}
      <div style={{ height: headerHeight }} />
    </>
  );
}