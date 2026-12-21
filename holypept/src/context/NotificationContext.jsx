import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { products } from '../data/products';
import logo from '../assets/logo.webp';

const NotificationContext = createContext();

export function NotificationProvider({ children }) {
  const [notifications, setNotifications] = useState([]);

  const remove = useCallback(
    (id) => setNotifications((prev) => prev.filter((n) => n.id !== id)),
    []
  );

  const notify = useCallback((message, type = 'info', product = null) => {
    const id = Date.now() + Math.random();
    setNotifications((prev) => [
      ...prev.slice(-2), // max 3 notifications à l'écran
      {
        id,
        message,
        type,
        product: product || null,
        image: logo,
        timestamp: new Date(),
      },
    ]);
    setTimeout(() => remove(id), 6000);
  }, [remove]);

  // Notifications automatiques aléatoires (ventes + infos peptides)
  useEffect(() => {
    const cities = ['Paris', 'London', 'Berlin', 'Madrid', 'Milan', 'Zurich', 'Brussels'];
    const names = ['Alex M.', 'Sophie L.', 'Daniel R.', 'Chloe B.', 'Liam K.', 'Nora S.'];

    const interval = setInterval(() => {
      const randomProduct = products[Math.floor(Math.random() * products.length)];
      const randomCity = cities[Math.floor(Math.random() * cities.length)];
      const randomName = names[Math.floor(Math.random() * names.length)];
      const isSale = Math.random() > 0.4;

      if (isSale) {
        notify(
          `${randomName} from ${randomCity} just purchased ${randomProduct.name}`,
          'sale',
          randomProduct
        );
      } else {
        notify(
          `${randomProduct.name} — ${randomProduct.purity} purity, verified by independent lab analysis.`,
          'info',
          randomProduct
        );
      }
    }, 12000); // toutes les 12 secondes

    return () => clearInterval(interval);
  }, [notify]);

  return (
    <NotificationContext.Provider value={{ notify, notifications, remove }}>
      {children}
      <NotificationPopup />
    </NotificationContext.Provider>
  );
}

export const useNotification = () => useContext(NotificationContext);

function NotificationPopup() {
  const { notifications, remove } = useContext(NotificationContext);

  const accent = {
    success: 'border-brand-green/30',
    info: 'border-brand-border',
    sale: 'border-brand-gold/40',
    error: 'border-brand-red/30',
  };

  const badge = {
    success: 'bg-brand-green/10 text-brand-green',
    info: 'bg-brand-ivory text-brand-muted',
    sale: 'bg-brand-gold/10 text-brand-gold',
    error: 'bg-brand-red/10 text-brand-red',
  };

  const label = {
    success: 'Verified',
    info: 'Peptide Insight',
    sale: 'New Order',
    error: 'Alert',
  };

  return (
    <div className="fixed bottom-6 right-6 z-100 flex flex-col gap-3 w-80 max-w-[calc(100vw-3rem)]">
      {notifications.map((n) => (
        <div
          key={n.id}
          className={`bg-white border ${accent[n.type] || accent.info} rounded-2xl shadow-2xl overflow-hidden animate-slide-in flex`}
        >
          {/* Image produit */}
          <div className="w-20 shrink-0 bg-brand-ivory flex items-center justify-center border-r border-brand-border">
            <img
              src={n.image}
              alt={n.product?.name || 'Poly Pept'}
              className="w-14 h-14 object-contain"
            />
          </div>

          {/* Contenu */}
          <div className="flex-1 p-3.5 min-w-0">
            <div className="flex items-center justify-between gap-2">
              <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full ${badge[n.type] || badge.info}`}>
                {label[n.type] || 'Info'}
              </span>
              <button
                onClick={() => remove(n.id)}
                className="text-brand-muted hover:text-brand-text transition text-base leading-none"
                aria-label="Close notification"
              >
                ×
              </button>
            </div>

            {n.product && (
              <p className="mt-1.5 text-xs font-bold text-brand-text truncate">
                {n.product.name}
              </p>
            )}

            <p className="mt-1 text-xs text-brand-muted leading-snug line-clamp-2">
              {n.message}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}