import React, { createContext, useContext, useState, useCallback } from "react";
import { Product } from "../data/mockData";

// ─── Types ────────────────────────────────────────────────────

export interface CartItem {
    id: string;
    name: string;
    price: number;
    image_url: string | number;
    quantity: number;
}

interface CartContextType {
    cartItems: CartItem[];
    totalItems: number;
    subtotal: number;
    addToCart: (product: Product) => void;
    removeFromCart: (id: string) => void;
    updateQuantity: (id: string, delta: number) => void;
    clearCart: () => void;
}

// ─── Context ──────────────────────────────────────────────────

const CartContext = createContext<CartContextType | undefined>(undefined);

// ─── Provider ─────────────────────────────────────────────────

export function CartProvider({ children }: { children: React.ReactNode }) {
    const [cartItems, setCartItems] = useState<CartItem[]>([]);

    const addToCart = useCallback((product: Product) => {
        setCartItems((prev) => {
            const existing = prev.find((item) => item.id === product.id);
            if (existing) {
                // Nếu đã có → tăng số lượng
                return prev.map((item) =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }
            // Chưa có → thêm mới với quantity = 1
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
    }, []);

    const removeFromCart = useCallback((id: string) => {
        setCartItems((prev) => prev.filter((item) => item.id !== id));
    }, []);

    /**
     * delta = +1 hoặc -1
     * Không cho phép giảm xuống dưới 1 (caller tự xử lý modal xoá khi qty = 1)
     */
    const updateQuantity = useCallback((id: string, delta: number) => {
        setCartItems((prev) =>
            prev.map((item) => {
                if (item.id !== id) return item;
                const newQty = item.quantity + delta;
                if (newQty < 1) return item; // không giảm về 0
                return { ...item, quantity: newQty };
            })
        );
    }, []);

    const clearCart = useCallback(() => {
        setCartItems([]);
    }, []);

    const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = cartItems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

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
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

// ─── Hook ─────────────────────────────────────────────────────

export function useCart(): CartContextType {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error("useCart must be used within a CartProvider");
    }
    return context;
}
