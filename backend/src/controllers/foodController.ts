import type { RequestHandler } from 'express';
import { FoodItem } from '../models/FoodItem.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
export const listFoods: RequestHandler = asyncHandler(async (req, res) => {
  const q: any = {};
  if (req.params.restaurantId) q.restaurantId = req.params.restaurantId;
  if (req.query.search) q.name = { $regex: req.query.search, $options: 'i' };
  if (req.query.category) q.category = req.query.category;
  if (req.query.isVeg !== undefined) q.isVeg = req.query.isVeg === 'true';
  if (req.query.maxPrice) q.price = { $lte: Number(req.query.maxPrice) };
  res.json({ success: true, data: await FoodItem.find(q).sort({ category: 1, name: 1 }) });
});
export const getFood: RequestHandler = asyncHandler(async (req, res) => {
  const item = await FoodItem.findById(req.params.id);
  if (!item) throw new ApiError(404, 'Food item not found');
  res.json({ success: true, data: item });
});
export const createFood: RequestHandler = asyncHandler(async (req, res) =>
  res
    .status(201)
    .json({ success: true, message: 'Food created', data: await FoodItem.create(req.body) }),
);
export const updateFood: RequestHandler = asyncHandler(async (req, res) => {
  const item = await FoodItem.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!item) throw new ApiError(404, 'Food item not found');
  res.json({ success: true, message: 'Food updated', data: item });
});
export const deleteFood: RequestHandler = asyncHandler(async (req, res) => {
  const item = await FoodItem.findByIdAndDelete(req.params.id);
  if (!item) throw new ApiError(404, 'Food item not found');
  res.json({ success: true, message: 'Food item deleted' });
});
