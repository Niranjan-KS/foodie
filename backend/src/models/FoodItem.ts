import mongoose, { Schema } from 'mongoose';
const schema = new Schema(
  {
    restaurantId: { type: Schema.Types.ObjectId, ref: 'Restaurant', required: true, index: true },
    name: { type: String, required: true },
    description: { type: String, required: true },
    category: { type: String, required: true, index: true },
    price: { type: Number, required: true, min: 0 },
    image: { type: String, required: true },
    isVeg: { type: Boolean, required: true },
    isAvailable: { type: Boolean, default: true },
    rating: { type: Number, min: 0, max: 5, default: 4 },
    preparationTime: { type: Number, default: 20 },
  },
  { timestamps: true },
);
export const FoodItem = mongoose.model('FoodItem', schema);
