import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { useAuth } from './AuthContext';
import { useToast } from './ToastContext';
import {
  getCartItemsDB,
  addToCartDB,
  updateCartQuantityDB,
  removeFromCartDB,
  clearCartDB,
} from '~/services/db/cartRepository';
// IMPORT DB PRODUCT INSTEAD OF MOCK DATA
import { DBProduct, getProductById } from '~/services/database';

export interface CartItem {
  id: number; // Changed to number for DB
  name: string;
  price: number;
  image_url: string | null;
  quantity: number;
}

interface CartContextType {
  cartItems: CartItem[];
  totalItems: number;
  subtotal: number;
  addToCart: (product: DBProduct) => void;
  removeFromCart: (id: string | number) => void;
  updateQuantity: (id: string | number, delta: number) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const { user } = useAuth();
  const { showToast } = useToast();

  useEffect(() => {
    if (user) {
      const dbCart = getCartItemsDB(user.id);

      const mapped = dbCart.map((c: any) => {
        const productId = c.product_id || c.id;
        const p = getProductById(productId);

        return {
          id: productId,
          name: p ? p.name : c.name || 'Unknown',
          price: p ? (p.sale_price ?? p.price) : c.price,
          image_url: p ? p.image_url : c.image_url,
          quantity: c.quantity,
        };
      });
      setCartItems(mapped);
    } else {
      setCartItems([]);
    }
  }, [user]);

  const addToCart = useCallback(
    (product: DBProduct) => {
      if (!user) {
        showToast({ message: 'Please log in to shop', type: 'warning' });
        return;
      }

      setCartItems((prev) => {
        const existing = prev.find((item) => item.id === product.id);
        if (existing) {
          return prev.map((item) =>
            item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
          );
        }
        return [
          ...prev,
          {
            id: product.id,
            name: product.name,
            price: product.sale_price ?? product.price,
            image_url: product.image_url,
            quantity: 1,
          },
        ];
      });

      try {
        addToCartDB(user.id, product.id);
        showToast({ message: 'Added to cart! 🛍️', type: 'success' });
      } catch (e) {
        showToast({ message: 'Database Error', type: 'error' });
      }
    },
    [user, showToast]
  );

  const removeFromCart = useCallback(
    (id: string | number) => {
      if (!user) return;
      setCartItems((prev) => prev.filter((item) => item.id.toString() !== id.toString()));
      try {
        removeFromCartDB(user.id, Number(id));
      } catch (e) {}
    },
    [user]
  );

  const updateQuantity = useCallback(
    (id: string | number, delta: number) => {
      if (!user) return;
      setCartItems((prev) =>
        prev.map((item) => {
          if (item.id.toString() !== id.toString()) return item;
          const newQty = item.quantity + delta;
          if (newQty < 1) return item;
          return { ...item, quantity: newQty };
        })
      );
      try {
        updateCartQuantityDB(user.id, Number(id), delta);
      } catch (e) {}
    },
    [user]
  );

  const clearCart = useCallback(() => {
    if (!user) return;
    setCartItems([]);
    try {
      clearCartDB(user.id);
    } catch (e) {}
  }, [user]);

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        totalItems,
        subtotal,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
      }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextType {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider');
  return context;
}
