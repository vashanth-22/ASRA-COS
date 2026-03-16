import { useApp } from '../context/AppContext';
import ProductCard from '../components/ProductCard';
import products from '../data/products';
import './ProductsPage.css';

const FILTERS = ['All','Skincare','Body','Hair','Wellness','New','Best'];
const FILTER_LABELS = { All:'All', Skincare:'Skincare', Body:'Body', Hair:'Hair', Wellness:'Wellness', New:'New Arrivals', Best:'Bestsellers' };

export default function ProductsPage() {
  const { activeFilter, setActiveFilter, goTo } = useApp();

  const filtered = products.filter(p => {
    if (activeFilter === 'All')  return true;
    if (activeFilter === 'New')  return p.badge === 'New';
    if (activeFilter === 'Best') return p.badge === 'Bestseller' || p.badge === 'Fan Fave';
    return p.cat === activeFilter;
  });

  const title = FILTER_LABELS[activeFilter] ?? activeFilter;

  return (
    <div className="products-page">
      <div className="phdr">
        <div className="phdr-ey">Our Collection</div>
        <div className="phdr-t">{title}</div>
        <div className="bcrumb">
          <span onClick={() => goTo('home')}>Home</span> / {title}
        </div>
      </div>

      <div className="fbar">
        <span className="flbl">Filter:</span>
        {FILTERS.map(f => (
          <button
            key={f}
            className={`fchip${activeFilter === f ? ' act' : ''}`}
            onClick={() => setActiveFilter(f)}
          >
            {FILTER_LABELS[f]}
          </button>
        ))}
      </div>

      <div className="pgrid-wrap">
        {filtered.length === 0
          ? <div className="no-products">No products found in this category.</div>
          : <div className="pgrid">
              {filtered.map(p => <ProductCard key={p.id} product={p} context="products" />)}
            </div>
        }
      </div>
    </div>
  );
}
