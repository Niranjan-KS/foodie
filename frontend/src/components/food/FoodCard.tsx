import { Clock, Star } from 'lucide-react';
import type { Food } from '../../types';
import { useCart } from '../../context/CartContext';
import { currency } from '../../utils/format';
export function FoodCard({ food }: { food: Food }) {
  const { add } = useCart();
  return (
    <article className="food-card">
      <div className="food-copy">
        <span
          className={`veg-dot ${food.isVeg ? 'veg' : 'nonveg'}`}
          aria-label={food.isVeg ? 'Vegetarian' : 'Non-vegetarian'}
        >
          <i />
        </span>
        <h4>{food.name}</h4>
        <div className="food-rating">
          <Star size={13} fill="currentColor" /> {food.rating}{' '}
          <span>
            <Clock size={13} /> {food.preparationTime} min
          </span>
        </div>
        <p>{food.description}</p>
        <strong>{currency(food.price)}</strong>
      </div>
      <div className="food-image">
        <img src={food.image} alt={food.name} />
        <button disabled={!food.isAvailable} onClick={() => void add(food._id)}>
          {food.isAvailable ? 'Add' : 'Unavailable'}
        </button>
      </div>
    </article>
  );
}
