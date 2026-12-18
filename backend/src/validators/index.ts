import { body, param } from 'express-validator';
export const objectId = (key = 'id') =>
  param(key).isMongoId().withMessage(`${key} must be a valid MongoDB ObjectId`);
export const registerRules = [
  body('name').trim().isLength({ min: 2 }),
  body('email').isEmail().normalizeEmail(),
  body('phone').matches(/^[6-9]\d{9}$/),
  body('password').isLength({ min: 6 }),
];
export const loginRules = [body('email').isEmail().normalizeEmail(), body('password').notEmpty()];
export const cartRules = [
  body('foodItemId').isMongoId(),
  body('quantity').optional().isInt({ min: 1, max: 20 }),
];
export const orderRules = [
  body('items').isArray({ min: 1 }),
  body('items.*.foodItemId').isMongoId(),
  body('items.*.quantity').isInt({ min: 1, max: 20 }),
  body('paymentMethod').isIn(['CARD', 'COD']),
  body('deliveryAddress.fullName').trim().notEmpty(),
  body('deliveryAddress.phone').matches(/^[6-9]\d{9}$/),
  body('deliveryAddress.pinCode').matches(/^\d{6}$/),
];
