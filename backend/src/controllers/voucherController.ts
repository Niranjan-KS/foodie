import type { RequestHandler } from 'express';
import { Voucher } from '../models/Voucher.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
export const listVouchers: RequestHandler = asyncHandler(async (_req, res) =>
  res.json({ success: true, data: await Voucher.find().sort({ code: 1 }) }),
);
export const validateVoucher: RequestHandler = asyncHandler(async (req, res) => {
  const v = await Voucher.findOne({ code: String(req.body.code).toUpperCase() });
  const amount = Number(req.body.cartAmount);
  if (!v || !v.isActive || v.expiryDate < new Date())
    throw new ApiError(400, 'Voucher is invalid or expired');
  if (amount < v.minimumOrder) throw new ApiError(400, `Minimum order is ₹${v.minimumOrder}`);
  let discount = 0;
  if (v.discountType === 'PERCENT')
    discount = Math.min((amount * v.discountValue) / 100, v.maxDiscount ?? Infinity);
  if (v.discountType === 'FLAT') discount = Math.min(amount, v.discountValue);
  res.json({
    success: true,
    message: 'Voucher applied successfully',
    data: { voucher: v, discount, freeDelivery: v.discountType === 'FREE_DELIVERY' },
  });
});
export const createVoucher: RequestHandler = asyncHandler(async (req, res) =>
  res
    .status(201)
    .json({ success: true, message: 'Voucher created', data: await Voucher.create(req.body) }),
);
export const updateVoucher: RequestHandler = asyncHandler(async (req, res) => {
  const v = await Voucher.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!v) throw new ApiError(404, 'Voucher not found');
  res.json({ success: true, message: 'Voucher updated', data: v });
});
export const deleteVoucher: RequestHandler = asyncHandler(async (req, res) => {
  if (!(await Voucher.findByIdAndDelete(req.params.id)))
    throw new ApiError(404, 'Voucher not found');
  res.json({ success: true, message: 'Voucher deleted' });
});
