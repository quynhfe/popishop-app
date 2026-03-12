import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { Product, MOCK_PRODUCTS } from '~/data/mockData';
import { useToast } from './ToastContext';
import { useAuth } from './AuthContext';
import {
  getWishlistDB,
  addToWishlistDB,
  removeFromWishlistDB,
} from '~/services/db/wishlistRepository';

interface WishlistContextType {
  wishlist: Product[];
  isInWishlist: (id: string) => boolean;
  toggleWishlist: (product: Product) => void;
  removeFromWishlist: (id: string) => void;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const { showToast } = useToast();
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      const dbWishlist = getWishlistDB(user.id);
      const mapped = dbWishlist.map((dbItem) => {
        const mockProd = MOCK_PRODUCTS.find((p) => p.id === dbItem.id.toString());
        return {
          ...dbItem,
          id: dbItem.id.toString(),
          image_url: mockProd ? mockProd.image_url : dbItem.image_url,
        } as Product;
      });
      setWishlist(mapped);
    } else {
      setWishlist([]);
    }
  }, [user]);

  const isInWishlist = useCallback(
    (id: string) => {
      return wishlist.some((item) => item.id === id);
    },
    [wishlist]
  );

  const toggleWishlist = useCallback(
    (product: Product) => {
      if (!user) {
        showToast({ message: 'Please log in to save items', type: 'warning' });
        return;
      }

      const isCurrentlySaved = isInWishlist(product.id);
      const productIdNum = parseInt(product.id);

      if (isCurrentlySaved) {
        setWishlist((prev) => prev.filter((item) => item.id !== product.id));
        try {
          removeFromWishlistDB(user.id, productIdNum);
          showToast({ message: 'Removed from Wishlist', type: 'warning' });
        } catch (e) {
          setWishlist((prev) => [...prev, product]);
          showToast({ message: 'Error removing item', type: 'error' });
        }
      } else {
        setWishlist((prev) => [...prev, product]);
        try {
          addToWishlistDB(user.id, productIdNum);
          showToast({ message: 'Product Saved Successfully! 📸', type: 'success' });
        } catch (e) {
          setWishlist((prev) => prev.filter((item) => item.id !== product.id));
          showToast({ message: 'Failed to save product', type: 'error' });
        }
      }
    },
    [wishlist, isInWishlist, user, showToast]
  );

  const removeFromWishlist = useCallback(
    (id: string) => {
      if (!user) return;
      const productToRestore = wishlist.find((p) => p.id === id);
      if (!productToRestore) return;

      setWishlist((prev) => prev.filter((item) => item.id !== id));
      try {
        removeFromWishlistDB(user.id, parseInt(id));
        showToast({ message: 'Removed from Wishlist', type: 'success' });
      } catch (error) {
        setWishlist((prev) => [...prev, productToRestore]);
        showToast({ message: 'Failed to remove from wishlist.', type: 'error' });
      }
    },
    [wishlist, user, showToast]
  );

  return (
    <WishlistContext.Provider
      value={{ wishlist, isInWishlist, toggleWishlist, removeFromWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
}

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (!context) throw new Error('useWishlist must be used within a WishlistProvider');
  return context;
};
