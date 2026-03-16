import { useApp } from '../context/AppContext';
import './Footer.css';

export default function Footer() {
  const { navFilter, showToast } = useApp();

  return (
    <footer className="footer">
      <div className="footer-glow" />
      <div className="footer-top">
        <div className="footer-brand">
          <span className="flogo">Verdure</span>
          <p>Where ancient Ayurvedic wisdom meets modern science. Every formula is crafted with ethically sourced botanicals and deep respect for the earth.</p>
          <div className="footer-social">
            <div className="soc-btn">𝕏</div>
            <div className="soc-btn">📸</div>
            <div className="soc-btn">▶</div>
            <div className="soc-btn">📌</div>
          </div>
        </div>

        <div className="footer-col">
          <h4>Shop</h4>
          <ul>
            <li><a onClick={() => navFilter('All')}>All Products</a></li>
            <li><a onClick={() => navFilter('Skincare')}>Skincare</a></li>
            <li><a onClick={() => navFilter('Skincare')}>Serums</a></li>
            <li><a onClick={() => navFilter('Body')}>Body Care</a></li>
            <li><a onClick={() => navFilter('Hair')}>Hair Care</a></li>
            <li><a onClick={() => navFilter('Wellness')}>Wellness</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Company</h4>
          <ul>
            <li><a>Our Story</a></li>
            <li><a>Sustainability</a></li>
            <li><a>Ingredients</a></li>
            <li><a>Blog</a></li>
            <li><a>Press</a></li>
            <li><a>Careers</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Support</h4>
          <ul>
            <li><a>Track Order</a></li>
            <li><a>Returns</a></li>
            <li><a>FAQs</a></li>
            <li><a onClick={() => showToast('📞 Call us: +91 98765 43210')}>Contact Us</a></li>
            <li><a>Store Locator</a></li>
            <li><a onClick={() => showToast('🎁 Gift cards coming soon!')}>Gift Cards</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-newsletter">
        <div className="nl-left">
          <h3>Join the <em>Verdure</em> Circle</h3>
          <p>Early access, rituals, exclusive offers — delivered to your inbox.</p>
        </div>
        <div className="nl-form">
          <input className="nl-input" placeholder="Your email address" id="nl-inp" />
          <button className="nl-btn" onClick={() => {
            const v = document.getElementById('nl-inp')?.value?.trim();
            if (v && v.includes('@')) { showToast('🌿 Welcome to the Verdure Circle!'); document.getElementById('nl-inp').value = ''; }
            else showToast('❌ Please enter a valid email');
          }}>Subscribe</button>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-copy">© 2025 Verdure Beauty Pvt. Ltd. · Made with 🌿 in India</div>
        <div className="footer-badges">
          <div className="fbadge">🌱 Vegan</div>
          <div className="fbadge">🐰 Cruelty-Free</div>
          <div className="fbadge">♻️ Eco Packaging</div>
          <div className="fbadge">🔒 Secure</div>
        </div>
        <div className="footer-legal">
          <a>Privacy Policy</a>
          <a>Terms of Use</a>
          <a>Cookies</a>
        </div>
      </div>
    </footer>
  );
}
