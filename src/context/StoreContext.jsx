import { createContext, useContext, useState, useEffect } from 'react';
import { api } from '../lib/api';

const StoreContext = createContext();

export function StoreProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [partners, setPartners] = useState([]);
  const [banners, setBanners] = useState({ desktop: [], mobile: [] });
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        const [p, c, pt, b, w] = await Promise.all([
          api.getProducts(),
          api.getCategories(),
          api.getPartners(),
          api.getBanners(),
          api.getWhatsapp().catch(() => ({ number: '' })),
        ]);
        setProducts(p);
        setCategories(c);
        setPartners(pt);
        setBanners({
          desktop: Array.isArray(b?.desktop) ? b.desktop : b?.desktop ? [b.desktop] : [],
          mobile: Array.isArray(b?.mobile) ? b.mobile : b?.mobile ? [b.mobile] : [],
        });
        setWhatsappNumber(w?.number || '');
      } catch (err) {
        console.error('Store load error:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const addProduct = async (data) => {
    const created = await api.createProduct(data);
    setProducts((prev) => [created, ...prev]);
    return created;
  };

  const updateProduct = async (id, updates) => {
    const updated = await api.updateProduct(id, updates);
    setProducts((prev) => prev.map((p) => (p._id === id || p.id === id ? updated : p)));
    return updated;
  };

  const deleteProduct = async (id) => {
    await api.deleteProduct(id);
    setProducts((prev) => prev.filter((p) => p._id !== id && p.id !== id));
  };

  const likeProduct = async (id) => {
    const updated = await api.likeProduct(id);
    setProducts((prev) => prev.map((p) => (p._id === id || p.id === id ? updated : p)));
  };

  const addCategory = async (data) => {
    const created = await api.createCategory(data);
    setCategories((prev) => [...prev, created]);
  };

  const updateCategory = async (id, updates) => {
    const updated = await api.updateCategory(id, updates);
    setCategories((prev) => prev.map((c) => (c._id === id || c.id === id ? updated : c)));
  };

  const deleteCategory = async (id) => {
    await api.deleteCategory(id);
    setCategories((prev) => prev.filter((c) => c._id !== id && c.id !== id));
  };

  const addPartner = async (data) => {
    const created = await api.createPartner(data);
    setPartners((prev) => [...prev, created]);
  };

  const deletePartner = async (id) => {
    await api.deletePartner(id);
    setPartners((prev) => prev.filter((p) => p._id !== id && p.id !== id));
  };

  const updateBanners = async (data) => {
    const payload = {
      desktop: Array.isArray(data.desktop) ? data.desktop : banners.desktop,
      mobile: Array.isArray(data.mobile) ? data.mobile : banners.mobile,
    };
    const updated = await api.updateBanners(payload);
    setBanners({
      desktop: Array.isArray(updated?.desktop) ? updated.desktop : updated?.desktop ? [updated.desktop] : [],
      mobile: Array.isArray(updated?.mobile) ? updated.mobile : updated?.mobile ? [updated.mobile] : [],
    });
  };

  const updateWhatsapp = async (number) => {
    const updated = await api.updateWhatsapp(number);
    setWhatsappNumber(updated?.number || '');
    return updated;
  };

  return (
    <StoreContext.Provider
      value={{
        products, categories, partners, banners, loading, error,
        whatsappNumber, updateWhatsapp,
        addProduct, updateProduct, deleteProduct, likeProduct,
        addCategory, updateCategory, deleteCategory,
        addPartner, deletePartner,
        updateBanners,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export const useStore = () => useContext(StoreContext);