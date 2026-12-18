import type { RequestHandler } from 'express';
import { Order } from '../models/Order.js';
import { Cart } from '../models/Cart.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { calculateOrder } from '../services/pricingService.js';
const txn = () =>
  `TXN-FD-${new Date().toISOString().slice(0, 10).replaceAll('-', '')}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
export const createOrder: RequestHandler = asyncHandler(async (req, res) => {
  const pricing = await calculateOrder(req.body.items, req.body.voucherCode);
  const placedAt = new Date();
  const isCard = req.body.paymentMethod === 'CARD';
  if (isCard && req.body.paymentToken !== 'demo-payment-token')
    throw new ApiError(400, 'Invalid demo payment token');
  const order = await Order.create({
    userId: req.user!._id,
    restaurantId: pricing.restaurant._id,
    items: pricing.snapshots,
    deliveryAddress: req.body.deliveryAddress,
    voucherCode: pricing.voucher?.code,
    subtotal: pricing.subtotal,
    deliveryFee: pricing.deliveryFee,
    taxes: pricing.taxes,
    discount: pricing.discount,
    grandTotal: pricing.grandTotal,
    paymentMethod: req.body.paymentMethod,
    paymentStatus: isCard ? 'PAID' : 'PENDING',
    transactionId: isCard ? txn() : undefined,
    status: 'PLACED',
    placedAt,
    editableUntil: new Date(placedAt.getTime() + 120000),
  });
  await Cart.findOneAndUpdate(
    { userId: req.user!._id },
    { items: [], $unset: { restaurantId: 1 } },
  );
  res.status(201).json({ success: true, message: 'Order successfully placed', data: order });
});
export const listOrders: RequestHandler = asyncHandler(async (req, res) => {
  const q = req.user!.role === 'ADMIN' ? {} : { userId: req.user!._id };
  res.json({
    success: true,
    data: await Order.find(q).populate('restaurantId').sort({ createdAt: -1 }),
  });
});
export const getOrder: RequestHandler = asyncHandler(async (req, res) => {
  const q: any = { _id: req.params.id };
  if (req.user!.role !== 'ADMIN') q.userId = req.user!._id;
  const order = await Order.findOne(q).populate('restaurantId');
  if (!order) throw new ApiError(404, 'Order not found');
  res.json({ success: true, data: order });
});
export const editOrderItems: RequestHandler = asyncHandler(async (req, res) => {
  const order = await Order.findOne({ _id: req.params.id, userId: req.user!._id });
  if (!order) throw new ApiError(404, 'Order not found');
  if (new Date() > order.editableUntil)
    throw new ApiError(403, 'The 2-minute order modification window has expired.');
  const pricing = await calculateOrder(req.body.items, order.voucherCode || undefined);
  if (String(pricing.restaurant._id) !== String(order.restaurantId))
    throw new ApiError(400, 'Restaurant cannot be changed');
  Object.assign(order, {
    items: pricing.snapshots,
    subtotal: pricing.subtotal,
    deliveryFee: pricing.deliveryFee,
    taxes: pricing.taxes,
    discount: pricing.discount,
    grandTotal: pricing.grandTotal,
    paymentStatus: order.paymentMethod === 'CARD' ? 'PAID' : order.paymentStatus,
  });
  await order.save();
  res.json({ success: true, message: 'Order items updated', data: order });
});
export const updateOrderStatus: RequestHandler = asyncHandler(async (req, res) => {
  const order = await Order.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status },
    { new: true, runValidators: true },
  );
  if (!order) throw new ApiError(404, 'Order not found');
  res.json({ success: true, message: 'Order status updated', data: order });
});
export const deleteOrder: RequestHandler = asyncHandler(async (req, res) => {
  const q: any = { _id: req.params.id };
  if (req.user!.role !== 'ADMIN') Object.assign(q, { userId: req.user!._id, status: 'CANCELLED' });
  if (!(await Order.findOneAndDelete(q)))
    throw new ApiError(403, 'Only cancelled orders may be deleted');
  res.json({ success: true, message: 'Order deleted' });
});
