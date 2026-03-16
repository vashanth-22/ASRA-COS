import { createContext, useContext, useState, useCallback } from 'react';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [page, setPage] = useState('home');          // 'home' | 'products' | 'detail' | 'cart'
  const [activeFilter, setActiveFilter] = useState('All');
  const [currentProductId, setCurrentProductId] = useState(null);
  const [fromPage, setFromPage] = useState('home');
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState(new Set());
  const [toast, setToast] = useState({ msg: '', visible: false });
  const [searchOpen, setSearchOpen] = useState(false);

  // ── Toast ──
  const showToast = useCallback((msg) => {
    setToast({ msg, visible: true });
    setTimeout(() => setToast({ msg: '', visible: false }), 2800);
  }, []);

  // ── Navigation ──
  const goTo = useCallback((p) => {
    setPage(p);
    window.scrollTo(0, 0);
  }, []);

  const navFilter = useCallback((cat) => {
    setActiveFilter(cat);
    setPage('products');
    window.scrollTo(0, 0);
  }, []);

  const showDetail = useCallback((id, from = 'home') => {
    setCurrentProductId(id);
    setFromPage(from);
    setPage('detail');
    window.scrollTo(0, 0);
  }, []);

  // ── Cart ──
  const addToCart = useCallback((id, qty = 1) => {
    setCart(prev => {
      const ex = prev.find(i => i.id === id);
      if (ex) return prev.map(i => i.id === id ? { ...i, qty: i.qty + qty } : i);
      return [...prev, { id, qty }];
    });
    showToast('🌿 Added to basket!');
  }, [showToast]);

  const updateCartQty = useCallback((id, delta) => {
    setCart(prev => {
      const updated = prev.map(i => i.id === id ? { ...i, qty: i.qty + delta } : i);
      return updated.filter(i => i.qty > 0);
    });
  }, []);

  const removeFromCart = useCallback((id) => {
    setCart(prev => prev.filter(i => i.id !== id));
  }, []);

  const cartCount = cart.reduce((a, i) => a + i.qty, 0);

  // ── Wishlist ──
  const toggleWishlist = useCallback((id) => {
    setWishlist(prev => {
      const next = new Set(prev);
      if (next.has(id)) { next.delete(id); showToast('Removed from wishlist'); }
      else { next.add(id); showToast('♥ Added to wishlist!'); }
      return next;
    });
  }, [showToast]);

  return (
    <AppContext.Provider value={{
      page, goTo, navFilter, showDetail,
      activeFilter, setActiveFilter,
      currentProductId, fromPage,
      cart, addToCart, updateCartQty, removeFromCart, cartCount,
      wishlist, toggleWishlist,
      toast, showToast,
      searchOpen, setSearchOpen,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
