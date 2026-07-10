import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { getProductById } from '../data/products';

export interface CartLine {
  productId: number;
  qty: number;
}

export interface CartItem extends CartLine {
  name: string;
  price: number;
  image: string;
}

interface CartContextValue {
  lines: CartLine[];
  items: CartItem[];
  totalItems: number;
  totalPrice: number;
  addToCart: (productId: number, qty?: number) => void;
  removeFromCart: (productId: number) => void;
  setQty: (productId: number, qty: number) => void;
  clearCart: () => void;
}

const STORAGE_KEY = 'merkato-cart';
const CartContext = createContext<CartContextValue | null>(null);

function loadLines(): CartLine[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>(loadLines);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      // storage unavailable — cart just won't persist across reloads
    }
  }, [lines]);

  const addToCart = (productId: number, qty = 1) => {
    setLines((prev) => {
      const existing = prev.find((l) => l.productId === productId);
      if (existing) {
        return prev.map((l) => (l.productId === productId ? { ...l, qty: l.qty + qty } : l));
      }
      return [...prev, { productId, qty }];
    });
  };

  const removeFromCart = (productId: number) => {
    setLines((prev) => prev.filter((l) => l.productId !== productId));
  };

  const setQty = (productId: number, qty: number) => {
    if (qty <= 0) {
      removeFromCart(productId);
      return;
    }
    setLines((prev) => prev.map((l) => (l.productId === productId ? { ...l, qty } : l)));
  };

  const clearCart = () => setLines([]);

  const items: CartItem[] = lines
    .map((line) => {
      const product = getProductById(line.productId);
      if (!product) return null;
      return { productId: line.productId, qty: line.qty, name: product.name, price: product.price, image: product.image };
    })
    .filter((i): i is CartItem => i !== null);

  const totalItems = items.reduce((sum, i) => sum + i.qty, 0);
  const totalPrice = items.reduce((sum, i) => sum + i.qty * i.price, 0);

  return (
    <CartContext.Provider value={{ lines, items, totalItems, totalPrice, addToCart, removeFromCart, setQty, clearCart }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within a CartProvider');
  return ctx;
}
