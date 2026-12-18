import { CreditCard, MapPin, ShieldCheck, Truck } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { orderService, voucherService } from '../services';
import { currency } from '../utils/format';
export function CheckoutPage() {
  const { user } = useAuth();
  const { cart, subtotal } = useCart();
  const navigate = useNavigate();
  const [method, setMethod] = useState<'CARD' | 'COD'>('CARD');
  const [voucher, setVoucher] = useState('');
  const [discount, setDiscount] = useState(0);
  const [freeDelivery, setFreeDelivery] = useState(false);
  const [busy, setBusy] = useState(false);
  if (!user) {
    navigate('/login', { state: { from: '/checkout' } });
    return null;
  }
  if (!cart?.items.length) {
    navigate('/cart');
    return null;
  }
  const delivery = freeDelivery ? 0 : cart.restaurantId.deliveryFee;
  const taxes = (subtotal - discount) * 0.05;
  const total = subtotal + delivery + taxes - discount;
  const apply = async () => {
    try {
      const r = await voucherService.validate(voucher, subtotal);
      setDiscount(r.data.data.discount);
      setFreeDelivery(r.data.data.freeDelivery);
      toast.success(r.data.message);
    } catch (e: any) {
      setDiscount(0);
      setFreeDelivery(false);
      toast.error(e.response?.data?.message || 'Invalid voucher');
    }
  };
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setBusy(true);
    const f = Object.fromEntries(new FormData(e.currentTarget));
    try {
      if (method === 'CARD') {
        const raw = String(f.cardNumber).replaceAll(' ', '');
        if (
          !/^\d{16}$/.test(raw) ||
          !/^\d{3}$/.test(String(f.cvv)) ||
          !/^\d{2}\/\d{2}$/.test(String(f.expiry))
        )
          throw new Error('Check the demo card details');
      }
      const r = await orderService.create({
        items: cart.items.map(i => ({ foodItemId: i.foodItemId._id, quantity: i.quantity })),
        voucherCode: voucher || undefined,
        deliveryAddress: {
          fullName: String(f.fullName),
          phone: String(f.phone),
          house: String(f.house),
          street: String(f.street),
          area: String(f.area),
          city: String(f.city),
          state: String(f.state),
          pinCode: String(f.pinCode),
        },
        paymentMethod: method,
        paymentToken: method === 'CARD' ? 'demo-payment-token' : undefined,
      });
      toast.success('Order successfully placed');
      navigate(`/orders/${r.data.data._id}`);
    } catch (err: any) {
      toast.error(err.response?.data?.message || err.message || 'Payment failed');
    } finally {
      setBusy(false);
    }
  };
  return (
    <section className="section page-top">
      <div className="page-title">
        <span className="eyebrow">Secure checkout</span>
        <h1>Where should we bring it?</h1>
      </div>
      <form onSubmit={submit} className="checkout-layout">
        <div className="checkout-forms">
          <fieldset>
            <legend>
              <MapPin /> Delivery address
            </legend>
            <div className="form-grid">
              <label>
                Full name
                <input name="fullName" defaultValue={user.name} required />
              </label>
              <label>
                Phone
                <input name="phone" defaultValue={user.phone} pattern="[6-9][0-9]{9}" required />
              </label>
              <label>
                House / Flat
                <input name="house" required />
              </label>
              <label>
                Street
                <input name="street" required />
              </label>
              <label>
                Area
                <input name="area" required />
              </label>
              <label>
                City
                <input name="city" defaultValue="Bengaluru" required />
              </label>
              <label>
                State
                <input name="state" defaultValue="Karnataka" required />
              </label>
              <label>
                PIN code
                <input name="pinCode" pattern="[0-9]{6}" required />
              </label>
            </div>
          </fieldset>
          <fieldset>
            <legend>
              <CreditCard /> Payment method
            </legend>
            <div className="payment-tabs">
              <button
                type="button"
                className={method === 'CARD' ? 'active' : ''}
                onClick={() => setMethod('CARD')}
              >
                <CreditCard /> Demo card
              </button>
              <button
                type="button"
                className={method === 'COD' ? 'active' : ''}
                onClick={() => setMethod('COD')}
              >
                <Truck /> Cash on delivery
              </button>
            </div>
            {method === 'CARD' && (
              <div className="demo-payment">
                <div className="test-mode">
                  <ShieldCheck /> TEST MODE — No card details are stored or transmitted
                </div>
                <div className="form-grid">
                  <label className="full">
                    Cardholder name
                    <input name="cardholder" required={method === 'CARD'} placeholder="Demo User" />
                  </label>
                  <label className="full">
                    Card number
                    <input
                      name="cardNumber"
                      required={method === 'CARD'}
                      inputMode="numeric"
                      maxLength={19}
                      placeholder="4242 4242 4242 4242"
                    />
                  </label>
                  <label>
                    Expiry MM/YY
                    <input name="expiry" required={method === 'CARD'} placeholder="12/30" />
                  </label>
                  <label>
                    CVV
                    <input
                      name="cvv"
                      required={method === 'CARD'}
                      inputMode="numeric"
                      maxLength={3}
                      placeholder="123"
                    />
                  </label>
                </div>
              </div>
            )}
          </fieldset>
        </div>
        <aside className="summary-card">
          <h3>Order summary</h3>
          <p>
            {cart.restaurantId.name} · {cart.items.length} items
          </p>
          <div className="voucher">
            <input
              value={voucher}
              onChange={e => setVoucher(e.target.value.toUpperCase())}
              placeholder="Voucher code"
            />
            <button type="button" onClick={() => void apply()}>
              Apply
            </button>
          </div>
          <div>
            <span>Subtotal</span>
            <b>{currency(subtotal)}</b>
          </div>
          <div>
            <span>Delivery</span>
            <b>{delivery ? currency(delivery) : 'FREE'}</b>
          </div>
          <div>
            <span>Taxes</span>
            <b>{currency(taxes)}</b>
          </div>
          {discount > 0 && (
            <div className="saving">
              <span>Voucher saving</span>
              <b>−{currency(discount)}</b>
            </div>
          )}
          <hr />
          <div className="total">
            <span>Grand total</span>
            <b>{currency(total)}</b>
          </div>
          <button disabled={busy} className="btn btn-primary wide">
            {busy
              ? 'Processing payment…'
              : method === 'CARD'
                ? `Pay ${currency(total)}`
                : `Place order · ${currency(total)}`}
          </button>
          <small>Prices and vouchers are verified again by the backend.</small>
        </aside>
      </form>
    </section>
  );
}
