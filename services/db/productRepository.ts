import * as SQLite from "expo-sqlite";
import { getDatabase } from "./index";

// ─── Product Interface ─────────────────────────────────────────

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

// ─── Product Queries ───────────────────────────────────────────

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

// ─── Seed Data ─────────────────────────────────────────────────

export function seedProducts(database: SQLite.SQLiteDatabase): void {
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
