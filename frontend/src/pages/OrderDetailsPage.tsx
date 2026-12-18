import { Check, Clock3, Minus, Plus } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { toast } from 'sonner';
import { Loading } from '../components/common/States';
import { orderService } from '../services';
import type { Order } from '../types';
import { currency } from '../utils/format';
const statuses = ['PLACED', 'CONFIRMED', 'PREPARING', 'OUT_FOR_DELIVERY', 'DELIVERED'];
export function OrderDetailsPage() {
  const { id } = useParams();
  const [order, setOrder] = useState<Order>();
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    if (id) orderService.one(id).then(r => setOrder(r.data.data));
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [id]);
  if (!order) return <Loading text="Loading order..." />;
  const seconds = Math.max(0, Math.ceil((new Date(order.editableUntil).getTime() - now) / 1000));
  const active = statuses.indexOf(order.status);
  const change = async (foodItemId: string, delta: number) => {
    const items = order.items
      .map(i => ({
        foodItemId: i.foodItemId,
        quantity: i.foodItemId === foodItemId ? i.quantity + delta : i.quantity,
      }))
      .filter(i => i.quantity > 0);
    try {
      setOrder((await orderService.edit(order._id, items)).data.data);
      toast.success('Order updated and repriced');
    } catch (e: any) {
      toast.error(e.response?.data?.message || 'Could not update order');
    }
  };
  return (
    <section className="section page-top">
      <div className="order-detail-head">
        <div>
          <span className="eyebrow">Order #{order._id.slice(-6).toUpperCase()}</span>
          <h1>{order.restaurantId.name}</h1>
          <p>Placed {new Date(order.placedAt).toLocaleString('en-IN')}</p>
        </div>
        <div className="grand-total">
          <small>Grand total</small>
          <strong>{currency(order.grandTotal)}</strong>
          <span>
            {order.paymentStatus} · {order.paymentMethod}
          </span>
        </div>
      </div>
      <div className="order-detail-grid">
        <div>
          <section className="timeline-card">
            <h3>Order status</h3>
            <div className="timeline">
              {statuses.map((s, i) => (
                <div className={i <= active ? 'done' : ''} key={s}>
                  <span>{i <= active ? <Check /> : i + 1}</span>
                  <b>{s.replaceAll('_', ' ')}</b>
                </div>
              ))}
            </div>
          </section>
          <section className="edit-card">
            <div>
              <h3>Edit your order</h3>
              {seconds > 0 ? (
                <p className="countdown">
                  <Clock3 /> You can modify this order for{' '}
                  <b>
                    {String(Math.floor(seconds / 60)).padStart(2, '0')}:
                    {String(seconds % 60).padStart(2, '0')}
                  </b>
                </p>
              ) : (
                <p className="expired">The 2-minute modification window has expired.</p>
              )}
            </div>
            {order.items.map(i => (
              <div className="edit-item" key={i.foodItemId}>
                <div>
                  <span className={`veg-dot ${i.isVeg ? 'veg' : 'nonveg'}`}>
                    <i />
                  </span>
                  <b>{i.name}</b>
                  <small>{currency(i.unitPrice)}</small>
                </div>
                <div className="qty">
                  <button disabled={!seconds} onClick={() => void change(i.foodItemId, -1)}>
                    <Minus />
                  </button>
                  <b>{i.quantity}</b>
                  <button disabled={!seconds} onClick={() => void change(i.foodItemId, 1)}>
                    <Plus />
                  </button>
                </div>
                <strong>{currency(i.lineTotal)}</strong>
              </div>
            ))}
          </section>
        </div>
        <aside className="summary-card">
          <h3>Payment summary</h3>
          <div>
            <span>Subtotal</span>
            <b>{currency(order.subtotal)}</b>
          </div>
          <div>
            <span>Delivery</span>
            <b>{currency(order.deliveryFee)}</b>
          </div>
          <div>
            <span>Taxes</span>
            <b>{currency(order.taxes)}</b>
          </div>
          <div className="saving">
            <span>Discount</span>
            <b>−{currency(order.discount)}</b>
          </div>
          <hr />
          <div className="total">
            <span>Total</span>
            <b>{currency(order.grandTotal)}</b>
          </div>
          {order.transactionId && <small>Transaction: {order.transactionId}</small>}
          <hr />
          <h4>Delivering to</h4>
          <p>
            {order.deliveryAddress.fullName}
            <br />
            {order.deliveryAddress.house}, {order.deliveryAddress.street}
            <br />
            {order.deliveryAddress.area}, {order.deliveryAddress.city}{' '}
            {order.deliveryAddress.pinCode}
          </p>
        </aside>
      </div>
    </section>
  );
}
