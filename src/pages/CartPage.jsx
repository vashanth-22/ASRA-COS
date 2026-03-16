import { useApp } from '../context/AppContext';
import products from '../data/products';
import './CartPage.css';

export default function CartPage() {
  const { cart, updateCartQty, removeFromCart, goTo, showToast } = useApp();

  const sub    = cart.reduce((a, i) => a + products[i.id].price * i.qty, 0);
  const disc   = Math.round(sub * 0.1);
  const gst    = Math.round((sub - disc) * 0.18);
  const ship   = sub >= 999 ? 0 : 99;
  const total  = sub - disc + gst + ship;
  const count  = cart.reduce((a, i) => a + i.qty, 0);

  function applyPromo() {
    const v = document.getElementById('promo-inp')?.value?.trim().toUpperCase();
    showToast(v === 'VERDURE20' ? '✅ 20% discount applied!' : '❌ Invalid promo code');
  }

  return (
    <div className="cart-page">
      <div className="cwrap">
        {/* LEFT */}
        <div>
          <div className="ctitle">Your Basket</div>
          <div className="csub">{count} item{count !== 1 ? 's' : ''} in your basket</div>

          <div className="csteps">
            {['Cart','Shipping','Payment','Confirm'].map((s, i) => (
              <div key={s} className={`cstep${i === 0 ? ' act' : ''}`}>{s}</div>
            ))}
          </div>

          {cart.length === 0 ? (
            <div className="empty-cart">
              <h3>Your basket is empty</h3>
              <p>Discover our botanical collection</p>
              <button className="bglow" onClick={() => goTo('products')}>Shop Now</button>
            </div>
          ) : cart.map(item => {
            const p = products[item.id];
            return (
              <div key={item.id} className="citem">
                <div className="ciimg">
                  <img src={p.img} alt={p.name} loading="lazy" onLoad={e => e.target.classList.add('loaded')} />
                </div>
                <div className="ci-info">
                  <div className="cinm">{p.name}</div>
                  <div className="cisub">{p.cat} · Qty {item.qty}</div>
                  <div className="qty">
                    <button onClick={() => updateCartQty(item.id, -1)}>−</button>
                    <span>{item.qty}</span>
                    <button onClick={() => updateCartQty(item.id, 1)}>+</button>
                  </div>
                </div>
                <div className="cipr">₹{(p.price * item.qty).toLocaleString()}</div>
                <button className="cirm" onClick={() => removeFromCart(item.id)}>×</button>
              </div>
            );
          })}
        </div>

        {/* RIGHT — summary */}
        <div>
          <div className="sumcard">
            <div className="sumtit">Order Summary</div>
            <div className="sumrow"><span>Subtotal</span><span>₹{sub.toLocaleString()}</span></div>
            <div className="sumrow"><span>Discount (10%)</span><span className="disc-val">−₹{disc.toLocaleString()}</span></div>
            <div className="sumrow"><span>Shipping</span><span>{ship === 0 ? 'FREE' : `₹${ship}`}</span></div>
            <div className="sumrow"><span>GST (18%)</span><span>₹{gst.toLocaleString()}</span></div>
            <div className="sumrow tot"><span>Total</span><span>₹{total.toLocaleString()}</span></div>

            <div className="promo-row">
              <input className="pinp" id="promo-inp" placeholder="Promo code" />
              <button className="papply" onClick={applyPromo}>Apply</button>
            </div>

            <button className="ckbig" onClick={() => showToast('✨ Proceeding to secure checkout…')}>
              Proceed to Checkout
            </button>
            <div className="secnote">🔒 Secure · Free returns · All cards accepted</div>
          </div>
        </div>
      </div>

      {/* CHECKOUT FORM */}
      <div className="ckwrap">
        <div className="fmcard">
          <div className="fmtit">🚚 Shipping Details</div>
          <div className="fmrow">
            <div className="fg"><label className="flbl">First name</label><input className="finp" placeholder="Priya" /></div>
            <div className="fg"><label className="flbl">Last name</label><input className="finp" placeholder="Sharma" /></div>
          </div>
          <div className="fmrow">
            <div className="fg"><label className="flbl">Email</label><input className="finp" placeholder="priya@email.com" /></div>
            <div className="fg"><label className="flbl">Phone</label><input className="finp" placeholder="+91 98765 43210" /></div>
          </div>
          <div className="fmrow">
            <div className="fg full"><label className="flbl">Address</label><input className="finp" placeholder="123 Botanical Lane, Anna Nagar" /></div>
          </div>
          <div className="fmrow">
            <div className="fg"><label className="flbl">City</label><input className="finp" placeholder="Chennai" /></div>
            <div className="fg"><label className="flbl">PIN Code</label><input className="finp" placeholder="600040" /></div>
          </div>
        </div>

        <div className="fmcard">
          <div className="fmtit">💳 Payment</div>
          <div className="fmrow">
            <div className="fg full"><label className="flbl">Card Number</label><input className="finp" placeholder="4242 4242 4242 4242" /></div>
          </div>
          <div className="fmrow">
            <div className="fg full"><label className="flbl">Name on Card</label><input className="finp" placeholder="Priya Sharma" /></div>
          </div>
          <div className="fmrow">
            <div className="fg"><label className="flbl">Expiry</label><input className="finp" placeholder="MM / YY" /></div>
            <div className="fg"><label className="flbl">CVV</label><input className="finp" placeholder="•••" /></div>
          </div>
          <button className="pobtn" onClick={() => showToast('✅ Order placed! Thank you!')}>
            Place Order →
          </button>
        </div>
      </div>
    </div>
  );
}
