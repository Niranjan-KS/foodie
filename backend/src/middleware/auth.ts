import type { RequestHandler } from 'express';
import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
type Payload = { id: string };
export const authenticateUser: RequestHandler = asyncHandler(async (req, _res, next) => {
  const token = req.headers.authorization?.replace('Bearer ', '');
  if (!token) throw new ApiError(401, 'Authentication required');
  const decoded = jwt.verify(token, process.env.JWT_SECRET || 'development-secret') as Payload;
  const user = await User.findById(decoded.id);
  if (!user) throw new ApiError(401, 'User no longer exists');
  req.user = user;
  next();
});
export const requireAdmin: RequestHandler = (req, _res, next) => {
  if (req.user?.role !== 'ADMIN') return next(new ApiError(403, 'Administrator access required'));
  next();
};
