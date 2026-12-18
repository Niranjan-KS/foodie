import { FoodItem } from '../models/FoodItem.js';
import { Restaurant } from '../models/Restaurant.js';
import { Voucher } from '../models/Voucher.js';
import { ApiError } from '../utils/ApiError.js';
export type RequestedItem = { foodItemId: string; quantity: number };
export async function calculateOrder(items: RequestedItem[], voucherCode?: string) {
  if (!items.length) throw new ApiError(400, 'Order must contain at least one item');
  const ids = items.map(i => i.foodItemId);
  const foods = await FoodItem.find({ _id: { $in: ids } });
  if (foods.length !== new Set(ids).size)
    throw new ApiError(400, 'One or more food items are invalid');
  const restaurantId = String(foods[0]?.restaurantId);
  if (foods.some(f => String(f.restaurantId) !== restaurantId))
    throw new ApiError(400, 'All items must be from one restaurant');
  if (foods.some(f => !f.isAvailable))
    throw new ApiError(409, 'One or more food items are unavailable');
  const restaurant = await Restaurant.findById(restaurantId);
  if (!restaurant || !restaurant.isOpen)
    throw new ApiError(409, 'Restaurant is not accepting orders');
  const snapshots = items.map(requested => {
    if (!Number.isInteger(requested.quantity) || requested.quantity < 1)
      throw new ApiError(400, 'Quantity must be at least 1');
    const food = foods.find(f => String(f._id) === requested.foodItemId)!;
    return {
      foodItemId: food._id,
      name: food.name,
      unitPrice: food.price,
      quantity: requested.quantity,
      lineTotal: food.price * requested.quantity,
      isVeg: food.isVeg,
    };
  });
  const subtotal = snapshots.reduce((sum, item) => sum + (item.lineTotal || 0), 0);
  let deliveryFee = restaurant.deliveryFee;
  let discount = 0;
  let appliedVoucher;
  if (voucherCode) {
    appliedVoucher = await Voucher.findOne({ code: voucherCode.toUpperCase() });
    if (!appliedVoucher || !appliedVoucher.isActive || appliedVoucher.expiryDate < new Date())
      throw new ApiError(400, 'Voucher is invalid or expired');
    if (subtotal < appliedVoucher.minimumOrder)
      throw new ApiError(400, `Minimum order is ₹${appliedVoucher.minimumOrder}`);
    if (appliedVoucher.discountType === 'PERCENT')
      discount = Math.min(
        (subtotal * appliedVoucher.discountValue) / 100,
        appliedVoucher.maxDiscount ?? Infinity,
      );
    if (appliedVoucher.discountType === 'FLAT') discount = appliedVoucher.discountValue;
    if (appliedVoucher.discountType === 'FREE_DELIVERY') deliveryFee = 0;
    discount = Math.min(discount, subtotal);
  }
  const taxes = Math.round((subtotal - discount) * 0.05 * 100) / 100;
  const grandTotal = Math.max(0, subtotal + deliveryFee + taxes - discount);
  return {
    restaurant,
    snapshots,
    subtotal,
    deliveryFee,
    taxes,
    discount,
    grandTotal,
    voucher: appliedVoucher,
  };
}
