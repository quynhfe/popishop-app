import { getDatabase } from './connection';

export function getWishlistDB(userId: number): any[] {
  const db = getDatabase();
  return db.getAllSync(
    `SELECT p.* FROM wishlist w
         JOIN products p ON w.product_id = p.id
         WHERE w.user_id = ?
         ORDER BY w.created_at DESC`,
    [userId]
  );
}

export function addToWishlistDB(userId: number, productId: number): void {
  const db = getDatabase();
  db.runSync('INSERT OR IGNORE INTO wishlist (user_id, product_id) VALUES (?, ?)', [
    userId,
    productId,
  ]);
}

export function removeFromWishlistDB(userId: number, productId: number): void {
  const db = getDatabase();
  db.runSync('DELETE FROM wishlist WHERE user_id = ? AND product_id = ?', [userId, productId]);
}
