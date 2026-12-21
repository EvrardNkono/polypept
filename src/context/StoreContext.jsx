import { createContext, useContext, useState, useEffect } from 'react';
import { products as initialProducts } from '../data/products';

const StoreContext = createContext();

const initialCategories = [
  { id: 'recovery', name: 'Recovery', image: '/images/recovery.jpg', desc: 'Tissue repair and regeneration compounds.' },
  { id: 'research', name: 'Research', image: '/images/research.jpg', desc: 'Reference-grade peptides.' },
  { id: 'longevity', name: 'Longevity', image: '/images/longevity.jpg', desc: 'Cellular aging and vitality.' },
  { id: 'performance', name: 'Performance', image: '/images/performance.jpg', desc: 'Performance & secretagogues.' },
  { id: 'skin', name: 'Skin & Repair', image: '/images/skin.jpg', desc: 'Copper peptides & skin research.' },
  { id: 'immunity', name: 'Immunity', image: '/images/immunity.jpg', desc: 'Immune modulation.' },
];

const initialPartners = [
  { id: 1, name: 'Partner 01', logo: '/assets/partner1.png' },
  { id: 2, name: 'Partner 02', logo: '/assets/partner2.webp' },
  { id: 3, name: 'Partner 03', logo: '/assets/partner3.png' },
  { id: 4, name: 'Partner 04', logo: '/assets/partner4.jpg' },
  { id: 5, name: 'Partner 05', logo: '/assets/partner5.jpg' },
  { id: 6, name: 'Partner 06', logo: '/assets/partner6.png' },
  { id: 7, name: 'Partner 07', logo: '/assets/partner7.png' },
];

const initialBanners = {
  desktop: '/assets/bannerdesktop.webp',
  mobile: '/assets/bannermobile.webp',
};

export function StoreProvider({ children }) {
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem('hp_products');
    return saved ? JSON.parse(saved) : initialProducts.map((p) => ({
      ...p,
      likes: p.reviews || 0,
    }));
  });

  const [categories, setCategories] = useState(() => {
    const saved = localStorage.getItem('hp_categories');
    return saved ? JSON.parse(saved) : initialCategories;
  });

  const [partners, setPartners] = useState(() => {
    const saved = localStorage.getItem('hp_partners');
    return saved ? JSON.parse(saved) : initialPartners;
  });

  const [banners, setBanners] = useState(() => {
    const saved = localStorage.getItem('hp_banners');
    return saved ? JSON.parse(saved) : initialBanners;
  });

  useEffect(() => { localStorage.setItem('hp_products', JSON.stringify(products)); }, [products]);
  useEffect(() => { localStorage.setItem('hp_categories', JSON.stringify(categories)); }, [categories]);
  useEffect(() => { localStorage.setItem('hp_partners', JSON.stringify(partners)); }, [partners]);
  useEffect(() => { localStorage.setItem('hp_banners', JSON.stringify(banners)); }, [banners]);

  // PRODUITS
  const addProduct = (product) => {
    const newProduct = {
      ...product,
      id: product.id || product.name.toLowerCase().replace(/\s+/g, '-'),
      rating: Number(product.rating) || 4.5,
      reviews: Number(product.reviews) || 0,
      likes: Number(product.likes) || 0,
      tags: product.tags || [],
    };
    setProducts((prev) => [newProduct, ...prev]);
  };

  const updateProduct = (id, updates) => {
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, ...updates } : p)));
  };

  const deleteProduct = (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  const likeProduct = (id) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, likes: (p.likes || 0) + 1 } : p))
    );
  };

  // CATÉGORIES
  const addCategory = (cat) => {
    setCategories((prev) => [...prev, { ...cat, id: cat.id || cat.name.toLowerCase().replace(/\s+/g, '-') }]);
  };
  const updateCategory = (id, updates) => {
    setCategories((prev) => prev.map((c) => (c.id === id ? { ...c, ...updates } : c)));
  };
  const deleteCategory = (id) => {
    setCategories((prev) => prev.filter((c) => c.id !== id));
  };

  // PARTENAIRES
  const addPartner = (partner) => {
    setPartners((prev) => [...prev, { ...partner, id: Date.now() }]);
  };
  const deletePartner = (id) => {
    setPartners((prev) => prev.filter((p) => p.id !== id));
  };
  const updatePartner = (id, updates) => {
    setPartners((prev) => prev.map((p) => (p.id === id ? { ...p, ...updates } : p)));
  };

  // BANNIÈRES
  const updateBanners = (updates) => {
    setBanners((prev) => ({ ...prev, ...updates }));
  };

  return (
    <StoreContext.Provider
      value={{
        products, addProduct, updateProduct, deleteProduct, likeProduct,
        categories, addCategory, updateCategory, deleteCategory,
        partners, addPartner, updatePartner, deletePartner,
        banners, updateBanners,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export const useStore = () => useContext(StoreContext);