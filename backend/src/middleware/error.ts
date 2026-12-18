import type { ErrorRequestHandler, RequestHandler } from 'express';
import { ApiError } from '../utils/ApiError.js';
export const notFound: RequestHandler = (req, _res, next) =>
  next(new ApiError(404, `Route ${req.method} ${req.path} not found`));
export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  const status = err instanceof ApiError ? err.statusCode : 500;
  res.status(status).json({
    success: false,
    message: status === 500 ? 'Internal server error' : err.message,
    errors: err.errors,
  });
};
