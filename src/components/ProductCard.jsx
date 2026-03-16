import { useState } from 'react';
import { useApp } from '../context/AppContext';
import Stars from './Stars';
import './ProductCard.css';

export default function ProductCard({ product, context = 'home' }) {
  const { addToCart, toggleWishlist, wishlist, showDetail } = useApp();
  const [imgLoaded, setImgLoaded] = useState(false);
  const [added, setAdded] = useState(false);

  const disc = Math.round((1 - product.price / product.mrp) * 100);
  const isWished = wishlist.has(product.id);
  const badgeCls = `pbadge${product.badge === 'New' ? ' sage' : ''}`;

  function handleAdd(e) {
    e.stopPropagation();
    addToCart(product.id);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  }

  function handleWish(e) {
    e.stopPropagation();
    toggleWishlist(product.id);
  }

  return (
    <div className="pcard" onClick={() => showDetail(product.id, context)}>
      <div className="pimg">
        {product.badge && <div className={badgeCls}>{product.badge}</div>}
        <button className={`pwish${isWished ? ' liked' : ''}`} onClick={handleWish}>
          {isWished ? '♥' : '♡'}
        </button>
        <img
          src={product.img}
          alt={product.name}
          loading="lazy"
          className={imgLoaded ? 'loaded' : ''}
          onLoad={() => setImgLoaded(true)}
        />
      </div>

      <div className="pbody">
        <div className="pcat">{product.cat}</div>
        <div className="pstars">
          <Stars rating={product.rat} size={11} />
          <span className="rcount">{product.rat} ({product.rev})</span>
        </div>
        <div className="pname">{product.name}</div>
        <div className="pdesc">{product.desc.substring(0, 68)}…</div>
        <div className="pfoot">
          <div>
            <span className="ppr">₹{product.price.toLocaleString()}</span>
            <span className="pmrp">₹{product.mrp.toLocaleString()}</span>
            <span className="poff">{disc}% OFF</span>
          </div>
          <button
            className={`padd${added ? ' added' : ''}`}
            onClick={handleAdd}
          >
            {added ? '✓ Added' : '+ Add'}
          </button>
        </div>
      </div>
    </div>
  );
}
