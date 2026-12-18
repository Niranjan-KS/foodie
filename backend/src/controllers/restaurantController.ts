import type { RequestHandler } from 'express';
import { Restaurant } from '../models/Restaurant.js';
import { FoodItem } from '../models/FoodItem.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
export const listRestaurants: RequestHandler = asyncHandler(async (req, res) => {
  const q: any = {};
  if (req.query.search)
    q.$or = [
      { name: { $regex: req.query.search, $options: 'i' } },
      { cuisine: { $regex: req.query.search, $options: 'i' } },
    ];
  if (req.query.cuisine && req.query.cuisine !== 'All') q.cuisine = req.query.cuisine;
  if (req.query.rating) q.rating = { $gte: Number(req.query.rating) };
  if (req.query.deliveryTime) q.deliveryTime = { $lte: Number(req.query.deliveryTime) };
  res.json({ success: true, data: await Restaurant.find(q).sort({ featured: -1, rating: -1 }) });
});
export const getRestaurant: RequestHandler = asyncHandler(async (req, res) => {
  const restaurant = await Restaurant.findById(req.params.id);
  if (!restaurant) throw new ApiError(404, 'Restaurant not found');
  res.json({ success: true, data: restaurant });
});
export const createRestaurant: RequestHandler = asyncHandler(async (req, res) =>
  res.status(201).json({
    success: true,
    message: 'Restaurant created',
    data: await Restaurant.create(req.body),
  }),
);
export const updateRestaurant: RequestHandler = asyncHandler(async (req, res) => {
  const item = await Restaurant.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!item) throw new ApiError(404, 'Restaurant not found');
  res.json({ success: true, message: 'Restaurant updated', data: item });
});
export const deleteRestaurant: RequestHandler = asyncHandler(async (req, res) => {
  const item = await Restaurant.findByIdAndDelete(req.params.id);
  if (!item) throw new ApiError(404, 'Restaurant not found');
  await FoodItem.deleteMany({ restaurantId: item._id });
  res.json({ success: true, message: 'Restaurant deleted' });
});
