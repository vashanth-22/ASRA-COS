import { useApp } from '../context/AppContext';
import ProductCard from '../components/ProductCard';
import products from '../data/products';
import './HomePage.css';

const CATEGORIES = [
  { emoji: '✨', name: 'Skincare', count: 48, cat: 'Skincare' },
  { emoji: '💧', name: 'Serums',   count: 22, cat: 'Skincare' },
  { emoji: '🧖', name: 'Masks',    count: 18, cat: 'Skincare' },
  { emoji: '🌺', name: 'Body Care',count: 35, cat: 'Body'     },
  { emoji: '🌾', name: 'Hair Care',count: 29, cat: 'Hair'     },
  { emoji: '🍃', name: 'Wellness', count: 15, cat: 'Wellness' },
];

export default function HomePage() {
  const { navFilter, showDetail } = useApp();
  const featured = products.slice(0, 8);

  return (
    <div className="home-page">
      {/* HERO */}
      <section className="hero">
        <div className="hero-left">
          <div className="htag">Ayurvedic · Spring 2025</div>
          <h1>
            Skincare rooted<br />
            in <span className="grn">earth's</span><br />
            <span className="grd">heritage</span>
          </h1>
          <p className="herp">
            Botanically-powered formulas crafted with ethically sourced ingredients.
            Centuries of Ayurvedic wisdom meets modern science for skin that truly thrives.
          </p>
          <div className="hbtns">
            <button className="bglow" onClick={() => navFilter('All')}>Shop Collection</button>
            <button className="bglass" onClick={() => navFilter('Best')}>View Bestsellers</button>
          </div>
          <div className="hstats">
            {[['200+','Products'],['50K+','Happy Skin'],['100%','Natural'],['4.9★','Rated']].map(([n,l]) => (
              <div key={l} className="st">
                <div className="sn">{n}</div>
                <div className="sl">{l}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="hvis">
          <div className="hring" />
          <div className="hring2" />
          <div className="horb">
            <img src="https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=400&q=80" alt="hero" onLoad={e => e.target.classList.add('loaded')} />
          </div>
          {[
            { id: 0, badge: 'Bestseller', emoji: '🌿', name: 'Forest Serum',  price: '₹3,999', cls: 'fc1' },
            { id: 2, badge: 'New',        emoji: '🌸', name: 'Rose Elixir',   price: '₹2,999', cls: 'fc2' },
            { id: 3, badge: null,         emoji: '🍃', name: 'Matcha Mask',   price: '₹2,499', cls: 'fc3' },
          ].map(f => (
            <div key={f.id} className={`fcard ${f.cls}`} onClick={() => showDetail(f.id, 'home')}>
              {f.badge && <div className="fbdg">{f.badge}</div>}
              <div className="femoji">{f.emoji}</div>
              <div className="fname">{f.name}</div>
              <div className="fprice">{f.price}</div>
            </div>
          ))}
        </div>
      </section>

      {/* PROMO STRIP */}
      <div className="pstrip">
        {['Min 20% Off — All Skincare','Buy 2 Get 1 Free — Serums','Extra 20% Off · Code: VERDURE20','Free Gift on Orders ₹2,499+'].map(t => (
          <div key={t} className="pi"><div className="pdot" />{t}</div>
        ))}
      </div>

      {/* CATEGORIES */}
      <section className="sec">
        <div className="eyebrow">Shop by Category</div>
        <div className="stitle">Find your <em>ritual</em></div>
        <div className="ssub">Curated botanical beauty by skin concern</div>
        <div className="catrow">
          {CATEGORIES.map(c => (
            <div key={c.name} className="catcard" onClick={() => navFilter(c.cat)}>
              <span className="catem">{c.emoji}</span>
              <div className="catnm">{c.name}</div>
              <div className="catct">{c.count} products</div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="pgrid-wrap">
        <div className="eyebrow">Featured</div>
        <div className="stitle" style={{ marginBottom: '0.3rem' }}>Bestselling <em>naturals</em></div>
        <div className="ssub">Loved by thousands, crafted with Ayurvedic care</div>
        <div className="pgrid">
          {featured.map(p => <ProductCard key={p.id} product={p} context="home" />)}
        </div>
      </section>
    </div>
  );
}
