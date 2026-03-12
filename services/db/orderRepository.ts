import { getDatabase } from './connection';
import { MOCK_PRODUCTS } from '~/data/mockData';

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
    // Lấy order_items thuần từ SQLite, không JOIN với products
    const rawItems = db.getAllSync<{ id: number; product_id: number; quantity: number; price: number }>(
      `SELECT id, product_id, quantity, price FROM order_items WHERE order_id = ?`,
      [order.id]
    );

    // Map thông tin từ MOCK_PRODUCTS (bộ nhớ ảo)
    const items: OrderItem[] = rawItems.map((item) => {
      const p = MOCK_PRODUCTS.find((mp) => mp.id === String(item.product_id));
      return {
        id: item.id,
        product_id: item.product_id,
        quantity: item.quantity,
        price: item.price,
        name: p ? p.name : 'Unknown Product',
        image_url: p ? p.image_url : null,
      };
    });

    return { ...order, items };
  });
}

export function updateOrderStatus(orderId: number, status: string): void {
  const db = getDatabase();
  db.runSync('UPDATE orders SET status = ? WHERE id = ?', [status, orderId]);
}

// ─── Admin Queries ───────────────────────────────────────────

export interface AdminOrder extends DBOrder {
  customer_name: string;
  customer_email: string;
  item_count: number;
}

/**
 * Get all orders for admin with customer info
 */
export function getAllOrders(): AdminOrder[] {
  const db = getDatabase();
  return db.getAllSync<AdminOrder>(
    `SELECT o.*, 
            COALESCE(u.name, 'Guest') as customer_name,
            COALESCE(u.email, '') as customer_email,
            (SELECT COUNT(*) FROM order_items oi WHERE oi.order_id = o.id) as item_count
     FROM orders o
     LEFT JOIN users u ON o.user_id = u.id
     ORDER BY o.created_at DESC`
  );
}

/**
 * Get recent orders for admin dashboard
 */
export function getRecentOrdersForAdmin(limit: number = 5): AdminOrder[] {
  const db = getDatabase();
  return db.getAllSync<AdminOrder>(
    `SELECT o.*, 
            COALESCE(u.name, 'Guest') as customer_name,
            COALESCE(u.email, '') as customer_email,
            (SELECT COUNT(*) FROM order_items oi WHERE oi.order_id = o.id) as item_count
     FROM orders o
     LEFT JOIN users u ON o.user_id = u.id
     ORDER BY o.created_at DESC
     LIMIT ?`,
    [limit]
  );
}

/**
 * Get total revenue filtered by time range
 */
export function getRevenueByRange(range: 'today' | 'week' | 'month' | 'year'): number {
  const db = getDatabase();
  let dateFilter: string;

  switch (range) {
    case 'today':
      dateFilter = "date(o.created_at) = date('now')";
      break;
    case 'week':
      dateFilter = "o.created_at >= date('now', '-7 days')";
      break;
    case 'month':
      dateFilter = "o.created_at >= date('now', '-1 month')";
      break;
    case 'year':
      dateFilter = "o.created_at >= date('now', '-1 year')";
      break;
  }

  const result = db.getFirstSync<{ total: number | null }>(
    `SELECT SUM(total) as total FROM orders o
     WHERE (status = 'Delivered' OR status = 'Completed' OR status = 'Processing')
     AND ${dateFilter}`
  );
  return result?.total ?? 0;
}

/**
 * Get order count filtered by time range
 */
export function getOrderCountByRange(range: 'today' | 'week' | 'month' | 'year'): number {
  const db = getDatabase();
  let dateFilter: string;

  switch (range) {
    case 'today':
      dateFilter = "date(created_at) = date('now')";
      break;
    case 'week':
      dateFilter = "created_at >= date('now', '-7 days')";
      break;
    case 'month':
      dateFilter = "created_at >= date('now', '-1 month')";
      break;
    case 'year':
      dateFilter = "created_at >= date('now', '-1 year')";
      break;
  }

  const result = db.getFirstSync<{ count: number }>(
    `SELECT COUNT(*) as count FROM orders WHERE ${dateFilter}`
  );
  return result?.count ?? 0;
}

/**
 * Get total order count
 */
export function getOrderCount(): number {
  const db = getDatabase();
  const result = db.getFirstSync<{ count: number }>('SELECT COUNT(*) as count FROM orders');
  return result?.count ?? 0;
}

/**
 * Get unique customer count
 */
export function getCustomerCount(): number {
  const db = getDatabase();
  const result = db.getFirstSync<{ count: number }>(
    'SELECT COUNT(DISTINCT user_id) as count FROM orders WHERE user_id IS NOT NULL'
  );
  return result?.count ?? 0;
}

/**
 * Get total revenue from all completed orders
 */
export function getTotalRevenue(): number {
  const db = getDatabase();
  const result = db.getFirstSync<{ total: number | null }>(
    "SELECT SUM(total) as total FROM orders WHERE status IN ('Delivered', 'Completed', 'Processing')"
  );
  return result?.total ?? 0;
}

/**
 * Get daily revenue for the last 7 days (for chart)
 */
export function getDailyRevenueForWeek(): { day: string; revenue: number }[] {
  const db = getDatabase();
  return db.getAllSync<{ day: string; revenue: number }>(
    `SELECT strftime('%w', created_at) as day, 
            COALESCE(SUM(total), 0) as revenue
     FROM orders 
     WHERE created_at >= date('now', '-7 days')
       AND status IN ('Delivered', 'Completed', 'Processing')
     GROUP BY strftime('%w', created_at)
     ORDER BY day`
  );
}

/**
 * Get customer count filtered by time range
 */
export function getCustomerCountByRange(range: 'today' | 'week' | 'month' | 'year'): number {
  const db = getDatabase();
  let dateFilter: string;

  switch (range) {
    case 'today':
      dateFilter = "date(created_at) = date('now')";
      break;
    case 'week':
      dateFilter = "created_at >= date('now', '-7 days')";
      break;
    case 'month':
      dateFilter = "created_at >= date('now', '-1 month')";
      break;
    case 'year':
      dateFilter = "created_at >= date('now', '-1 year')";
      break;
  }

  const result = db.getFirstSync<{ count: number }>(
    `SELECT COUNT(DISTINCT user_id) as count FROM orders WHERE user_id IS NOT NULL AND ${dateFilter}`
  );
  return result?.count ?? 0;
}
