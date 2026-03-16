import { useApp } from './context/AppContext';
import Topbar from './components/Topbar';
import Navbar from './components/Navbar';
import AdBanner from './components/AdBanner';
import Footer from './components/Footer';
import Toast from './components/Toast';
import BackToTop from './components/BackToTop';
import SearchOverlay from './components/SearchOverlay';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import DetailPage from './pages/DetailPage';
import CartPage from './pages/CartPage';
import './styles/globals.css';
import './App.css';

export default function App() {
  const { page } = useApp();
  const showAd = page === 'home' || page === 'products';

  return (
    <div className="app-root">
      {/* Fixed background mesh orbs */}
      <div className="mesh">
        <div className="orb o1" /><div className="orb o2" />
        <div className="orb o3" /><div className="orb o4" /><div className="orb o5" />
      </div>

      <Topbar />
      <Navbar />

      {showAd && <AdBanner />}

      <main>
        {page === 'home'     && <HomePage />}
        {page === 'products' && <ProductsPage />}
        {page === 'detail'   && <DetailPage />}
        {page === 'cart'     && <CartPage />}
      </main>

      <Footer />
      <Toast />
      <BackToTop />
      <SearchOverlay />
    </div>
  );
}
