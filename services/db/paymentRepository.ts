import { getDatabase } from './connection';

export interface DBPaymentMethod {
  id: number;
  user_id: number;
  label: string;
  detail: string;
  icon: string;
  is_default: number;
}

export function getPaymentMethods(userId: number): DBPaymentMethod[] {
  const db = getDatabase();
  return db.getAllSync<DBPaymentMethod>(
    'SELECT * FROM payment_methods WHERE user_id = ? ORDER BY is_default DESC, id DESC',
    [userId]
  );
}

export function addPaymentMethod(
  userId: number,
  label: string,
  detail: string,
  icon: string,
  isDefault: boolean
): number {
  const db = getDatabase();
  if (isDefault) {
    db.runSync('UPDATE payment_methods SET is_default = 0 WHERE user_id = ?', [userId]);
  }
  const result = db.runSync(
    'INSERT INTO payment_methods (user_id, label, detail, icon, is_default) VALUES (?, ?, ?, ?, ?)',
    [userId, label, detail, icon, isDefault ? 1 : 0]
  );
  return result.lastInsertRowId;
}
