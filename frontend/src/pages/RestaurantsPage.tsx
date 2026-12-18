import { Search, SlidersHorizontal } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { RestaurantCard } from '../components/restaurant/RestaurantCard';
import { Empty, Loading } from '../components/common/States';
import { restaurantService } from '../services';
import type { Restaurant } from '../types';
const cuisines = [
  'All',
  'Pizza',
  'Burgers',
  'Indian',
  'Biryani',
  'South Indian',
  'Healthy',
  'Desserts',
];
export function RestaurantsPage() {
  const [params, setParams] = useSearchParams();
  const [list, setList] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [search, setSearch] = useState(params.get('search') || '');
  const cuisine = params.get('cuisine') || 'All';
  const rating = params.get('rating') || '';
  useEffect(() => {
    setLoading(true);
    setError(false);
    restaurantService
      .list(Object.fromEntries(params))
      .then(r => setList(r.data.data))
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, [params]);
  const update = (k: string, v: string) => {
    const p = new URLSearchParams(params);
    v && v !== 'All' ? p.set(k, v) : p.delete(k);
    setParams(p);
  };
  return (
    <section className="section page-top">
      <div className="page-title">
        <span className="eyebrow">Choose your table, at home</span>
        <h1>Restaurants near you</h1>
        <p>From comforting classics to fresh new favourites.</p>
      </div>
      <div className="filters">
        <div className="filter-search">
          <Search />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && update('search', search)}
            placeholder="Search restaurants"
          />
        </div>
        <div className="filter-pills">
          {cuisines.map(c => (
            <button
              className={cuisine === c ? 'active' : ''}
              onClick={() => update('cuisine', c)}
              key={c}
            >
              {c}
            </button>
          ))}
        </div>
        <label className="rating-filter">
          <SlidersHorizontal /> Rating{' '}
          <select value={rating} onChange={e => update('rating', e.target.value)}>
            <option value="">Any</option>
            <option value="4">4.0+</option>
            <option value="4.5">4.5+</option>
          </select>
        </label>
      </div>
      {loading ? (
        <Loading text="Finding restaurants..." />
      ) : error ? (
        <div className="inline-error">
          Could not reach the Foodie API. Start MongoDB and the backend, then try again.
        </div>
      ) : list.length ? (
        <div className="restaurant-grid">
          {list.map(r => (
            <RestaurantCard key={r._id} r={r} />
          ))}
        </div>
      ) : (
        <Empty title="No restaurants found" />
      )}
    </section>
  );
}
