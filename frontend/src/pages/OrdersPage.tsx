import { ArrowRight, Clock3 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Empty, Loading } from '../components/common/States';
import { orderService } from '../services';
import type { Order } from '../types';
import { currency } from '../utils/format';
export function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>();
  useEffect(() => {
    orderService.list().then(r => setOrders(r.data.data));
  }, []);
  return (
    <section className="section page-top">
      <div className="page-title">
        <span className="eyebrow">Your Foodie journey</span>
        <h1>Your orders</h1>
      </div>
      {!orders ? (
        <Loading text="Loading your orders..." />
      ) : orders.length ? (
        <div className="orders-list">
          {orders.map(o => (
            <article className="order-row" key={o._id}>
              <img src={o.restaurantId.image} alt="" />
              <div>
                <span className={`status status-${o.status.toLowerCase()}`}>
                  {o.status.replaceAll('_', ' ')}
                </span>
                <h3>{o.restaurantId.name}</h3>
                <p>{o.items.map(i => `${i.quantity}× ${i.name}`).join(', ')}</p>
                <small>
                  <Clock3 /> {new Date(o.placedAt).toLocaleString('en-IN')}
                </small>
              </div>
              <div>
                <strong>{currency(o.grandTotal)}</strong>
                <Link to={`/orders/${o._id}`}>
                  View order <ArrowRight />
                </Link>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <Empty title="No previous orders" action="Order your first meal" />
      )}
    </section>
  );
}
