import * as SQLite from "expo-sqlite";

// ============================================================
// SQLite Database Service — PopiShop App
// Quản lý toàn bộ data: users, products, orders
// ============================================================

let db: SQLite.SQLiteDatabase | null = null;

/**
 * Get or open database instance
 */
export function getDatabase(): SQLite.SQLiteDatabase {
    if (!db) {
        db = SQLite.openDatabaseSync("popishop.db");
    }
    return db;
}

/**
 * Initialize database — tạo tất cả tables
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

// ─── User Queries ────────────────────────────────────────────

export interface DBUser {
    id: number;
    name: string;
    email: string;
    password: string;
    role: string;
    created_at: string;
}

export function findUserByEmail(email: string): DBUser | null {
    const database = getDatabase();
    const result = database.getFirstSync<DBUser>(
        "SELECT * FROM users WHERE LOWER(email) = LOWER(?)",
        [email]
    );
    return result ?? null;
}

export function insertUser(name: string, email: string, password: string): DBUser {
    const database = getDatabase();
    const result = database.runSync(
        "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
        [name, email.toLowerCase(), password]
    );
    return {
        id: result.lastInsertRowId,
        name,
        email: email.toLowerCase(),
        password,
        role: "user",
        created_at: new Date().toISOString(),
    };
}

// ─── Product Queries ─────────────────────────────────────────

export interface DBProduct {
    id: number;
    name: string;
    brand: string | null;
    category: string | null;
    description: string | null;
    price: number;
    sale_price: number | null;
    stock: number;
    image_url: string | null;
    rating: number;
    reviews: number;
    is_active: number;
    created_at: string;
}

export function getAllProducts(): DBProduct[] {
    const database = getDatabase();
    return database.getAllSync<DBProduct>(
        "SELECT * FROM products WHERE is_active = 1"
    );
}

export function getProductById(id: number): DBProduct | null {
    const database = getDatabase();
    return (
        database.getFirstSync<DBProduct>(
            "SELECT * FROM products WHERE id = ?",
            [id]
        ) ?? null
    );
}

export function insertProduct(product: {
    name: string;
    brand?: string;
    category?: string;
    description?: string;
    price: number;
    sale_price?: number | null;
    stock?: number;
    image_url?: string;
    rating?: number;
    reviews?: number;
}): number {
    const database = getDatabase();
    const result = database.runSync(
        `INSERT INTO products (name, brand, category, description, price, sale_price, stock, image_url, rating, reviews)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
            product.name,
            product.brand ?? null,
            product.category ?? null,
            product.description ?? null,
            product.price,
            product.sale_price ?? null,
            product.stock ?? 0,
            product.image_url ?? null,
            product.rating ?? 0,
            product.reviews ?? 0,
        ]
    );
    return result.lastInsertRowId;
}

export function updateProduct(
    id: number,
    product: Partial<{
        name: string;
        brand: string;
        category: string;
        description: string;
        price: number;
        sale_price: number | null;
        stock: number;
        image_url: string;
    }>
): void {
    const database = getDatabase();
    const fields: string[] = [];
    const values: any[] = [];

    for (const [key, value] of Object.entries(product)) {
        fields.push(`${key} = ?`);
        values.push(value ?? null);
    }

    if (fields.length === 0) return;
    values.push(id);
    database.runSync(
        `UPDATE products SET ${fields.join(", ")} WHERE id = ?`,
        values
    );
}

export function deleteProduct(id: number): void {
    const database = getDatabase();
    database.runSync("UPDATE products SET is_active = 0 WHERE id = ?", [id]);
}

// ─── Order Queries ───────────────────────────────────────────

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

// ─── Seed Data ───────────────────────────────────────────────

function seedProducts(database: SQLite.SQLiteDatabase): void {
    const count = database.getFirstSync<{ count: number }>(
        "SELECT COUNT(*) as count FROM products"
    );

    if (count && count.count > 0) return;

    const products = [
        {
            name: "Polaroid Now+ Gen 2",
            brand: "Polaroid",
            category: "Instant",
            description:
                "The Polaroid Now+ 2nd Generation instant camera with 5 creative lens filters. Connect via Bluetooth to creative modes via the Polaroid app.",
            price: 149.99,
            sale_price: 119.99,
            stock: 50,
            image_url:
                "https://lh3.googleusercontent.com/aida-public/AB6AXuAMQ3c4GeitT5g2_x61VrnEWeIBjPvNc_pPv5wK10xpg01wmeRq3eAUsGuSNCwvxrkM9njmkat3gUzM0tV10iapyVr1dlAeuMdcTdXmDz2Ab2Ozv2WNgti-ELwdXzpw4b43hoLwQI5caxdDCCGqXWZ4JecI3sFjOMsXse00Hcq7vfG9rZ6oeLdwi8dnvRKmDY7i0y1k18QtQAn9NQxdFObkyZyxjIGFSibjxMCCJqVPOReYrUN8Qjhg6GwY2_VkOZLO5rIGGnIyUMA",
            rating: 4.8,
            reviews: 124,
        },
        {
            name: "Fujifilm Instax Mini 12",
            brand: "Fujifilm",
            category: "Instant",
            description:
                "The Fujifilm Instax Mini 12 is the newest addition to the Instax Mini range. It features automatic exposure, a close-up mode and a selfie mirror.",
            price: 79.95,
            sale_price: null,
            stock: 100,
            image_url:
                "https://lh3.googleusercontent.com/aida-public/AB6AXuAMQ3c4GeitT5g2_x61VrnEWeIBjPvNc_pPv5wK10xpg01wmeRq3eAUsGuSNCwvxrkM9njmkat3gUzM0tV10iapyVr1dlAeuMdcTdXmDz2Ab2Ozv2WNgti-ELwdXzpw4b43hoLwQI5caxdDCCGqXWZ4JecI3sFjOMsXse00Hcq7vfG9rZ6oeLdwi8dnvRKmDY7i0y1k18QtQAn9NQxdFObkyZyxjIGFSibjxMCCJqVPOReYrUN8Qjhg6GwY2_VkOZLO5rIGGnIyUMA",
            rating: 4.5,
            reviews: 88,
        },
        {
            name: "Canon EOS R50",
            brand: "Canon",
            category: "Mirrorless",
            description:
                "24.2MP APS-C CMOS sensor, DIGIC X Image Processor, 4K video capable mirrorless camera perfect for creators.",
            price: 679.99,
            sale_price: 599.99,
            stock: 20,
            image_url:
                "https://lh3.googleusercontent.com/aida-public/AB6AXuAMQ3c4GeitT5g2_x61VrnEWeIBjPvNc_pPv5wK10xpg01wmeRq3eAUsGuSNCwvxrkM9njmkat3gUzM0tV10iapyVr1dlAeuMdcTdXmDz2Ab2Ozv2WNgti-ELwdXzpw4b43hoLwQI5caxdDCCGqXWZ4JecI3sFjOMsXse00Hcq7vfG9rZ6oeLdwi8dnvRKmDY7i0y1k18QtQAn9NQxdFObkyZyxjIGFSibjxMCCJqVPOReYrUN8Qjhg6GwY2_VkOZLO5rIGGnIyUMA",
            rating: 4.7,
            reviews: 56,
        },
        {
            name: "Nikon D3500",
            brand: "Nikon",
            category: "DSLR",
            description:
                "24.2MP DX-format CMOS sensor with in-camera processing. Guide Mode and 5 fps burst shooting for beginners.",
            price: 499.0,
            sale_price: null,
            stock: 30,
            image_url:
                "https://lh3.googleusercontent.com/aida-public/AB6AXuAMQ3c4GeitT5g2_x61VrnEWeIBjPvNc_pPv5wK10xpg01wmeRq3eAUsGuSNCwvxrkM9njmkat3gUzM0tV10iapyVr1dlAeuMdcTdXmDz2Ab2Ozv2WNgti-ELwdXzpw4b43hoLwQI5caxdDCCGqXWZ4JecI3sFjOMsXse00Hcq7vfG9rZ6oeLdwi8dnvRKmDY7i0y1k18QtQAn9NQxdFObkyZyxjIGFSibjxMCCJqVPOReYrUN8Qjhg6GwY2_VkOZLO5rIGGnIyUMA",
            rating: 4.6,
            reviews: 212,
        },
        {
            name: "Sony ZV-E10",
            brand: "Sony",
            category: "Mirrorless",
            description:
                "Sony α ZV-E10 Interchangeable Lens Vlog Camera with APS-C Sensor for Content Creators.",
            price: 748.0,
            sale_price: 698.0,
            stock: 15,
            image_url:
                "https://lh3.googleusercontent.com/aida-public/AB6AXuAMQ3c4GeitT5g2_x61VrnEWeIBjPvNc_pPv5wK10xpg01wmeRq3eAUsGuSNCwvxrkM9njmkat3gUzM0tV10iapyVr1dlAeuMdcTdXmDz2Ab2Ozv2WNgti-ELwdXzpw4b43hoLwQI5caxdDCCGqXWZ4JecI3sFjOMsXse00Hcq7vfG9rZ6oeLdwi8dnvRKmDY7i0y1k18QtQAn9NQxdFObkyZyxjIGFSibjxMCCJqVPOReYrUN8Qjhg6GwY2_VkOZLO5rIGGnIyUMA",
            rating: 4.4,
            reviews: 97,
        },
        {
            name: "GoPro HERO12 Black",
            brand: "GoPro",
            category: "Accessories",
            description:
                "GoPro HERO12 Black – Waterproof Action Camera with 5.3K60 Ultra HD Video, 27MP Photos, HDR, with HyperSmooth 6.0.",
            price: 399.99,
            sale_price: 349.99,
            stock: 0,
            image_url:
                "https://lh3.googleusercontent.com/aida-public/AB6AXuAMQ3c4GeitT5g2_x61VrnEWeIBjPvNc_pPv5wK10xpg01wmeRq3eAUsGuSNCwvxrkM9njmkat3gUzM0tV10iapyVr1dlAeuMdcTdXmDz2Ab2Ozv2WNgti-ELwdXzpw4b43hoLwQI5caxdDCCGqXWZ4JecI3sFjOMsXse00Hcq7vfG9rZ6oeLdwi8dnvRKmDY7i0y1k18QtQAn9NQxdFObkyZyxjIGFSibjxMCCJqVPOReYrUN8Qjhg6GwY2_VkOZLO5rIGGnIyUMA",
            rating: 4.9,
            reviews: 341,
        },
    ];

    for (const p of products) {
        database.runSync(
            `INSERT INTO products (name, brand, category, description, price, sale_price, stock, image_url, rating, reviews)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                p.name,
                p.brand,
                p.category,
                p.description,
                p.price,
                p.sale_price,
                p.stock,
                p.image_url,
                p.rating,
                p.reviews,
            ]
        );
    }
}
