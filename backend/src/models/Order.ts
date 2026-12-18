import mongoose, { Schema } from 'mongoose';
const item = new Schema(
  {
    foodItemId: { type: Schema.Types.ObjectId, ref: 'FoodItem', required: true },
    name: String,
    unitPrice: Number,
    quantity: Number,
    lineTotal: Number,
    isVeg: Boolean,
  },
  { _id: false },
);
const address = new Schema(
  {
    fullName: String,
    phone: String,
    house: String,
    street: String,
    area: String,
    city: String,
    state: String,
    pinCode: String,
  },
  { _id: false },
);
const schema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    restaurantId: { type: Schema.Types.ObjectId, ref: 'Restaurant', required: true },
    items: [item],
    deliveryAddress: address,
    voucherCode: String,
    subtotal: Number,
    deliveryFee: Number,
    taxes: Number,
    discount: Number,
    grandTotal: Number,
    paymentMethod: { type: String, enum: ['CARD', 'COD'], required: true },
    paymentStatus: {
      type: String,
      enum: ['PENDING', 'PAID', 'FAILED', 'REFUNDED'],
      default: 'PENDING',
    },
    transactionId: String,
    status: {
      type: String,
      enum: ['PLACED', 'CONFIRMED', 'PREPARING', 'OUT_FOR_DELIVERY', 'DELIVERED', 'CANCELLED'],
      default: 'PLACED',
    },
    placedAt: { type: Date, required: true },
    editableUntil: { type: Date, required: true },
  },
  { timestamps: true },
);
schema.index({ userId: 1, createdAt: -1 });
export const Order = mongoose.model('Order', schema);
