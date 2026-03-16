import { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import products from '../data/products';
import './SearchOverlay.css';

export default function SearchOverlay() {
  const { searchOpen, setSearchOpen, showDetail } = useApp();
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (searchOpen) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [searchOpen]);

  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') setSearchOpen(false); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [setSearchOpen]);

  const results = query.trim().length > 0
    ? products.filter(p =>
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.cat.toLowerCase().includes(query.toLowerCase()) ||
        p.desc.toLowerCase().includes(query.toLowerCase()) ||
        p.ingr.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  function handleSelect(id) {
    setSearchOpen(false);
    showDetail(id, 'products');
  }

  if (!searchOpen) return null;

  return (
    <div className="search-overlay" onClick={(e) => { if (e.target === e.currentTarget) setSearchOpen(false); }}>
      <div className="search-box">
        <span className="search-icon">🔍</span>
        <input
          ref={inputRef}
          className="search-inp"
          placeholder="Search products, ingredients…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          autoComplete="off"
        />
        <button className="search-close" onClick={() => setSearchOpen(false)}>✕</button>
      </div>
      <div className="search-hint">
        Press <kbd>Esc</kbd> to close
      </div>

      {query.trim().length === 0 && (
        <div className="search-empty">Start typing to search products…</div>
      )}

      {query.trim().length > 0 && results.length === 0 && (
        <div className="search-empty">No results for "<strong>{query}</strong>"</div>
      )}

      {results.length > 0 && (
        <div className="search-results">
          {results.map(p => (
            <div key={p.id} className="sr-card" onClick={() => handleSelect(p.id)}>
              <div className="sr-img">
                <img src={p.img} alt={p.name} loading="lazy" onLoad={e => e.target.classList.add('loaded')} />
              </div>
              <div className="sr-body">
                <div className="sr-cat">{p.cat}</div>
                <div className="sr-name">{p.name}</div>
                <div className="sr-price">₹{p.price.toLocaleString()}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
