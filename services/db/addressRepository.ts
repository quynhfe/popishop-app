import { getDatabase } from './connection';

export interface DBAddress {
  id: number;
  user_id: number;
  label: string;
  detail: string;
  is_default: number;
}

export function getAddresses(userId: number): DBAddress[] {
  const db = getDatabase();
  return db.getAllSync<DBAddress>(
    'SELECT * FROM addresses WHERE user_id = ? ORDER BY is_default DESC, id DESC',
    [userId]
  );
}

export function addAddress(
  userId: number,
  label: string,
  detail: string,
  isDefault: boolean
): number {
  const db = getDatabase();
  if (isDefault) {
    db.runSync('UPDATE addresses SET is_default = 0 WHERE user_id = ?', [userId]);
  }
  const result = db.runSync(
    'INSERT INTO addresses (user_id, label, detail, is_default) VALUES (?, ?, ?, ?)',
    [userId, label, detail, isDefault ? 1 : 0]
  );
  return result.lastInsertRowId;
}
