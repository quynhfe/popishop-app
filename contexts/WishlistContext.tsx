import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { useToast } from './ToastContext';
import { useAuth } from './AuthContext';
import {
  getWishlistDB,
  addToWishlistDB,
  removeFromWishlistDB,
} from '~/services/db/wishlistRepository';
// IMPORT DB PRODUCT INSTEAD OF MOCK DATA
import { DBProduct, getProductById } from '~/services/database';

interface WishlistContextType {
  wishlist: DBProduct[];
  isInWishlist: (id: string | number) => boolean;
  toggleWishlist: (product: DBProduct) => void;
  removeFromWishlist: (id: string | number) => void;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const [wishlist, setWishlist] = useState<DBProduct[]>([]);
  const { showToast } = useToast();
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      const dbWishlist = getWishlistDB(user.id);

      // Fetch full product details from SQLite
      const mapped = dbWishlist
        .map((dbItem: any) => {
          const productId = dbItem.product_id || dbItem.id;
          return getProductById(productId);
        })
        .filter(Boolean) as DBProduct[]; // Filter out nulls if product was deleted

      setWishlist(mapped);
    } else {
      setWishlist([]);
    }
  }, [user]);

  const isInWishlist = useCallback(
    (id: string | number) => {
      return wishlist.some((item) => item.id.toString() === id.toString());
    },
    [wishlist]
  );

  const toggleWishlist = useCallback(
    (product: DBProduct) => {
      if (!user) {
        showToast({ message: 'Please log in to save items', type: 'warning' });
        return;
      }

      const isCurrentlySaved = isInWishlist(product.id);

      if (isCurrentlySaved) {
        setWishlist((prev) => prev.filter((item) => item.id !== product.id));
        try {
          removeFromWishlistDB(user.id, product.id);
          showToast({ message: 'Removed from Wishlist', type: 'warning' });
        } catch (e) {
          // Revert on error
          setWishlist((prev) => [...prev, product]);
          showToast({ message: 'Error removing item', type: 'error' });
        }
      } else {
        setWishlist((prev) => [...prev, product]);
        try {
          addToWishlistDB(user.id, product.id);
          showToast({ message: 'Product Saved Successfully! 📸', type: 'success' });
        } catch (e) {
          // Revert on error
          setWishlist((prev) => prev.filter((item) => item.id !== product.id));
          showToast({ message: 'Failed to save product', type: 'error' });
        }
      }
    },
    [wishlist, isInWishlist, user, showToast]
  );

  const removeFromWishlist = useCallback(
    (id: string | number) => {
      if (!user) return;
      const productToRestore = wishlist.find((p) => p.id.toString() === id.toString());
      if (!productToRestore) return;

      setWishlist((prev) => prev.filter((item) => item.id.toString() !== id.toString()));
      try {
        removeFromWishlistDB(user.id, Number(id));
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
