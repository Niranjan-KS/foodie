import mongoose, { Schema } from 'mongoose';
const schema = new Schema(
  {
    code: { type: String, required: true, unique: true, uppercase: true, index: true },
    description: { type: String, required: true },
    discountType: { type: String, enum: ['PERCENT', 'FLAT', 'FREE_DELIVERY'], required: true },
    discountValue: { type: Number, default: 0 },
    maxDiscount: { type: Number, default: null },
    minimumOrder: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
    expiryDate: { type: Date, required: true },
  },
  { timestamps: true },
);
export const Voucher = mongoose.model('Voucher', schema);
