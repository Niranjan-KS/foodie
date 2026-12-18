import { ArrowRight, Minus, Plus, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Empty } from '../components/common/States';
import { useCart } from '../context/CartContext';
import { currency } from '../utils/format';
export function CartPage() {
  const { cart, subtotal, update, remove, clear } = useCart();
  if (!cart?.items.length)
    return (
      <section className="section page-top">
        <Empty title="Your cart is empty" action="Find something delicious" />
      </section>
    );
  if (!cart.restaurantId)
    return (
      <section className="section page-top">
        <div className="inline-error">
          We could not identify this cart's restaurant. Refresh once to repair the cart, or clear it
          and add the items again.
        </div>
      </section>
    );
  const delivery = cart.restaurantId.deliveryFee;
  const tax = subtotal * 0.05;
  return (
    <section className="section page-top">
      <div className="page-title">
        <span className="eyebrow">Almost there</span>
        <h1>Your cart</h1>
        <p>From {cart.restaurantId.name}</p>
      </div>
      <div className="checkout-layout">
        <div className="cart-list">
          <div className="cart-head">
            <h3>{cart.items.length} items</h3>
            <button onClick={() => void clear()}>Clear cart</button>
          </div>
          {cart.items.map(({ foodItemId: f, quantity }) => (
            <article className="cart-item" key={f._id}>
              <img src={f.image} alt={f.name} />
              <div className="cart-copy">
                <span className={`veg-dot ${f.isVeg ? 'veg' : 'nonveg'}`}>
                  <i />
                </span>
                <h4>{f.name}</h4>
                <p>{currency(f.price)} each</p>
              </div>
              <div className="qty">
                <button
                  aria-label="Decrease"
                  onClick={() =>
                    quantity === 1 ? void remove(f._id) : void update(f._id, quantity - 1)
                  }
                >
                  <Minus />
                </button>
                <b>{quantity}</b>
                <button aria-label="Increase" onClick={() => void update(f._id, quantity + 1)}>
                  <Plus />
                </button>
              </div>
              <strong>{currency(f.price * quantity)}</strong>
              <button className="remove" onClick={() => void remove(f._id)} aria-label="Remove">
                <Trash2 />
              </button>
            </article>
          ))}
        </div>
        <aside className="summary-card">
          <h3>Order summary</h3>
          <div>
            <span>Item subtotal</span>
            <b>{currency(subtotal)}</b>
          </div>
          <div>
            <span>Delivery fee</span>
            <b>{currency(delivery)}</b>
          </div>
          <div>
            <span>Estimated taxes</span>
            <b>{currency(tax)}</b>
          </div>
          <hr />
          <div className="total">
            <span>Total</span>
            <b>{currency(subtotal + delivery + tax)}</b>
          </div>
          <Link className="btn btn-primary wide" to="/checkout">
            Continue to checkout <ArrowRight />
          </Link>
          <small>Final pricing is securely calculated by our server.</small>
        </aside>
      </div>
    </section>
  );
}
