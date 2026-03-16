import { useState } from 'react';
import { useApp } from '../context/AppContext';
import ProductCard from '../components/ProductCard';
import Stars from '../components/Stars';
import products from '../data/products';
import './DetailPage.css';

const RATE_LABELS = ['', 'Poor', 'Fair', 'Good', 'Very Good', 'Excellent'];

export default function DetailPage() {
  const { currentProductId, fromPage, goTo, addToCart } = useApp();
  const product = products.find(p => p.id === currentProductId);

  const [mainImg, setMainImg] = useState(0);
  const [activeSize, setActiveSize] = useState(0);
  const [qty, setQty] = useState(1);
  const [hoverRating, setHoverRating] = useState(0);
  const [selectedRating, setSelectedRating] = useState(0);
  const [reviewText, setReviewText] = useState('');
  const [userReviews, setUserReviews] = useState([]);

  if (!product) return null;

  const allReviews = [...product.reviews, ...userReviews];
  const avg = allReviews.reduce((a, r) => a + r.stars, 0) / allReviews.length;
  const disc = Math.round((1 - product.price / product.mrp) * 100);
  const related = products.filter(p => p.cat === product.cat && p.id !== product.id).slice(0, 4);

  function submitReview() {
    if (!selectedRating) { alert('Please select a star rating'); return; }
    if (!reviewText.trim()) { alert('Please write a review'); return; }
    setUserReviews(prev => [{ stars: selectedRating, text: reviewText, date: 'Just now' }, ...prev]);
    setReviewText('');
    setSelectedRating(0);
    setHoverRating(0);
  }

  return (
    <div className="detail-page">
      <button className="backb" onClick={() => goTo(fromPage === 'home' ? 'home' : 'products')}>
        ← Back to {fromPage === 'home' ? 'Home' : 'Shop'}
      </button>

      <div className="dtwrap">
        {/* LEFT — images + ingredients + rating */}
        <div className="detail-left">
          <div className="dimgbox">
            <img
              src={product.imgs[mainImg]}
              alt={product.name}
              onLoad={e => e.target.classList.add('loaded')}
            />
          </div>
          <div className="dthumbs">
            {product.imgs.map((src, i) => (
              <div
                key={i}
                className={`dthumb${i === mainImg ? ' act' : ''}`}
                onClick={() => setMainImg(i)}
              >
                <img src={src} alt={`thumb ${i + 1}`} loading="lazy" onLoad={e => e.target.classList.add('loaded')} />
              </div>
            ))}
          </div>

          <div className="ingcard">
            <div className="ingtit">🌿 Key Ingredients</div>
            <div className="ingp">{product.ingr}</div>
          </div>

          {/* STAR RATING WIDGET */}
          <div className="rate-section">
            <div className="rate-title">⭐ Rate this product</div>
            <div className="rate-stars">
              {[1,2,3,4,5].map(n => (
                <span
                  key={n}
                  className={`rate-star${(hoverRating || selectedRating) >= n ? ' sel' : ''}`}
                  onMouseEnter={() => setHoverRating(n)}
                  onMouseLeave={() => setHoverRating(0)}
                  onClick={() => setSelectedRating(n)}
                >★</span>
              ))}
            </div>
            <div className="rate-label">
              {(hoverRating || selectedRating)
                ? `${RATE_LABELS[hoverRating || selectedRating]} (${hoverRating || selectedRating}/5)`
                : 'Tap a star to rate'}
            </div>
            <textarea
              className="rate-review"
              placeholder="Share your experience with this product…"
              value={reviewText}
              onChange={e => setReviewText(e.target.value)}
            />
            <button className="rate-submit" onClick={submitReview}>Submit Review</button>

            <div className="review-list">
              {allReviews.map((r, i) => (
                <div key={i} className="review-item">
                  <div className="review-stars">
                    {'★'.repeat(r.stars)}{'☆'.repeat(5 - r.stars)}
                  </div>
                  <div className="review-text">{r.text}</div>
                  <div className="review-date">{r.date}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT — product info */}
        <div className="detail-right">
          <div className="dcat">{product.cat}</div>
          <div className="dname">{product.name}</div>

          <div className="drating-row">
            <Stars rating={avg} size={14} />
            <span>{avg.toFixed(1)} · {allReviews.length} review{allReviews.length !== 1 ? 's' : ''}</span>
          </div>

          <div className="dprow">
            <span className="dprice">₹{product.price.toLocaleString()}</span>
            <span className="dmrp">₹{product.mrp.toLocaleString()}</span>
            <span className="doff">{disc}% OFF</span>
          </div>

          <p className="ddesc">{product.desc}</p>

          <div className="szlbl">Size</div>
          <div className="sizes">
            {product.sizes.map((s, i) => (
              <div
                key={s}
                className={`sz${i === activeSize ? ' act' : ''}`}
                onClick={() => setActiveSize(i)}
              >{s}</div>
            ))}
          </div>

          <div className="qrow">
            <div className="qty">
              <button onClick={() => setQty(q => Math.max(1, q - 1))}>−</button>
              <span>{qty}</span>
              <button onClick={() => setQty(q => Math.min(10, q + 1))}>+</button>
            </div>
            <button className="addcart" onClick={() => addToCart(product.id, qty)}>
              Add to Basket
            </button>
          </div>

          <div className="trustrow">
            {['🌱 Vegan','🐰 Cruelty-free','♻️ Eco pack','🚚 Free ship ₹999+','↩️ 30-day returns'].map(t => (
              <div key={t} className="trust">{t}</div>
            ))}
          </div>
        </div>
      </div>

      {/* RELATED PRODUCTS */}
      {related.length > 0 && (
        <div className="related-section">
          <div className="eyebrow">You may also like</div>
          <div className="related-title">Related <em>Products</em></div>
          <div className="related-sub">From the same collection</div>
          <div className="related-grid">
            {related.map(p => <ProductCard key={p.id} product={p} context="detail" />)}
          </div>
        </div>
      )}
    </div>
  );
}
