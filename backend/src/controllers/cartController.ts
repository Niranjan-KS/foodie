import type { RequestHandler } from 'express';
import { Cart } from '../models/Cart.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { addCartItem, getCart } from '../services/cartService.js';
export const readCart: RequestHandler = asyncHandler(async (req, res) =>
  res.json({ success: true, data: await getCart(String(req.user!._id)) }),
);
export const addItem: RequestHandler = asyncHandler(async (req, res) =>
  res.status(201).json({
    success: true,
    message: 'Item added to cart',
    data: await addCartItem(
      String(req.user!._id),
      req.body.foodItemId,
      Number(req.body.quantity || 1),
      Boolean(req.body.replace),
    ),
  }),
);
export const updateItem: RequestHandler = asyncHandler(async (req, res) => {
  const quantity = Number(req.body.quantity);
  if (!Number.isInteger(quantity) || quantity < 1)
    throw new ApiError(400, 'Quantity must be at least 1');
  const cart = await Cart.findOne({ userId: req.user!._id });
  const item = cart?.items.find(i => String(i.foodItemId) === req.params.itemId);
  if (!cart || !item) throw new ApiError(404, 'Cart item not found');
  item.quantity = quantity;
  await cart.save();
  res.json({ success: true, message: 'Cart updated', data: await getCart(String(req.user!._id)) });
});
export const removeItem: RequestHandler = asyncHandler(async (req, res) => {
  const cart = await Cart.findOne({ userId: req.user!._id });
  if (!cart) throw new ApiError(404, 'Cart not found');
  cart.items.pull({ foodItemId: req.params.itemId });
  await cart.save();
  res.json({ success: true, message: 'Item removed', data: await getCart(String(req.user!._id)) });
});
export const clearCart: RequestHandler = asyncHandler(async (req, res) => {
  await Cart.findOneAndUpdate(
    { userId: req.user!._id },
    { items: [], $unset: { restaurantId: 1 } },
  );
  res.json({ success: true, message: 'Cart cleared' });
});
