import { useState, useEffect } from 'react';
import './BackToTop.css';

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handler = () => setVisible(window.scrollY > 400);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <div className={`btt ${visible ? 'vis' : ''}`} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
      <div className="btt-ring" />
      <div className="btt-btn"><div className="btt-arrow">↑</div></div>
      <div className="btt-label">Back to Top</div>
    </div>
  );
}
