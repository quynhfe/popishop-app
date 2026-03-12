import { getDatabase } from './connection';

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
         VALUES (?, ?, ?, ?, ?, ?, 'Processing')`,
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
      'INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)',
      [orderId, item.product_id, item.quantity, item.price]
    );
  }
  return orderId;
}

export interface OrderItem {
  id: number;
  product_id: number;
  quantity: number;
  price: number;
  name: string;
  image_url: string;
}

export interface OrderWithItems extends DBOrder {
  items: OrderItem[];
}

export function getUserOrdersWithItems(userId: number): OrderWithItems[] {
  const db = getDatabase();
  const orders = db.getAllSync<DBOrder>(
    'SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC',
    [userId]
  );

  return orders.map((order) => {
    const items = db.getAllSync<OrderItem>(
      `SELECT oi.id, oi.product_id, oi.quantity, oi.price, p.name, p.image_url 
             FROM order_items oi
             JOIN products p ON oi.product_id = p.id
             WHERE oi.order_id = ?`,
      [order.id]
    );
    return { ...order, items };
  });
}

export function updateOrderStatus(orderId: number, status: string): void {
  const db = getDatabase();
  db.runSync('UPDATE orders SET status = ? WHERE id = ?', [status, orderId]);
}
