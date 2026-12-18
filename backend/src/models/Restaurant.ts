import mongoose, { Schema } from 'mongoose';
const schema = new Schema(
  {
    name: { type: String, required: true, index: true },
    description: { type: String, required: true },
    cuisine: [{ type: String, required: true }],
    rating: { type: Number, min: 0, max: 5, default: 4 },
    deliveryTime: { type: Number, required: true },
    deliveryFee: { type: Number, required: true },
    minimumOrder: { type: Number, required: true },
    image: { type: String, required: true },
    address: { type: String, required: true },
    isOpen: { type: Boolean, default: true },
    featured: { type: Boolean, default: false },
    offer: { type: String, default: '' },
  },
  { timestamps: true },
);
export const Restaurant = mongoose.model('Restaurant', schema);
