import { ArrowRight, ChevronDown, MapPin, Search, ShieldCheck, Star, Timer } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { RestaurantCard } from '../components/restaurant/RestaurantCard';
import { Loading } from '../components/common/States';
import { restaurantService } from '../services';
import type { Restaurant } from '../types';
const cats = [
  'All',
  'Pizza',
  'Burgers',
  'Indian',
  'Biryani',
  'Chinese',
  'South Indian',
  'Healthy',
  'Desserts',
  'Beverages',
];
const icons = ['🍽️', '🍕', '🍔', '🍛', '🥘', '🥡', '🥞', '🥗', '🍰', '🥤'];
export function HomePage() {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);
  const [offline, setOffline] = useState(false);
  const [search, setSearch] = useState('');
  const navigate = useNavigate();
  useEffect(() => {
    restaurantService
      .list()
      .then(r => setRestaurants(r.data.data))
      .catch(() => setOffline(true))
      .finally(() => setLoading(false));
  }, []);
  const go = (c?: string) =>
    navigate(
      `/restaurants?${c && c !== 'All' ? `cuisine=${encodeURIComponent(c)}` : `search=${encodeURIComponent(search)}`}`,
    );
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">Fresh · local · made for you</span>
          <h1>
            Delicious food,
            <br />
            <em>delivered to your door.</em>
          </h1>
          <p>
            Discover great restaurants and your favourite meals, delivered fresh across Bengaluru.
          </p>
          <div className="search-panel">
            <div>
              <Search />
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && go()}
                placeholder="Search restaurants or cuisines"
              />
            </div>
            <button className="location">
              <MapPin /> Bengaluru <ChevronDown size={16} />
            </button>
            <button className="btn btn-primary" onClick={() => go()}>
              Find food <ArrowRight />
            </button>
          </div>
          <div className="trust-row">
            <span>
              <Timer /> 30 min average
            </span>
            <span>
              <ShieldCheck /> Secure checkout
            </span>
            <span>
              <Star /> 4.7 average rating
            </span>
          </div>
        </div>
        <div className="hero-art">
          <img
            src="https://images.pexels.com/photos/28674690/pexels-photo-28674690/free-photo-of-rich-indian-lamb-curry-in-traditional-metal-bowl.jpeg?auto=compress&dpr=1&h=750&w=1260"
            alt="Indian curry bowl"
          />
          <div className="hero-note">
            <span>Fresh</span>
            <span>Tasty</span>
            <span>Convenient</span>
            <b>Always near you</b>
          </div>
        </div>
      </section>
      <section className="section categories">
        <div className="section-heading">
          <div>
            <span className="eyebrow">What are you craving?</span>
            <h2>Browse by cuisine</h2>
          </div>
          <Link to="/restaurants">
            View all <ArrowRight />
          </Link>
        </div>
        <div className="category-row">
          {cats.map((c, i) => (
            <button key={c} onClick={() => go(c)} className={i === 0 ? 'active' : ''}>
              <span>{icons[i]}</span>
              {c}
            </button>
          ))}
        </div>
      </section>
      <section className="section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Loved around you</span>
            <h2>Popular restaurants</h2>
          </div>
          <Link to="/restaurants">
            See all <ArrowRight />
          </Link>
        </div>
        {loading ? (
          <Loading text="Loading restaurants..." />
        ) : offline ? (
          <div className="inline-error">
            Start the Foodie API and MongoDB to load the restaurant catalogue.
          </div>
        ) : (
          <div className="restaurant-grid">
            {restaurants.slice(0, 4).map(r => (
              <RestaurantCard key={r._id} r={r} />
            ))}
          </div>
        )}
      </section>
      <section className="offer-banner">
        <div>
          <span className="eyebrow">First order special</span>
          <h2>Get 50% off your first feast.</h2>
          <p>
            Use <b>WELCOME50</b> at checkout. Maximum discount ₹150.
          </p>
          <Link className="btn btn-primary" to="/restaurants">
            Order now <ArrowRight />
          </Link>
        </div>
        <img
          src="https://images.pexels.com/photos/19709548/pexels-photo-19709548/free-photo-of-plates-and-bowls-with-a-burger-sandwiches-and-pizza-on-a-table.jpeg?auto=compress&dpr=1&h=750&w=1260"
          alt="Assorted meal"
        />
      </section>
    </>
  );
}
