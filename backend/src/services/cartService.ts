import { Cart } from '../models/Cart.js';
import { FoodItem } from '../models/FoodItem.js';
import { ApiError } from '../utils/ApiError.js';

export async function getCart(userId: string) {
  const cart = await Cart.findOne({ userId });
  if (!cart) return null;
  // Older/cleared carts can contain items without a restaurant reference. Repair
  // them from the first authoritative food record so the user keeps their items.
  if (!cart.restaurantId && cart.items.length) {
    const firstFood = await FoodItem.findById(cart.items[0]?.foodItemId);
    if (firstFood) {
      cart.restaurantId = firstFood.restaurantId;
      await cart.save();
    }
  }
  return cart.populate(['restaurantId', 'items.foodItemId']);
}

export async function addCartItem(
  userId: string,
  foodItemId: string,
  quantity: number,
  replace = false,
) {
  const food = await FoodItem.findById(foodItemId);
  if (!food) throw new ApiError(404, 'Food item not found');
  if (!food.isAvailable) throw new ApiError(409, 'Food item is unavailable');
  let cart = await Cart.findOne({ userId });
  if (!cart) cart = new Cart({ userId, restaurantId: food.restaurantId, items: [] });
  // clearCart intentionally keeps the user's cart document; restore its
  // restaurant as soon as the first item of the next order is added.
  if (!cart.restaurantId) cart.restaurantId = food.restaurantId;
  if (String(cart.restaurantId) !== String(food.restaurantId)) {
    if (!replace) throw new ApiError(409, 'Your cart contains items from another restaurant');
    cart.items.splice(0);
    cart.restaurantId = food.restaurantId;
  }
  const existing = cart.items.find(i => String(i.foodItemId) === foodItemId);
  if (existing) existing.quantity += quantity;
  else cart.items.push({ foodItemId: food._id, quantity } as never);
  await cart.save();
  return getCart(userId);
}
