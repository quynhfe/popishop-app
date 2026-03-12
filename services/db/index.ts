import * as SQLite from "expo-sqlite";
import { seedProducts } from "./productRepository";

// ============================================================
// SQLite Database Singleton — PopiShop App
// ============================================================

let db: SQLite.SQLiteDatabase | null = null;

/**
 * Get or open database instance (singleton)
 */
export function getDatabase(): SQLite.SQLiteDatabase {
    if (!db) {
        db = SQLite.openDatabaseSync("popishop.db");
    }
    return db;
}

/**
 * Initialize database — tạo tất cả tables + seed data
 * Gọi 1 lần khi app start (trong _layout.tsx)
 */
export function initDatabase(): void {
    const database = getDatabase();

    database.execSync(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      role TEXT DEFAULT 'user',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      brand TEXT,
      category TEXT,
      description TEXT,
      price REAL NOT NULL,
      sale_price REAL,
      stock INTEGER DEFAULT 0,
      image_url TEXT,
      rating REAL DEFAULT 0,
      reviews INTEGER DEFAULT 0,
      is_active INTEGER DEFAULT 1,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER,
      subtotal REAL,
      shipping REAL DEFAULT 10.0,
      tax REAL DEFAULT 0,
      total REAL,
      status TEXT DEFAULT 'Pending',
      address TEXT,
      payment_method TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY(user_id) REFERENCES users(id)
    );

    CREATE TABLE IF NOT EXISTS order_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      order_id INTEGER,
      product_id INTEGER,
      quantity INTEGER DEFAULT 1,
      price REAL,
      FOREIGN KEY(order_id) REFERENCES orders(id),
      FOREIGN KEY(product_id) REFERENCES products(id)
    );
  `);

    // Seed products nếu chưa có
    seedProducts(database);
}

