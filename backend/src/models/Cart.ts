import mongoose, { Schema } from 'mongoose';
const item = new Schema(
  {
    foodItemId: { type: Schema.Types.ObjectId, ref: 'FoodItem', required: true },
    quantity: { type: Number, required: true, min: 1 },
  },
  { _id: false },
);
const schema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    restaurantId: { type: Schema.Types.ObjectId, ref: 'Restaurant' },
    items: [item],
  },
  { timestamps: true },
);
export const Cart = mongoose.model('Cart', schema);
