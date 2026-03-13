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

export interface OrderItem {
  id: number;
  product_id: number;
  quantity: number;
  price: number;
  name: string;
  image_url: string | null;
}

export interface OrderWithItems extends DBOrder {
  items: OrderItem[];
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
      'INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)',
      [orderId, item.product_id, item.quantity, item.price]
    );
  }
  return orderId;
}

export function getUserOrdersWithItems(userId: number): OrderWithItems[] {
  const db = getDatabase();

  const orders = db.getAllSync<DBOrder>(
    'SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC',
    [userId]
  );

  return orders.map((order) => {
    const items = db.getAllSync<OrderItem>(
      `SELECT 
        oi.id, 
        oi.product_id, 
        oi.quantity, 
        oi.price, 
        COALESCE(p.name, 'Unknown Product') as name, 
        p.image_url 
       FROM order_items oi
       LEFT JOIN products p ON oi.product_id = p.id
       WHERE oi.order_id = ?`,
      [order.id]
    );

    return { ...order, items };
  });
}

export function getOrderItemsAdmin(orderId: number): OrderItem[] {
  const db = getDatabase();
  return db.getAllSync<OrderItem>(
    `SELECT 
      oi.id, 
      oi.product_id, 
      oi.quantity, 
      oi.price, 
      COALESCE(p.name, 'Unknown Product') as name, 
      p.image_url 
     FROM order_items oi
     LEFT JOIN products p ON oi.product_id = p.id
     WHERE oi.order_id = ?`,
    [orderId]
  );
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

export function getRevenueByRange(range: 'today' | 'week' | 'month' | 'year'): number {
  const db = getDatabase();
  let dateFilter: string;
  // Ép kiểu 'localtime' để xử lý múi giờ chuẩn VN
  switch (range) {
    case 'today':
      dateFilter = "date(created_at, 'localtime') = date('now', 'localtime')";
      break;
    case 'week':
      dateFilter = "date(created_at, 'localtime') >= date('now', '-7 days', 'localtime')";
      break;
    case 'month':
      dateFilter = "date(created_at, 'localtime') >= date('now', '-1 month', 'localtime')";
      break;
    case 'year':
      dateFilter = "date(created_at, 'localtime') >= date('now', '-1 year', 'localtime')";
      break;
    default:
      dateFilter = '1=1';
  }
  const result = db.getFirstSync<{ total: number | null }>(
    `SELECT SUM(total) as total FROM orders WHERE status IN ('Delivered', 'Completed') AND ${dateFilter}`
  );
  return result?.total ?? 0;
}

export function getOrderCountByRange(range: 'today' | 'week' | 'month' | 'year'): number {
  const db = getDatabase();
  let dateFilter: string;
  switch (range) {
    case 'today':
      dateFilter = "date(created_at, 'localtime') = date('now', 'localtime')";
      break;
    case 'week':
      dateFilter = "date(created_at, 'localtime') >= date('now', '-7 days', 'localtime')";
      break;
    case 'month':
      dateFilter = "date(created_at, 'localtime') >= date('now', '-1 month', 'localtime')";
      break;
    case 'year':
      dateFilter = "date(created_at, 'localtime') >= date('now', '-1 year', 'localtime')";
      break;
    default:
      dateFilter = '1=1';
  }
  const result = db.getFirstSync<{ count: number }>(
    `SELECT COUNT(*) as count FROM orders WHERE ${dateFilter}`
  );
  return result?.count ?? 0;
}

export function getOrderCount(): number {
  const db = getDatabase();
  const result = db.getFirstSync<{ count: number }>('SELECT COUNT(*) as count FROM orders');
  return result?.count ?? 0;
}

export function getCustomerCount(): number {
  const db = getDatabase();
  const result = db.getFirstSync<{ count: number }>(
    'SELECT COUNT(DISTINCT user_id) as count FROM orders WHERE user_id IS NOT NULL'
  );
  return result?.count ?? 0;
}

export function getTotalRevenue(): number {
  const db = getDatabase();
  const result = db.getFirstSync<{ total: number | null }>(
    "SELECT SUM(total) as total FROM orders WHERE status IN ('Delivered', 'Completed')"
  );
  return result?.total ?? 0;
}

export function getDailyRevenueForWeek(): { day: string; revenue: number }[] {
  const db = getDatabase();
  return db.getAllSync<{ day: string; revenue: number }>(
    `SELECT strftime('%w', datetime(created_at, 'localtime')) as day, 
            COALESCE(SUM(total), 0) as revenue
     FROM orders 
     WHERE date(created_at, 'localtime') >= date('now', '-7 days', 'localtime') 
       AND status IN ('Delivered', 'Completed')
     GROUP BY day
     ORDER BY day`
  );
}

export function getCustomerCountByRange(range: 'today' | 'week' | 'month' | 'year'): number {
  const db = getDatabase();
  let dateFilter: string;
  switch (range) {
    case 'today':
      dateFilter = "date(created_at, 'localtime') = date('now', 'localtime')";
      break;
    case 'week':
      dateFilter = "date(created_at, 'localtime') >= date('now', '-7 days', 'localtime')";
      break;
    case 'month':
      dateFilter = "date(created_at, 'localtime') >= date('now', '-1 month', 'localtime')";
      break;
    case 'year':
      dateFilter = "date(created_at, 'localtime') >= date('now', '-1 year', 'localtime')";
      break;
    default:
      dateFilter = '1=1';
  }
  const result = db.getFirstSync<{ count: number }>(
    `SELECT COUNT(DISTINCT user_id) as count FROM orders WHERE user_id IS NOT NULL AND ${dateFilter}`
  );
  return result?.count ?? 0;
}
