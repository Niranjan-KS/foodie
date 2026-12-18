import type { RequestHandler } from 'express';
import { validationResult } from 'express-validator';
export const validate: RequestHandler = (req, res, next) => {
  const result = validationResult(req);
  if (!result.isEmpty()) {
    res.status(422).json({ success: false, message: 'Validation failed', errors: result.array() });
    return;
  }
  next();
};
