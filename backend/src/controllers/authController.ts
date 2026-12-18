import type { RequestHandler } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
const sign = (id: string) =>
  jwt.sign({ id }, process.env.JWT_SECRET || 'development-secret', { expiresIn: '7d' });
export const register: RequestHandler = asyncHandler(async (req, res) => {
  const { name, email, phone, password } = req.body;
  if (await User.exists({ email: email.toLowerCase() }))
    throw new ApiError(409, 'Email is already registered');
  const user = await User.create({ name, email, phone, password: await bcrypt.hash(password, 12) });
  res.status(201).json({
    success: true,
    message: 'Account created',
    data: {
      token: sign(String(user._id)),
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
      },
    },
  });
});
export const login: RequestHandler = asyncHandler(async (req, res) => {
  const user = await User.findOne({ email: req.body.email.toLowerCase() }).select('+password');
  if (!user || !(await bcrypt.compare(req.body.password, user.password)))
    throw new ApiError(401, 'Invalid email or password');
  res.json({
    success: true,
    message: 'Welcome back',
    data: {
      token: sign(String(user._id)),
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
      },
    },
  });
});
export const me: RequestHandler = (req, res) => {
  const u = req.user!;
  res.json({
    success: true,
    data: { id: u._id, name: u.name, email: u.email, phone: u.phone, role: u.role },
  });
};
