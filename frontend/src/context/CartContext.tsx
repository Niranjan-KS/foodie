import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { toast } from 'sonner';
import { cartService } from '../services';
import type { Cart } from '../types';
import { useAuth } from './AuthContext';
type Value = {
  cart: Cart;
  count: number;
  subtotal: number;
  refresh: () => Promise<void>;
  add: (id: string) => Promise<void>;
  update: (id: string, q: number) => Promise<void>;
  remove: (id: string) => Promise<void>;
  clear: () => Promise<void>;
};
const C = createContext<Value>(null!);
export function CartProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [cart, setCart] = useState<Cart>(null);
  const refresh = async () => {
    if (!user) {
      setCart(null);
      return;
    }
    try {
      setCart((await cartService.get()).data.data);
    } catch {
      setCart(null);
    }
  };
  useEffect(() => {
    void refresh();
  }, [user]);
  const add = async (id: string) => {
    if (!user) {
      toast.error('Please sign in to add items');
      throw new Error('auth');
    }
    try {
      setCart((await cartService.add(id)).data.data);
      toast.success('Added to cart');
    } catch (e: any) {
      if (
        e.response?.status === 409 &&
        confirm('Your cart has food from another restaurant. Clear it and start a new order?')
      ) {
        setCart((await cartService.add(id, 1, true)).data.data);
        toast.success('Cart started for this restaurant');
      } else throw e;
    }
  };
  const update = async (id: string, q: number) =>
    setCart((await cartService.update(id, q)).data.data);
  const remove = async (id: string) => {
    setCart((await cartService.remove(id)).data.data);
    toast.success('Item removed');
  };
  const clear = async () => {
    await cartService.clear();
    setCart(null);
  };
  const count = useMemo(() => cart?.items.reduce((s, i) => s + i.quantity, 0) || 0, [cart]);
  const subtotal = useMemo(
    () => cart?.items.reduce((s, i) => s + i.foodItemId.price * i.quantity, 0) || 0,
    [cart],
  );
  return (
    <C.Provider value={{ cart, count, subtotal, refresh, add, update, remove, clear }}>
      {children}
    </C.Provider>
  );
}
export const useCart = () => useContext(C);
