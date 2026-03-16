import { useApp } from '../context/AppContext';
import './Navbar.css';

const NAV_LINKS = [
  { label: 'Home', action: 'home' },
  { label: 'Shop', cat: 'All' },
  { label: 'Skincare', cat: 'Skincare' },
  { label: 'Wellness', cat: 'Wellness' },
  { label: 'Hair', cat: 'Hair' },
  { label: 'Body', cat: 'Body' },
];

export default function Navbar() {
  const { goTo, navFilter, cartCount, activeFilter, page, setSearchOpen } = useApp();

  return (
    <nav className="navbar">
      <div className="logo" onClick={() => goTo('home')}>Verdure</div>

      <div className="navlinks">
        {NAV_LINKS.map(link => {
          const isActive = link.action
            ? page === 'home'
            : page === 'products' && activeFilter === link.cat;
          return (
            <a
              key={link.label}
              className={isActive ? 'nav-act' : ''}
              onClick={() => link.action ? goTo(link.action) : navFilter(link.cat)}
            >
              {link.label}
            </a>
          );
        })}
      </div>

      <div className="navr">
        <button className="nicn" onClick={() => setSearchOpen(true)} title="Search">🔍</button>
        <button className="nicn" onClick={() => alert('Wishlist coming soon!')}>♡</button>
        <button className="nicn">👤</button>
        <button className="cpill" onClick={() => goTo('cart')}>
          🛍 Cart <span className="cbadge">{cartCount}</span>
        </button>
      </div>
    </nav>
  );
}
