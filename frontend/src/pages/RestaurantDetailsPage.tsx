import { ArrowLeft, Clock, MapPin, Search, Star } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { FoodCard } from '../components/food/FoodCard';
import { Loading } from '../components/common/States';
import { restaurantService } from '../services';
import type { Food, Restaurant } from '../types';
export function RestaurantDetailsPage() {
  const { id } = useParams();
  const [r, setR] = useState<Restaurant>();
  const [foods, setFoods] = useState<Food[]>([]);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  useEffect(() => {
    if (!id) return;
    Promise.all([restaurantService.one(id), restaurantService.foods(id)]).then(([a, b]) => {
      setR(a.data.data);
      setFoods(b.data.data);
    });
  }, [id]);
  const categories = ['All', ...new Set(foods.map(f => f.category))];
  const shown = useMemo(
    () =>
      foods.filter(
        f =>
          (category === 'All' || f.category === category) &&
          f.name.toLowerCase().includes(query.toLowerCase()),
      ),
    [foods, category, query],
  );
  if (!r) return <Loading text="Opening menu..." />;
  return (
    <>
      <section className="restaurant-hero">
        <img src={r.image} alt={r.name} />
        <div className="restaurant-overlay" />
        <div className="restaurant-info">
          <Link to="/restaurants">
            <ArrowLeft /> All restaurants
          </Link>
          <div>
            <span className="rating">
              <Star size={15} fill="currentColor" /> {r.rating}
            </span>
            {r.offer && <span className="offer-inline">{r.offer}</span>}
          </div>
          <h1>{r.name}</h1>
          <p>{r.description}</p>
          <div className="restaurant-meta">
            <span>
              <Clock /> {r.deliveryTime} min
            </span>
            <span>
              <MapPin /> {r.address}
            </span>
            <span>₹{r.deliveryFee} delivery</span>
          </div>
        </div>
      </section>
      <section className="section menu-layout">
        <aside>
          <h3>Menu</h3>
          {categories.map(c => (
            <button
              className={category === c ? 'active' : ''}
              onClick={() => setCategory(c)}
              key={c}
            >
              {c}
            </button>
          ))}
        </aside>
        <div>
          <div className="menu-head">
            <div>
              <span className="eyebrow">Prepared fresh</span>
              <h2>{category === 'All' ? 'Full menu' : category}</h2>
              <p>{shown.length} delicious choices</p>
            </div>
            <label className="menu-search">
              <Search />
              <input
                placeholder="Search this menu"
                value={query}
                onChange={e => setQuery(e.target.value)}
              />
            </label>
          </div>
          <div className="food-grid">
            {shown.map(f => (
              <FoodCard key={f._id} food={f} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
