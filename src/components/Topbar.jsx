import './Topbar.css';

export default function Topbar() {
  return (
    <div className="topbar">
      <span className="tb-offer">
        ✦ FREE SHIPPING ON ORDERS ABOVE ₹999 · USE CODE:{' '}
        <span className="tb-code">VERDURE20</span>
      </span>
      <div className="tb-links">
        <span>Download App</span>
        <span>Store Locator</span>
        <span>Track Order</span>
        <span>Help</span>
      </div>
    </div>
  );
}
