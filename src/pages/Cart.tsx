import { useState } from 'react';
import { Link } from '../router/Router';
import { useCart } from '../context/CartContext';
import './Cart.css';

export function Cart() {
  const { items, totalPrice, setQty, removeFromCart, clearCart } = useCart();
  const [checkedOut, setCheckedOut] = useState(false);

  if (checkedOut) {
    return (
      <div className="container cart-done">
        <h1>Order noted ✓</h1>
        <p>
          This storefront is a demo, so nothing was actually charged — but in a live store this is where your
          order would be confirmed for pickup or delivery from Merkato.
        </p>
        <Link to="/shop" className="btn btn-primary">Keep browsing</Link>
      </div>
    );
  }

  return (
    <div className="cart container">
      <div className="cart-head">
        <span className="eyebrow">Your basket</span>
        <h1>Cart</h1>
      </div>

      {items.length === 0 ? (
        <div className="cart-empty">
          <h3>Your basket is empty.</h3>
          <p>Head back to the stalls and find something worth carrying home.</p>
          <Link to="/shop" className="btn btn-primary">Browse the shop</Link>
        </div>
      ) : (
        <div className="cart-grid">
          <ul className="cart-list">
            {items.map((item) => (
              <li key={item.productId} className="cart-line">
                <img src={item.image} alt={item.name} />
                <div className="cart-line-info">
                  <Link to={`/product/${item.productId}`} className="cart-line-name">
                    {item.name}
                  </Link>
                  <span className="price-tag">${item.price}</span>
                </div>
                <div className="qty-control">
                  <button type="button" onClick={() => setQty(item.productId, item.qty - 1)} aria-label="Decrease quantity">
                    −
                  </button>
                  <span>{item.qty}</span>
                  <button type="button" onClick={() => setQty(item.productId, item.qty + 1)} aria-label="Increase quantity">
                    +
                  </button>
                </div>
                <span className="cart-line-total">${item.price * item.qty}</span>
                <button
                  type="button"
                  className="cart-remove"
                  onClick={() => removeFromCart(item.productId)}
                  aria-label={`Remove ${item.name} from cart`}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>

          <aside className="cart-summary">
            <h3>Order summary</h3>
            <div className="summary-row">
              <span>Subtotal</span>
              <span>${totalPrice}</span>
            </div>
            <div className="summary-row">
              <span>Delivery</span>
              <span>Calculated at pickup</span>
            </div>
            <div className="summary-row summary-total">
              <span>Total</span>
              <span>${totalPrice}</span>
            </div>
            <button type="button" className="btn btn-primary cart-checkout" onClick={() => setCheckedOut(true)}>
              Continue to checkout
            </button>
            <button type="button" className="btn btn-outline cart-clear" onClick={clearCart}>
              Clear cart
            </button>
          </aside>
        </div>
      )}
    </div>
  );
}
