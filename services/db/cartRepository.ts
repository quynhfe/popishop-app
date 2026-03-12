import { getDatabase } from './connection';

export function getCartItemsDB(userId: number): any[] {
  const db = getDatabase();
  return db.getAllSync(
    `SELECT p.*, c.quantity FROM cart_items c
         JOIN products p ON c.product_id = p.id
         WHERE c.user_id = ?
         ORDER BY c.created_at DESC`,
    [userId]
  );
}

export function addToCartDB(userId: number, productId: number): void {
  const db = getDatabase();
  db.runSync(
    `INSERT INTO cart_items (user_id, product_id, quantity)
         VALUES (?, ?, 1)
         ON CONFLICT(user_id, product_id) DO UPDATE SET quantity = quantity + 1`,
    [userId, productId]
  );
}

export function updateCartQuantityDB(userId: number, productId: number, delta: number): void {
  const db = getDatabase();
  db.runSync(`UPDATE cart_items SET quantity = quantity + ? WHERE user_id = ? AND product_id = ?`, [
    delta,
    userId,
    productId,
  ]);
}

export function removeFromCartDB(userId: number, productId: number): void {
  const db = getDatabase();
  db.runSync('DELETE FROM cart_items WHERE user_id = ? AND product_id = ?', [userId, productId]);
}

export function clearCartDB(userId: number): void {
  const db = getDatabase();
  db.runSync('DELETE FROM cart_items WHERE user_id = ?', [userId]);
}
