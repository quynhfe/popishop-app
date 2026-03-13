import * as SQLite from 'expo-sqlite';
import { getDatabase } from './connection';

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
  return database.getAllSync<DBProduct>('SELECT * FROM products WHERE is_active = 1');
}

export function getAllProductsAdmin(): DBProduct[] {
  const database = getDatabase();
  return database.getAllSync<DBProduct>(
    'SELECT * FROM products WHERE is_active = 1 ORDER BY created_at DESC'
  );
}

export function getProductCount(): number {
  const database = getDatabase();
  const result = database.getFirstSync<{ count: number }>(
    'SELECT COUNT(*) as count FROM products WHERE is_active = 1'
  );
  return result?.count ?? 0;
}

export function getProductById(id: number): DBProduct | null {
  const database = getDatabase();
  return database.getFirstSync<DBProduct>('SELECT * FROM products WHERE id = ?', [id]) ?? null;
}

export function insertProduct(product: {
  name: string;
  brand?: string | null;
  category?: string | null;
  description?: string | null;
  price: number;
  sale_price?: number | null;
  stock?: number;
  image_url?: string | null;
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
    brand: string | null;
    category: string | null;
    description: string | null;
    price: number;
    sale_price: number | null;
    stock: number;
    image_url: string | null;
    rating: number;
    reviews: number;
  }>
): void {
  const database = getDatabase();
  const fields: string[] = [];
  const values: any[] = [];

  for (const [key, value] of Object.entries(product)) {
    // Chỉ update những trường có truyền vào (loại bỏ lỗi truyền undefined)
    if (value !== undefined) {
      fields.push(`${key} = ?`);
      values.push(value === null ? null : value);
    }
  }

  if (fields.length === 0) return;
  values.push(id);
  database.runSync(`UPDATE products SET ${fields.join(', ')} WHERE id = ?`, values);
}

export function deleteProduct(id: number): void {
  const database = getDatabase();
  database.runSync('UPDATE products SET is_active = 0 WHERE id = ?', [id]);
}

export function seedProducts(database: SQLite.SQLiteDatabase): void {
  database.runSync('DELETE FROM products');
  const count = database.getFirstSync<{ count: number }>('SELECT COUNT(*) as count FROM products');

  if (count && count.count > 0) return;

  const products = [
    {
      name: 'Canon IXY',
      brand: 'Canon',
      category: 'Canon',
      description:
        'Compact Canon IXY with 20.2MP sensor and 5x optical zoom. Perfect for everyday photography.',
      price: 249.99,
      sale_price: 199.99,
      stock: 50,
      image_url: 'CanonIXY.jpg',
      rating: 4.6,
      reviews: 78,
    },
    {
      name: 'Canon IXY 620F',
      brand: 'Canon',
      category: 'Canon',
      description:
        'Advanced Canon IXY 620F with 20.2MP sensor and face detection technology. High-performance compact camera.',
      price: 299.99,
      sale_price: 249.99,
      stock: 30,
      image_url: 'CanonIXY620F.jpg',
      rating: 4.7,
      reviews: 92,
    },
    {
      name: 'Canon PowerShot',
      brand: 'Canon',
      category: 'Canon',
      description:
        'Professional Canon PowerShot with 20MP sensor and advanced features. Ideal for serious photographers.',
      price: 349.99,
      sale_price: 299.99,
      stock: 20,
      image_url: 'CanonPowershot.jpg',
      rating: 4.8,
      reviews: 156,
    },
    {
      name: 'Casio Exilim',
      brand: 'Casio',
      category: 'Casio',
      description:
        'Durable Casio Exilim with shock-resistant design and 16.1MP sensor. Built to withstand adventures.',
      price: 179.99,
      sale_price: 149.99,
      stock: 15,
      image_url: 'CasioExilim.jpg',
      rating: 4.5,
      reviews: 65,
    },
    {
      name: 'Nikon Coolpix A100',
      brand: 'Nikon',
      category: 'Nikon',
      description:
        'Beginner-friendly Nikon Coolpix A100 with 20.1MP sensor and 5x zoom. Easy to use and reliable.',
      price: 229.99,
      sale_price: null,
      stock: 40,
      image_url: 'NikonCoolpixA100.jpg',
      rating: 4.4,
      reviews: 103,
    },
    {
      name: 'Panasonic Lumix',
      brand: 'Panasonic',
      category: 'Panasonic',
      description:
        'Premium Panasonic Lumix with advanced stabilization and 4K video capability. Professional quality output.',
      price: 449.99,
      sale_price: 399.99,
      stock: 25,
      image_url: 'PanasonicLumix.jpg',
      rating: 4.7,
      reviews: 128,
    },
    {
      name: 'Fujifilm FinePix',
      brand: 'Fujifilm',
      category: 'Fujifilm',
      description: 'Compact Fujifilm FinePix digital camera with HD movie recording capability.',
      price: 159.99,
      sale_price: null,
      stock: 35,
      image_url: 'fujifilm.png',
      rating: 4.3,
      reviews: 45,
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
