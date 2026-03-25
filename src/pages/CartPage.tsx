import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { QuantitySelector } from '../components/QuantitySelector';
import { LightningLogo } from '../components/LightningLogo';
import { Button } from '../components/Button';
import './CartPage.css';

export default function CartPage() {
  const { items, total, updateQuantity, removeFromCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="cart-empty">
        <div className="cart-empty__inner">
          <LightningLogo size={64} color="var(--color-border)" />
          <h1 className="cart-empty__title">Your Cart is Empty</h1>
          <p className="cart-empty__body">Looks like you haven't added anything yet.</p>
          <Button variant="primary" size="lg" to="/shop">
            Continue Shopping
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="cart">
      <div className="section-inner">
        <h1 className="cart__title">Your Cart</h1>
        <span className="cart__count">{items.length} {items.length === 1 ? 'item' : 'items'}</span>

        <div className="cart__layout">
          <div className="cart__items">
            {items.map((item) => (
              <div key={item.id} className="cart-item">
                <Link to={`/product/${item.slug}`} className="cart-item__img-wrap">
                  <img src={item.image} alt={item.name} className="cart-item__img" />
                </Link>
                <div className="cart-item__details">
                  <Link to={`/product/${item.slug}`} className="cart-item__name">
                    {item.name}
                  </Link>
                  <span className="cart-item__unit-price">${item.price.toFixed(2)} each</span>
                </div>
                <div className="cart-item__qty">
                  <QuantitySelector
                    value={item.quantity}
                    onChange={(v) => updateQuantity(item.id, v)}
                  />
                </div>
                <span className="cart-item__total">${(item.price * item.quantity).toFixed(2)}</span>
                <button
                  className="cart-item__remove"
                  onClick={() => removeFromCart(item.id)}
                  aria-label={`Remove ${item.name}`}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>
            ))}
          </div>

          <aside className="cart__summary">
            <h2 className="cart__summary-title">Order Summary</h2>
            <div className="cart__summary-row">
              <span>Subtotal</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <div className="cart__summary-row">
              <span>Shipping</span>
              <span className="cart__summary-free">Free</span>
            </div>
            <div className="cart__summary-row cart__summary-row--total">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <Button variant="primary" size="lg" to="/checkout" className="cart__checkout-btn">
              Proceed to Checkout
            </Button>
            <Link to="/shop" className="cart__continue">
              Continue Shopping
            </Link>
          </aside>
        </div>
      </div>
    </div>
  );
}
