import { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { AD_SLIDES } from '../data/products';
import './AdBanner.css';

export default function AdBanner() {
  const { showDetail, navFilter } = useApp();
  const [idx, setIdx] = useState(0);
  const [running, setRunning] = useState(true);
  const timerRef = useRef(null);

  const total = AD_SLIDES.length;

  function goTo(n) {
    setIdx((n + total) % total);
    setRunning(false);
    setTimeout(() => setRunning(true), 50);
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => goTo(n + 1), 4800);
  }

  useEffect(() => {
    timerRef.current = setTimeout(() => goTo(1), 4800);
    return () => clearTimeout(timerRef.current);
  }, []);

  function handleCta(slide) {
    if (slide.productId !== null && slide.productId !== undefined) {
      showDetail(slide.productId, 'products');
    } else if (slide.filterCat) {
      navFilter(slide.filterCat);
    }
  }

  const slide = AD_SLIDES[idx];

  return (
    <div className="ad-banner">
      <div className="ad-track" style={{ transform: `translateX(-${idx * 100}%)` }}>
        {AD_SLIDES.map((s) => (
          <div key={s.id} className="ad-slide" style={{ background: s.bg }}>
            <div className="ad-glow" style={{ background: `radial-gradient(ellipse 60% 80% at 70% 50%, ${s.glow}, transparent 70%)` }} />
            <div className="ad-content">
              <div className="ad-left">
                <div className="ad-eyebrow" style={s.eyebrowStyle}>{s.eyebrow}</div>
                <div className="ad-h">
                  {s.title[0]}
                  <em style={{ background: s.titleAccent, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', fontStyle: 'italic' }}>
                    {s.title[1]}
                  </em>
                  {s.title[2]}
                </div>
                <p className="ad-p">
                  {s.desc}
                  {s.price && <> <strong style={{ color: 'var(--gold2)' }}>{s.price}</strong></>}
                  {s.oldPrice && <> <s style={{ opacity: 0.4 }}>{s.oldPrice}</s></>}
                </p>
                <div style={{ display: 'flex', gap: '0.8rem', alignItems: 'center', flexWrap: 'wrap' }}>
                  <button className="ad-cta" style={{ ...s.ctaStyle, color: '#fff' }} onClick={() => handleCta(s)}>
                    {s.cta}
                  </button>
                  <span className="ad-sub">Free shipping · Easy returns</span>
                </div>
              </div>
              <div className="ad-right">
                <div className="ad-imgbox">
                  <img src={s.img} alt={s.title[1]} loading="lazy" onLoad={e => e.target.classList.add('loaded')} />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button className="ad-arr ad-prev" onClick={() => goTo(idx - 1)}>‹</button>
      <button className="ad-arr ad-next" onClick={() => goTo(idx + 1)}>›</button>

      <div className="ad-dots">
        {AD_SLIDES.map((_, i) => (
          <button key={i} className={`ad-dot${i === idx ? ' on' : ''}`} onClick={() => goTo(i)} />
        ))}
      </div>

      <div className={`ad-progress${running ? ' running' : ''}`} key={`${idx}-${running}`} />
    </div>
  );
}
