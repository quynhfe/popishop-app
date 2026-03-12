import { getDatabase } from "./index";

// ─── Order Interface ───────────────────────────────────────────

export interface DBOrder {
    id: number;
    user_id: number | null;
    subtotal: number;
    shipping: number;
    tax: number;
    total: number;
    status: string;
    address: string | null;
    payment_method: string | null;
    created_at: string;
}

// ─── Order Queries ─────────────────────────────────────────────

export function createOrder(order: {
    user_id?: number;
    subtotal: number;
    shipping: number;
    tax: number;
    total: number;
    address?: string;
    payment_method?: string;
    items: { product_id: number; quantity: number; price: number }[];
}): number {
    const database = getDatabase();
    const result = database.runSync(
        `INSERT INTO orders (user_id, subtotal, shipping, tax, total, address, payment_method)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [
            order.user_id ?? null,
            order.subtotal,
            order.shipping,
            order.tax,
            order.total,
            order.address ?? null,
            order.payment_method ?? null,
        ]
    );

    const orderId = result.lastInsertRowId;

    for (const item of order.items) {
        database.runSync(
            "INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)",
            [orderId, item.product_id, item.quantity, item.price]
        );
    }

    return orderId;
}

export function getOrders(userId?: number): DBOrder[] {
    const database = getDatabase();
    if (userId) {
        return database.getAllSync<DBOrder>(
            "SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC",
            [userId]
        );
    }
    return database.getAllSync<DBOrder>(
        "SELECT * FROM orders ORDER BY created_at DESC"
    );
}

export function getTotalRevenue(): number {
    const database = getDatabase();
    const result = database.getFirstSync<{ total: number }>(
        "SELECT COALESCE(SUM(total), 0) as total FROM orders WHERE status != 'Cancelled'"
    );
    return result?.total ?? 0;
}
