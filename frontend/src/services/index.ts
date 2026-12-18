import { api } from '../api/client';
import type { Address } from '../types';
export const authService = {
  login: (email: string, password: string) => api.post('/auth/login', { email, password }),
  register: (data: Record<string, string>) => api.post('/auth/register', data),
  me: () => api.get('/auth/me'),
};
export const restaurantService = {
  list: (params?: Record<string, string>) => api.get('/restaurants', { params }),
  one: (id: string) => api.get(`/restaurants/${id}`),
  foods: (id: string) => api.get(`/restaurants/${id}/foods`),
};
export const foodService = {
  list: (params?: Record<string, string>) => api.get('/foods', { params }),
};
export const cartService = {
  get: () => api.get('/cart'),
  add: (foodItemId: string, quantity = 1, replace = false) =>
    api.post('/cart/items', { foodItemId, quantity, replace }),
  update: (id: string, quantity: number) => api.put(`/cart/items/${id}`, { quantity }),
  remove: (id: string) => api.delete(`/cart/items/${id}`),
  clear: () => api.delete('/cart'),
};
export const voucherService = {
  list: () => api.get('/vouchers'),
  validate: (code: string, cartAmount: number) =>
    api.post('/vouchers/validate', { code, cartAmount }),
};
export const orderService = {
  list: () => api.get('/orders'),
  one: (id: string) => api.get(`/orders/${id}`),
  create: (data: {
    items: { foodItemId: string; quantity: number }[];
    voucherCode?: string;
    deliveryAddress: Address;
    paymentMethod: string;
    paymentToken?: string;
  }) => api.post('/orders', data),
  edit: (id: string, items: { foodItemId: string; quantity: number }[]) =>
    api.put(`/orders/${id}/items`, { items }),
  status: (id: string, status: string) => api.patch(`/orders/${id}/status`, { status }),
};
