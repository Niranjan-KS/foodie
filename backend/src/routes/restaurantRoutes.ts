import { Router } from 'express';
import * as c from '../controllers/restaurantController.js';
import { listFoods } from '../controllers/foodController.js';
import { authenticateUser, requireAdmin } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { objectId } from '../validators/index.js';
export const restaurantRouter = Router();
restaurantRouter.get('/', c.listRestaurants);
restaurantRouter.get('/:id', objectId(), validate, c.getRestaurant);
restaurantRouter.get('/:restaurantId/foods', objectId('restaurantId'), validate, listFoods);
restaurantRouter.post('/', authenticateUser, requireAdmin, c.createRestaurant);
restaurantRouter.put(
  '/:id',
  authenticateUser,
  requireAdmin,
  objectId(),
  validate,
  c.updateRestaurant,
);
restaurantRouter.delete(
  '/:id',
  authenticateUser,
  requireAdmin,
  objectId(),
  validate,
  c.deleteRestaurant,
);
