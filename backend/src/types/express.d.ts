import type { HydratedDocument } from 'mongoose';
declare global {
  namespace Express {
    interface Request {
      user?: HydratedDocument<{
        name: string;
        email: string;
        phone: string;
        role: 'USER' | 'ADMIN';
      }>;
    }
  }
}
export {};
