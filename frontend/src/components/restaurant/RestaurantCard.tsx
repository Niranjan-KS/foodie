import { Clock, IndianRupee, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Restaurant } from '../../types';
export function RestaurantCard({ r }: { r: Restaurant }) {
  return (
    <article className="restaurant-card">
      <Link to={`/restaurants/${r._id}`} className="image-wrap">
        <img src={r.image} alt={r.name} />
        {r.offer && <span className="offer">{r.offer}</span>}
        {!r.isOpen && <span className="closed">Closed</span>}
      </Link>
      <div className="card-body">
        <div className="card-title">
          <h3>{r.name}</h3>
          <span className="rating">
            <Star size={14} fill="currentColor" /> {r.rating}
          </span>
        </div>
        <p>{r.cuisine.join(' · ')}</p>
        <div className="meta">
          <span>
            <Clock /> {r.deliveryTime} min
          </span>
          <span>
            <IndianRupee /> {r.deliveryFee} delivery
          </span>
        </div>
        <Link className="btn btn-outline wide" to={`/restaurants/${r._id}`}>
          View menu
        </Link>
      </div>
    </article>
  );
}
