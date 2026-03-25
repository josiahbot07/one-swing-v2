import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Button } from '../components/Button';
import { LightningLogo } from '../components/LightningLogo';
import './CheckoutPage.css';

export default function CheckoutPage() {
  const { items, total, clearCart } = useCart();
  const [placed, setPlaced] = useState(false);

  if (items.length === 0 && !placed) {
    return (
      <div className="checkout-empty">
        <div className="checkout-empty__inner">
          <LightningLogo size={48} color="var(--color-border)" />
          <h1>Nothing to Check Out</h1>
          <p>Your cart is empty. Add some items first.</p>
          <Button variant="primary" size="lg" to="/shop">
            Go to Shop
          </Button>
        </div>
      </div>
    );
  }

  if (placed) {
    return (
      <div className="checkout-success">
        <div className="checkout-success__inner">
          <div className="checkout-success__icon">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <polyline points="9 12 11 14 15 10" />
            </svg>
          </div>
          <h1>Order Placed</h1>
          <p>Thank you for your purchase. You'll receive a confirmation email shortly.</p>
          <Button variant="primary" size="lg" to="/shop">
            Continue Shopping
          </Button>
        </div>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    clearCart();
    setPlaced(true);
  };

  return (
    <div className="checkout">
      <div className="section-inner">
        <h1 className="checkout__title">Checkout</h1>

        <div className="checkout__layout">
          <form className="checkout__form" onSubmit={handleSubmit}>
            <fieldset className="checkout__fieldset">
              <legend className="checkout__legend">Contact Information</legend>
              <div className="checkout__row">
                <label className="checkout__field">
                  <span className="checkout__label">Email</span>
                  <input type="email" required className="checkout__input" placeholder="you@email.com" />
                </label>
                <label className="checkout__field">
                  <span className="checkout__label">Phone</span>
                  <input type="tel" className="checkout__input" placeholder="(555) 123-4567" />
                </label>
              </div>
            </fieldset>

            <fieldset className="checkout__fieldset">
              <legend className="checkout__legend">Shipping Address</legend>
              <label className="checkout__field checkout__field--full">
                <span className="checkout__label">Full Name</span>
                <input type="text" required className="checkout__input" placeholder="John Doe" />
              </label>
              <label className="checkout__field checkout__field--full">
                <span className="checkout__label">Address</span>
                <input type="text" required className="checkout__input" placeholder="123 Main St" />
              </label>
              <label className="checkout__field checkout__field--full">
                <span className="checkout__label">Apt / Suite (optional)</span>
                <input type="text" className="checkout__input" placeholder="Apt 4B" />
              </label>
              <div className="checkout__row checkout__row--3">
                <label className="checkout__field">
                  <span className="checkout__label">City</span>
                  <input type="text" required className="checkout__input" placeholder="City" />
                </label>
                <label className="checkout__field">
                  <span className="checkout__label">State</span>
                  <input type="text" required className="checkout__input" placeholder="CA" maxLength={2} />
                </label>
                <label className="checkout__field">
                  <span className="checkout__label">ZIP</span>
                  <input type="text" required className="checkout__input" placeholder="90210" maxLength={10} />
                </label>
              </div>
            </fieldset>

            <fieldset className="checkout__fieldset">
              <legend className="checkout__legend">Payment</legend>
              <label className="checkout__field checkout__field--full">
                <span className="checkout__label">Card Number</span>
                <input type="text" required className="checkout__input" placeholder="4242 4242 4242 4242" maxLength={19} />
              </label>
              <div className="checkout__row">
                <label className="checkout__field">
                  <span className="checkout__label">Expiry</span>
                  <input type="text" required className="checkout__input" placeholder="MM / YY" maxLength={7} />
                </label>
                <label className="checkout__field">
                  <span className="checkout__label">CVC</span>
                  <input type="text" required className="checkout__input" placeholder="123" maxLength={4} />
                </label>
              </div>
            </fieldset>

            <Button variant="primary" size="lg" type="submit" className="checkout__submit">
              Place Order &mdash; ${total.toFixed(2)}
            </Button>
          </form>

          <aside className="checkout__summary">
            <h2 className="checkout__summary-title">Order Summary</h2>
            <div className="checkout__summary-items">
              {items.map((item) => (
                <div key={item.id} className="checkout__summary-item">
                  <img src={item.image} alt={item.name} className="checkout__summary-img" />
                  <div className="checkout__summary-info">
                    <span className="checkout__summary-name">{item.name}</span>
                    <span className="checkout__summary-qty">Qty: {item.quantity}</span>
                  </div>
                  <span className="checkout__summary-price">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="checkout__summary-totals">
              <div className="checkout__summary-row">
                <span>Subtotal</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <div className="checkout__summary-row">
                <span>Shipping</span>
                <span>Free</span>
              </div>
              <div className="checkout__summary-row checkout__summary-row--total">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
            <Link to="/cart" className="checkout__back-link">
              &larr; Back to Cart
            </Link>
          </aside>
        </div>
      </div>
    </div>
  );
}
