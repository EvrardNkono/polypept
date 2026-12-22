import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { NotificationProvider } from './context/NotificationContext';
import { StoreProvider } from './context/StoreContext';
import ScrollToTop from './components/ScrollToTop';
import Header from './components/Header';
import Footer from './components/Footer';
import Benefits from './components/Benefits';
import BrowseByType from './components/BrowseByType';
import Partners from './components/Partners';
import Home from './components/Home';
import Shop from './components/Shop';
import ProductDetail from './components/ProductDetail';
import Categories from './components/Categories';
import About from './components/About';
import Blog from './components/Blog';
import Contact from './components/Contact';
import Faqs from './components/Faqs';
import Deals from './components/Deals';
import Wishlist from './components/Wishlist';
import Account from './components/Account';
import Cart from './components/Cart';
import Checkout from './components/Checkout';
import AdminDashboard from './components/AdminDashboard';
import WhatsAppPopup from './components/WhatsAppPopup';

function AppShell() {
  const location = useLocation();
  const hideExtras = ['/contact', '/about'].some((p) =>
    location.pathname.startsWith(p)
  );

  return (
    <div className="min-h-screen flex flex-col bg-brand-ivory text-brand-text">
      <Header />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Shop />} />
          <Route path="/products/:id" element={<ProductDetail />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/about" element={<About />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/faqs" element={<Faqs />} />
          <Route path="/deals" element={<Deals />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/account" element={<Account />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
        </Routes>
      </main>
      {!hideExtras && (
        <>
          <Benefits />
          <BrowseByType />
          <Partners />
        </>
      )}
      <Footer />
    </div>
  );
}

function App() {
  return (
    <NotificationProvider>
      <StoreProvider>
        <Router>
          <ScrollToTop />
          <Routes>
            {/* Dashboard Admin : sans header, footer, benefits, partners */}
            <Route path="/admin" element={<AdminDashboard />} />

            {/* Tout le reste du site */}
            <Route path="/*" element={<AppShell />} />
          </Routes>

          {/* Popup WhatsApp global (toutes les pages) */}
          <WhatsAppPopup />
        </Router>
      </StoreProvider>
    </NotificationProvider>
  );
}

export default App;