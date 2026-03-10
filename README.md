# popishop-app

Một ứng dụng di động e-commerce toàn diện được xây dựng bằng React Native, Expo, và TypeScript. Ứng dụng cung cấp tính năng duyệt sản phẩm máy ảnh, quản lý giỏ hàng, đặt hàng, và lịch sử đơn hàng với hệ thống xác thực người dùng, lưu trữ dữ liệu SQLite, và bảng điều khiển quản trị viên.

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Project Structure](#project-structure)
3. [Screens & Features](#screens--features)
4. [Data Model & Storage](#data-model--storage)
5. [CRUD Operations](#crud-operations)
6. [Technology Stack](#technology-stack)
7. [Application Flow](#application-flow)
8. [Key Implementation Notes](#key-implementation-notes)

---

## Project Overview

### Purpose
PopiShop là một nền tảng mua sắm di động chuyên về các thiết bị máy ảnh (máy ảnh tức thì, DSLR, không gương lật, phụ kiện, máy ảnh cũ) với các tính năng hiện đại bao gồm:
- **Xác thực người dùng** - Đăng ký, đăng nhập, quên mật khẩu
- **Duyệt sản phẩm** - Lọc theo danh mục, tìm kiếm, xem chi tiết sản phẩm
- **Giỏ hàng** - Thêm/xóa/cập nhật số lượng sản phẩm
- **Thanh toán** - Chọn địa chỉ giao hàng, phương thức thanh toán
- **Lịch sử đơn hàng** - Xem đơn hàng, chi tiết đơn hàng, trạng thái
- **Danh sách yêu thích** - Lưu sản phẩm yêu thích
- **Quản lý tài khoản** - Chỉnh sửa hồ sơ, cài đặt
- **Bảng điều khiển quản trị** - Quản lý sản phẩm, xem doanh thu

### Target Users
- Người yêu thích máy ảnh và thiết bị nhiếp ảnh
- Nhà bán lẻ muốn mua/bán thiết bị máy ảnh
- Quản trị viên quản lý kho sản phẩm và đơn hàng

---

## Project Structure

```
popishop-app/
├── app/                          # Expo Router screens (file-based routing)
│   ├── (onboarding)/             # Authentication flow (route group)
│   │   ├── _layout.tsx
│   │   ├── splash.tsx            # Splash screen entry
│   │   ├── onboarding.tsx        # Onboarding introduction
│   │   ├── login.tsx             # User login
│   │   ├── register.tsx          # Account creation
│   │   └── forgot-password.tsx   # Password reset
│   │
│   ├── (tabs)/                   # Main app tabs (route group)
│   │   ├── _layout.tsx           # Tab navigator config
│   │   ├── home/
│   │   │   └── index.tsx         # Home/Explore main screen
│   │   ├── explore/
│   │   │   └── index.tsx         # Product exploration
│   │   ├── cart/
│   │   │   └── index.tsx         # Shopping cart
│   │   ├── orders/
│   │   │   └── index.tsx         # Order history
│   │   └── profile/
│   │       └── index.tsx         # User profile
│   │
│   ├── admin/                    # Admin panel screens
│   │   ├── manage-products.tsx   # Product list
│   │   ├── product/
│   │   │   └── [id].tsx          # Edit product
│   │   └── revenue.tsx           # Revenue analytics
│   │
│   ├── index.tsx                 # Root redirect to splash
│   ├── _layout.tsx               # Root layout (auth & db init)
│   ├── checkout.tsx              # Checkout screen
│   ├── product/[id].tsx          # Product detail screen
│   ├── order/[id].tsx            # Order detail view
│   ├── order-success.tsx         # Order confirmation
│   ├── notifications.tsx         # Notifications list
│   ├── wishlist.tsx              # Wishlist screen
│   └── edit-profile.tsx          # Edit profile screen
│
├── components/                   # Reusable UI components
│   ├── TopAppBar.tsx             # Header component
│   ├── EditScreenInfo.tsx        # Info component
│   └── ScreenContent.tsx         # Content wrapper
│
├── contexts/                     # React Context (state management)
│   └── AuthContext.tsx           # Auth state & user session
│
├── services/                     # Business logic & API
│   ├── database.ts               # SQLite CRUD operations
│   ├── authService.ts            # Authentication logic
│   └── api.ts                    # API configuration
│
├── data/                         # Mock/seed data
│   └── mockData.ts               # Sample products, orders, notifications
│
├── assets/                       # Images, fonts, icons
│
├── global.css                    # Base styles
├── tailwind.config.js            # Tailwind configuration
├── tsconfig.json                 # TypeScript config
├── app.json                      # Expo config
├── package.json                  # Dependencies
└── README.md                     # This file
```

---

## Screens & Features

### Onboarding & Authentication Flow

#### 1. **Splash Screen** (`app/(onboarding)/splash.tsx`)
- Màn hình chào mừng ban đầu
- Hiển thị logo/tên ứng dụng
- Kiểm tra trạng thái xác thực
- Điều hướng đến login hoặc home dựa trên auth status
- **Data:** Không lưu dữ liệu, chỉ điều hướng

#### 2. **Onboarding Screen** (`app/(onboarding)/onboarding.tsx`)
- Giới thiệu tính năng ứng dụng
- Hình ảnh minh họa các tính năng chính
- Nút "Get Started" để bắt đầu
- **Data:** Không lưu dữ liệu

#### 3. **Login Screen** (`app/(onboarding)/login.tsx`)
- Input email/mật khẩu
- "Remember me" checkbox
- "Forgot Password" link
- Xác thực và hiển thị lỗi
- **CRUD Operation:** `authService.login(email, password)` - truy vấn `users` table từ SQLite, lưu token vào AsyncStorage
- **Data Saved:**
  - AsyncStorage: `auth_token`, `current_user` (JSON)
  - SQLite: Lấy từ `users` table

#### 4. **Register Screen** (`app/(onboarding)/register.tsx`)
- Input: Full name, Email, Password, Confirm Password
- Validation kiểm tra:
  - Tất cả trường bắt buộc
  - Email hợp lệ
  - Mật khẩu >= 6 ký tự
  - Confirm Password phải khớp với Password
  - Email chưa tồn tại
- Auto-login sau khi đăng ký thành công
- **CRUD Operation:** `authService.register(name, email, password)` - tạo record mới trong `users` table SQLite
- **Data Saved:** Lưu user vào SQLite `users` table, tự động đăng nhập

#### 5. **Forgot Password Screen** (`app/(onboarding)/forgot-password.tsx`)
- Input email để reset mật khẩu
- Xác nhận email tồn tại
- **Data:** Xử lý yêu cầu reset (infrastructure sẵn sàng cho backend)

---

### Main Application Tabs

#### 6. **Home Screen** (`app/(tabs)/home/index.tsx`)
- **Chức năng chính:**
  - Flash sale carousel (sản phẩm giảm giá)
  - Category filter (Tất cả, Tức thì, DSLR, Không gương lật, Phụ kiện, Cũ)
  - Featured products grid (2 cột)
  - Search functionality
  - Greeting message với tên user
  - Notification bell button
- **Data Displayed:**
  - Sản phẩm từ `products` table (SQLite)
  - Thông tin người dùng từ AsyncStorage
  - Giỏ hàng từ component state
- **CRUD Operations:**
  - `database.getAllProducts()` - đọc sản phẩm
  - `database.getProductById(id)` - lấy chi tiết sản phẩm

#### 7. **Explore Screen** (`app/(tabs)/explore/index.tsx`)
- Duyệt tất cả sản phẩm theo danh mục
- Tìm kiếm sản phẩm
- Filter và sort options
- **Data:** Sản phẩm từ `products` table SQLite
- **CRUD Operations:**
  - `database.getAllProducts()` - đọc sản phẩm
  - `database.getProductById(id)` - lấy chi tiết

#### 8. **Shopping Cart Screen** (`app/(tabs)/cart/index.tsx`)
- **Chức năng:**
  - Hiển thị danh sách items trong giỏ hàng
  - Buttons +/- để điều chỉnh số lượng
  - Remove from cart button
  - Order summary: subtotal, shipping, tax, total
  - Proceed to checkout button
  - Empty cart state với call-to-action
- **Data:**
  - Items từ component state (không persistent)
  - Calculated totals dựa trên items
- **CRUD Operations:**
  - **Add to Cart:** Push item vào cart array (state)
  - **Update Quantity:** Modify item quantity (state)
  - **Remove from Cart:** Xóa item khỏi array (state)

#### 9. **Orders Screen** (`app/(tabs)/orders/index.tsx`)
- **Chức năng:**
  - Tab lọc: Active, Completed, Cancelled
  - Order cards hiển thị thông tin cơ bản
  - Status badges
  - Date, items count, total price
  - Details button và Track order button
  - Empty state handling
- **Data:**
  - Orders từ `orders` table SQLite
  - Order items từ `order_items` table
  - Filtered dựa trên status
- **CRUD Operations:**
  - `database.getOrders(userId)` - lấy danh sách đơn hàng

#### 10. **Profile Screen** (`app/(tabs)/profile/index.tsx`)
- **Hiển thị:**
  - User avatar
  - Name, email
  - Menu items:
    - My Orders
    - Wishlist
    - Payment Methods
    - Shipping Addresses
    - Settings
    - Help Center
    - Log Out button
- **Data:**
  - User info từ AsyncStorage (`current_user`)
- **CRUD Operations:**
  - `authService.getCurrentUser()` - lấy user info
  - `authService.logout()` - xóa session

---

### Product Management

#### 11. **Product Detail Screen** (`app/product/[id].tsx`)
- **Hiển thị:**
  - Product image (gallery)
  - Name, brand, category
  - Rating & reviews count
  - Price (original + sale price nếu có)
  - Color selection
  - Product description
  - Stock availability
  - Add to cart button
  - Wishlist toggle button
  - Share functionality
- **Data:**
  - Product từ `products` table SQLite
- **CRUD Operations:**
  - `database.getProductById(id)` - lấy chi tiết sản phẩm
  - **Add to Wishlist:** Lưu vào component state (không persistent)

#### 12. **Admin Product List** (`app/admin/manage-products.tsx`)
- **Chức năng:**
  - Search products
  - Product cards: image, name, price, stock
  - Edit/Delete actions
  - Floating action button để thêm product
  - More options menu
- **Data:**
  - Sản phẩm từ `products` table SQLite
- **CRUD Operations:**
  - `database.getAllProducts()` - đọc sản phẩm
  - `database.updateProduct(id, data)` - cập nhật sản phẩm
  - `database.deleteProduct(id)` - xóa sản phẩm (soft delete)
  - `database.insertProduct(product)` - tạo sản phẩm mới

#### 13. **Admin Edit Product** (`app/admin/product/[id].tsx`)
- **Chức năng:**
  - Form chỉnh sửa thông tin sản phẩm
  - Tất cả fields: name, brand, category, price, sale_price, stock, image_url, description
  - Save/Cancel buttons
- **Data:** Sản phẩm từ `products` table SQLite
- **CRUD Operations:**
  - `database.getProductById(id)` - lấy chi tiết
  - `database.updateProduct(id, data)` - cập nhật

#### 14. **Admin Revenue Analytics** (`app/admin/revenue.tsx`)
- **Hiển thị:**
  - Tổng doanh thu
  - Thống kê theo thời gian
  - Charts/graphs (nếu có)
- **Data:** Tính toán từ `orders` table
- **CRUD Operations:**
  - `database.getTotalRevenue()` - tính tổng doanh thu từ tất cả đơn hàng

---

### Checkout & Orders

#### 15. **Checkout Screen** (`app/checkout.tsx`)
- **Chức năng:**
  - Shipping address selection/input
  - Payment method selection
  - Order items summary (hiển thị images, names, quantities, prices)
  - Order summary: subtotal, shipping, tax, total
  - Place order button
- **Data:**
  - Cart items từ previous screen
  - Addresses từ component state
  - User info từ AsyncStorage
- **CRUD Operations:**
  - `database.createOrder(orderData)` - tạo đơn hàng mới
    - Tạo record trong `orders` table
    - Tạo multiple records trong `order_items` table (1 per item)

#### 16. **Order Success Screen** (`app/order-success.tsx`)
- **Hiển thị:**
  - Success message
  - Order number/ID
  - Estimated delivery date
  - Continue shopping button
- **Data:** Order info từ previous screen

#### 17. **Order Detail Screen** (`app/order/[id].tsx`)
- **Hiển thị:**
  - Full order information
  - Status tracker (Pending → Processing → Shipped → Delivered)
  - Item breakdown
  - Total amount
  - Shipping address
  - Payment method
- **Data:**
  - Order từ `orders` table SQLite
  - Order items từ `order_items` table
  - Product details từ `products` table (join)
- **CRUD Operations:**
  - `database.getOrders()` filter by ID - lấy chi tiết đơn hàng

---

### Additional Screens

#### 18. **Notifications Screen** (`app/notifications.tsx`)
- **Chức năng:**
  - Danh sách push notifications
  - Notification cards với timestamp
- **Data:** Mock notifications từ `mockData.ts`

#### 19. **Wishlist Screen** (`app/wishlist.tsx`)
- **Chức năng:**
  - Danh sách sản phẩm yêu thích
  - Remove from wishlist button
  - Add to cart from wishlist
- **Data:** Wishlist items từ component state (không persistent)

#### 20. **Edit Profile Screen** (`app/edit-profile.tsx`)
- **Chức năng:**
  - Form chỉnh sửa thông tin user
  - Fields: name, email, avatar
  - Save/Cancel buttons
- **Data:** User từ AsyncStorage
- **CRUD Operations:**
  - `database.updateUser(id, data)` - cập nhật user (hiện chưa implement)

---

## Data Model & Storage

### SQLite Database

Ứng dụng sử dụng SQLite (`expo-sqlite`) để lưu trữ dữ liệu persistent với 4 bảng chính:

#### Table: `users`
```sql
CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  role TEXT DEFAULT 'user',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
)
```

| Field | Type | Constraints | Mô tả |
|-------|------|-------------|-------|
| `id` | INTEGER | PRIMARY KEY, AUTO | ID người dùng unique |
| `name` | TEXT | NOT NULL | Tên người dùng |
| `email` | TEXT | UNIQUE, NOT NULL | Email (dùng để login) |
| `password` | TEXT | NOT NULL | Mật khẩu (lưu plain text - không an toàn) |
| `role` | TEXT | DEFAULT 'user' | 'user' hoặc 'admin' |
| `created_at` | DATETIME | DEFAULT NOW | Thời gian tạo tài khoản |

#### Table: `products`
```sql
CREATE TABLE products (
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
)
```

| Field | Type | Constraints | Mô tả |
|-------|------|-------------|-------|
| `id` | INTEGER | PRIMARY KEY, AUTO | ID sản phẩm unique |
| `name` | TEXT | NOT NULL | Tên sản phẩm |
| `brand` | TEXT | - | Thương hiệu (Canon, Nikon, Sony, etc.) |
| `category` | TEXT | - | Danh mục (Instant, DSLR, Mirrorless, Accessories, Used) |
| `description` | TEXT | - | Mô tả chi tiết |
| `price` | REAL | NOT NULL | Giá gốc |
| `sale_price` | REAL | - | Giá giảm (nếu có) |
| `stock` | INTEGER | DEFAULT 0 | Số lượng còn trong kho |
| `image_url` | TEXT | - | URL hình ảnh sản phẩm |
| `rating` | REAL | DEFAULT 0 | Đánh giá (0-5) |
| `reviews` | INTEGER | DEFAULT 0 | Số lượng reviews |
| `is_active` | INTEGER | DEFAULT 1 | Soft delete flag (1=active, 0=deleted) |
| `created_at` | DATETIME | DEFAULT NOW | Thời gian tạo |

#### Table: `orders`
```sql
CREATE TABLE orders (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER,
  subtotal REAL NOT NULL,
  shipping REAL DEFAULT 10.0,
  tax REAL DEFAULT 0,
  total REAL NOT NULL,
  status TEXT DEFAULT 'Pending',
  address TEXT NOT NULL,
  payment_method TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
)
```

| Field | Type | Constraints | Mô tả |
|-------|------|-------------|-------|
| `id` | INTEGER | PRIMARY KEY, AUTO | ID đơn hàng unique |
| `user_id` | INTEGER | FK to users | ID người dặt hàng |
| `subtotal` | REAL | NOT NULL | Tổng tiền sản phẩm |
| `shipping` | REAL | DEFAULT 10 | Shipping fee |
| `tax` | REAL | DEFAULT 0 | Thuế |
| `total` | REAL | NOT NULL | Tổng tiền (subtotal + shipping + tax) |
| `status` | TEXT | DEFAULT 'Pending' | 'Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled' |
| `address` | TEXT | NOT NULL | Địa chỉ giao hàng |
| `payment_method` | TEXT | NOT NULL | Phương thức thanh toán |
| `created_at` | DATETIME | DEFAULT NOW | Thời gian tạo |

#### Table: `order_items`
```sql
CREATE TABLE order_items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  order_id INTEGER NOT NULL,
  product_id INTEGER NOT NULL,
  quantity INTEGER DEFAULT 1,
  price REAL NOT NULL,
  FOREIGN KEY (order_id) REFERENCES orders(id),
  FOREIGN KEY (product_id) REFERENCES products(id)
)
```

| Field | Type | Constraints | Mô tả |
|-------|------|-------------|-------|
| `id` | INTEGER | PRIMARY KEY, AUTO | ID item unique |
| `order_id` | INTEGER | FK to orders | ID đơn hàng |
| `product_id` | INTEGER | FK to products | ID sản phẩm |
| `quantity` | INTEGER | DEFAULT 1 | Số lượng |
| `price` | REAL | NOT NULL | Giá tại thời điểm order |

### AsyncStorage (Session Storage)

Lưu trữ session authentication và dữ liệu tạm thời (không persistent giữa các lần khởi động ứng dụng):

```typescript
STORAGE_KEYS = {
  TOKEN: "auth_token",              // JWT-like token string
  CURRENT_USER: "current_user"      // Serialized user object (JSON)
}
```

**Data Format:**
- `auth_token`: String token cho API requests (hiện chưa dùng active)
- `current_user`: JSON object `{ id, name, email, role, created_at }`

### Database Initialization

Khi app khởi động lần đầu:
1. `initDatabase()` được gọi từ `app/_layout.tsx`
2. Nếu database không tồn tại, tạo 4 bảng
3. Nếu bảng `products` rỗng, seed 6 mock products từ `data/mockData.ts`
4. Database được lưu persistent trên thiết bị

### Mock/Seed Data (`data/mockData.ts`)

6 sản phẩm mẫu được seed vào `products` table:
1. Polaroid Now+ Gen 2 - $149.99 → $119.99 (Flash sale)
2. Fujifilm Instax Mini 12 - $79.95
3. Canon EOS R50 - $679.99 → $599.99 (Flash sale)
4. Nikon D3500 - $499.00
5. Sony ZV-E10 - $748.00 → $698.00 (Flash sale)
6. GoPro HERO12 Black - $399.99 → $349.99 (Flash sale)

Mock orders (3 samples):
- Mẫu orders với các trạng thái khác nhau (Pending, Delivered, Cancelled)
- Dùng cho testing order history

Mock notifications:
- Sample push notifications cho notifications screen

---

## CRUD Operations

### Database Service (`services/database.ts`)

Tất cả các hoạt động CRUD trên SQLite được centralize trong file này.

#### User CRUD

**1. Create User - INSERT**
```typescript
insertUser(name: string, email: string, password: string): Promise<number>
```
- **Vị trí file:** `services/database.ts`
- **Mô tả:** Tạo user mới trong bảng `users`
- **Tham số:**
  - `name`: Tên người dùng
  - `email`: Email (phải unique)
  - `password`: Mật khẩu (lưu plain text)
- **Return:** Promise<number> - ID của user mới tạo
- **Lỗi:** Throw error nếu email đã tồn tại
- **Gọi từ:** `authService.register()`

**2. Read User by Email - SELECT**
```typescript
findUserByEmail(email: string): Promise<User | null>
```
- **Vị trí file:** `services/database.ts`
- **Mô tả:** Tìm user dựa trên email
- **Tham số:**
  - `email`: Email cần tìm
- **Return:**
  - Promise<User> nếu tìm thấy
  - Promise<null> nếu không tìm thấy
- **Gọi từ:** `authService.login()`, `authService.register()`

**3. Read All Users - SELECT**
```typescript
getAllUsers(): Promise<User[]>
```
- **Vị trí file:** `services/database.ts`
- **Mô tả:** Lấy danh sách tất cả users
- **Return:** Promise<User[]>
- **Gọi từ:** Hiện chưa dùng (admin panel hoặc Không implement)

**4. Get Current User - Session**
(Không dùng database, dùng AsyncStorage)
```typescript
// authService.ts
getCurrentUser(): Promise<User | null>
```
- **Vị trí file:** `services/authService.ts`
- **Mô tả:** Lấy user hiện tại từ AsyncStorage
- **Return:** Promise<User | null>
- **Gọi từ:** Profile screen, Home screen

**5. Update User - UPDATE**
```typescript
updateUser(id: number, userData: Partial<User>): Promise<boolean>
```
- **Vị trí file:** `services/database.ts`
- **Mô tả:** Cập nhật thông tin user (chưa implement)
- **Tham số:**
  - `id`: User ID
  - `userData`: Object với các fields cần update (name, email, etc.)
- **Return:** Promise<boolean> - true nếu update thành công
- **Gọi từ:** `edit-profile.tsx` (hiện chưa hoàn toàn implement)

**6. Delete User - DELETE**
- **Status:** Không implement
- **Gợi ý:** Nên dùng soft delete (thêm `deleted_at` field)

---

#### Product CRUD

**1. Create Product - INSERT**
```typescript
insertProduct(product: Omit<Product, 'id' | 'created_at'>): Promise<number>
```
- **Vị trí file:** `services/database.ts`
- **Mô tả:** Tạo sản phẩm mới (Admin only)
- **Tham số:**
  - `product` object với fields:
    - `name`: string (required)
    - `brand`: string (optional)
    - `category`: string (optional)
    - `description`: string (optional)
    - `price`: number (required)
    - `sale_price`: number (optional)
    - `stock`: number (default 0)
    - `image_url`: string (optional)
    - `rating`: number (default 0)
    - `reviews`: number (default 0)
- **Return:** Promise<number> - ID sản phẩm mới
- **Gọi từ:** `admin/manage-products.tsx` - Add button

**2. Read All Products - SELECT**
```typescript
getAllProducts(): Promise<Product[]>
```
- **Vị trí file:** `services/database.ts`
- **Mô tả:** Lấy tất cả sản phẩm active (is_active = 1)
- **Return:** Promise<Product[]>
- **Gọi từ:** Home screen, Explore screen, Admin product list

**3. Read Product by ID - SELECT**
```typescript
getProductById(id: number): Promise<Product | null>
```
- **Vị trí file:** `services/database.ts`
- **Mô tả:** Lấy chi tiết sản phẩm theo ID
- **Tham số:**
  - `id`: Product ID
- **Return:**
  - Promise<Product> nếu tìm thấy
  - Promise<null> nếu không tìm thấy
- **Gọi từ:** `app/product/[id].tsx`, Admin edit product

**4. Update Product - UPDATE**
```typescript
updateProduct(id: number, productData: Partial<Product>): Promise<boolean>
```
- **Vị trí file:** `services/database.ts`
- **Mô tả:** Cập nhật thông tin sản phẩm (Admin only)
- **Tham số:**
  - `id`: Product ID
  - `productData`: Object với các fields cần update:
    - `name`, `brand`, `category`, `description`
    - `price`, `sale_price`, `stock`, `image_url`
    - `rating`, `reviews`
- **Return:** Promise<boolean> - true nếu update thành công
- **Gọi từ:** `admin/product/[id].tsx` - Save button

**5. Delete Product - SOFT DELETE**
```typescript
deleteProduct(id: number): Promise<boolean>
```
- **Vị trí file:** `services/database.ts`
- **Mô tả:** Xóa sản phẩm (soft delete: set is_active = 0)
- **Tham số:**
  - `id`: Product ID
- **Return:** Promise<boolean> - true nếu delete thành công
- **Gọi từ:** `admin/manage-products.tsx` - Delete button
- **Note:** Không xóa khỏi database, chỉ đánh dấu is_active = 0 (tương thích với getAllProducts filter)

---

#### Order CRUD

**1. Create Order - INSERT (Transaction-like)**
```typescript
createOrder(order: Omit<Order, 'id' | 'created_at'>): Promise<number>
```
- **Vị trị file:** `services/database.ts`
- **Mô tả:** Tạo đơn hàng mới và các order items (atomic operation)
- **Tham số:**
  - `order` object:
    - `user_id`: number (người đặt hàng)
    - `subtotal`: number (tổng tiền sản phẩm)
    - `shipping`: number (phí giao hàng)
    - `tax`: number (thuế)
    - `total`: number (tổng cộng)
    - `address`: string (địa chỉ giao hàng)
    - `payment_method`: string (phương thức thanh toán)
    - `items`: Array<{ product_id, quantity, price }>
- **Return:** Promise<number> - Order ID
- **Hoạt động:**
  1. Insert vào `orders` table
  2. Lấy order ID vừa tạo
  3. Xoay vòng qua `items` array và insert mỗi item vào `order_items` table
  4. Return order ID
- **Lỗi handling:** Throw error nếu có vấn đề
- **Gọi từ:** `app/checkout.tsx` - Place Order button

**2. Read All Orders - SELECT**
```typescript
getOrders(userId?: number): Promise<Order[]>
```
- **Vị trị file:** `services/database.ts`
- **Mô tả:** Lấy danh sách đơn hàng
- **Tham số:**
  - `userId` (optional): Nếu có, chỉ lấy orders của user này; nếu không, lấy tất cả
- **Return:** Promise<Order[]> - Sắp xếp theo created_at DESC (mới nhất trước)
- **Query:** SELECT * FROM orders WHERE user_id = ? (hoặc tất cả nếu không có userId) ORDER BY created_at DESC
- **Gọi từ:**
  - `app/(tabs)/orders/index.tsx` - Order history screen
  - `app/order/[id].tsx` - Filter để lấy order cụ thể

**3. Read Order by ID - SELECT (with items)**
```typescript
getOrderById(id: number): Promise<{order: Order, items: OrderItem[]} | null>
```
- **Vị trị file:** `services/database.ts`
- **Mô tả:** Lấy chi tiết đơn hàng cùng items
- **Tham số:**
  - `id`: Order ID
- **Return:**
  - Promise object: `{ order: Order, items: OrderItem[] }`
  - Promise<null> nếu không tìm thấy
- **Query:**
  - SELECT * FROM orders WHERE id = ?
  - SELECT * FROM order_items WHERE order_id = ?
- **Gọi từ:** `app/order/[id].tsx` - Order detail screen

**4. Get Order Items - SELECT**
```typescript
getOrderItems(orderId: number): Promise<OrderItem[]>
```
- **Vị trị file:** `services/database.ts`
- **Mô tả:** Lấy danh sách items của một đơn hàng
- **Tham số:**
  - `orderId`: Order ID
- **Return:** Promise<OrderItem[]>
- **Gọi từ:** `app/order/[id].tsx`

**5. Update Order Status - UPDATE**
```typescript
updateOrderStatus(id: number, status: string): Promise<boolean>
```
- **Vị trị file:** `services/database.ts`
- **Mô tả:** Cập nhật trạng thái đơn hàng (Admin only)
- **Tham số:**
  - `id`: Order ID
  - `status`: 'Pending' | 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled'
- **Return:** Promise<boolean>
- **Status:** Hiện chưa implement (infrastructure sẵn sàng)

**6. Get Total Revenue - SUM**
```typescript
getTotalRevenue(): Promise<number>
```
- **Vị trị file:** `services/database.ts`
- **Mô tả:** Tính tổng doanh thu từ tất cả đơn hàng (không phải cancelled)
- **Return:** Promise<number> - Tổng doanh thu
- **Query:** SELECT SUM(total) FROM orders WHERE status != 'Cancelled'
- **Gọi từ:** `admin/revenue.tsx` - Revenue analytics

**7. Delete Order - SOFT DELETE**
- **Status:** Không implement
- **Gợi ý:** Nên cập nhật status thành 'Cancelled' thay vì xóa

---

#### Cart Operations (Client-side, không CRUD database)

**Cart là component state, không persistent:**

```typescript
// In component state
const [cartItems, setCartItems] = useState<CartItem[]>([])
```

**1. Add to Cart**
```typescript
addToCart(product: Product, quantity: number): void
```
- **Mô tả:** Thêm sản phẩm vào giỏ hàng (hoặc tăng quantity nếu đã có)
- **Logic:**
  - Kiểm tra sản phẩm đã có trong cart chưa
  - Nếu có: tăng quantity
  - Nếu không: thêm item mới
- **Gọi từ:** Product detail screen, Home screen

**2. Remove from Cart**
```typescript
removeFromCart(productId: number): void
```
- **Mô tả:** Xóa sản phẩm khỏi giỏ (hoàn toàn)
- **Logic:** Filter out item từ cart array
- **Gọi từ:** Cart screen

**3. Update Quantity**
```typescript
updateQuantity(productId: number, quantity: number): void
```
- **Mô tả:** Cập nhật số lượng của sản phẩm
- **Logic:** Find item, update quantity (hoặc remove nếu quantity <= 0)
- **Gọi từ:** Cart screen (+/- buttons)

**4. Clear Cart**
```typescript
clearCart(): void
```
- **Mô tả:** Xóa tất cả items khỏi giỏ
- **Gọi từ:** Order success screen, Clear cart button

**5. Calculate Totals**
```typescript
calculateTotals(items: CartItem[]): {
  subtotal: number,
  shipping: number,
  tax: number,
  total: number
}
```
- **Mô tả:** Tính toán tổng tiền dựa trên items
- **Logic:**
  - Subtotal = sum(price * quantity cho mỗi item)
  - Shipping = fixed $10 (hoặc 0 nếu FREE shipping)
  - Tax = 0 (hoặc % của subtotal nếu có tax logic)
  - Total = subtotal + shipping + tax
- **Gọi từ:** Cart screen, Checkout screen

---

### Authentication Service (`services/authService.ts`)

**1. Register - Create Account**
```typescript
register(name: string, email: string, password: string): Promise<User>
```
- **Vị trị file:** `services/authService.ts`
- **Mô tả:** Đăng ký tài khoản mới
- **Validation:**
  - Tất cả fields không được rỗng
  - Email format hợp lệ
  - Password >= 6 ký tự
  - Email chưa tồn tại trong database
- **Hoạt động:**
  1. Validate input
  2. Gọi `database.insertUser(name, email, password)`
  3. Auto-login (generate token, save to AsyncStorage)
  4. Return User object
- **Return:** Promise<User> - Newly created user
- **Lỗi:** Throw error với message tương ứng
- **Gọi từ:** Register screen

**2. Login - Authenticate**
```typescript
login(email: string, password: string): Promise<User>
```
- **Vị trị file:** `services/authService.ts`
- **Mô tả:** Xác thực người dùng
- **Hoạt động:**
  1. Gọi `database.findUserByEmail(email)`
  2. Kiểm tra email tồn tại
  3. Confirm password matches (simple text comparison)
  4. Generate mock token (hoặc JWT)
  5. Save token và user to AsyncStorage
    - `auth_token`: Token string
    - `current_user`: JSON stringified user object
  6. Return User object
- **Return:** Promise<User> - Authenticated user
- **Lỗi:** Throw error "Invalid credentials" nếu email/password sai
- **Gọi từ:** Login screen

**3. Get Token**
```typescript
getToken(): Promise<string | null>
```
- **Mô tả:** Lấy auth token từ AsyncStorage
- **Return:** Promise<string | null>
- **Gọi từ:** API calls (nếu có backend integration)

**4. Get Current User**
```typescript
getCurrentUser(): Promise<User | null>
```
- **Mô tả:** Lấy user session hiện tại từ AsyncStorage
- **Hoạt động:**
  1. Lấy từ AsyncStorage key `current_user`
  2. Parse JSON thành User object
  3. Return user hoặc null nếu không có session
- **Return:** Promise<User | null>
- **Gọi từ:** Home screen, Profile screen, Order screens

**5. Logout**
```typescript
logout(): Promise<void>
```
- **Mô tả:** Xóa session (logout)
- **Hoạt động:**
  1. Clear `auth_token` từ AsyncStorage
  2. Clear `current_user` từ AsyncStorage
  3. Điều hướng về splash/login screen
- **Gọi từ:** Profile screen - Log Out button

---

## Technology Stack

### Core Framework
| Package | Version | Purpose |
|---------|---------|---------|
| `react-native` | 0.81.5 | Mobile UI framework |
| `react` | 19.1.0 | JavaScript UI library |
| `expo` | 54.0.0 | React Native platform |
| `expo-router` | 6.0.0 | File-based routing (Next.js-style) |
| `typescript` | 5.9.2 | Type safety |

### Database & Storage
| Package | Version | Purpose |
|---------|---------|---------|
| `expo-sqlite` | 16.0.10 | SQLite database |
| `@react-native-async-storage/async-storage` | 2.2.0 | Session/token storage |

### State Management
| Package | Version | Purpose |
|---------|---------|---------|
| React Context API | Built-in | Global auth state |
| React Hooks | Built-in | Local component state |

### UI & Styling
| Package | Version | Purpose |
|---------|---------|---------|
| `nativewind` | Latest | Tailwind CSS for React Native |
| `tailwindcss` | 3.4.0 | Utility-first CSS |
| `tailwindcss-animate` | 1.0.7 | Animation utilities |
| `react-native-safe-area-context` | 5.6.0 | Safe area handling |
| `react-native-screens` | 4.16.0 | Native screen stack |

### Icons & Visuals
| Package | Version | Purpose |
|---------|---------|---------|
| `lucide-react-native` | 0.577.0 | Icon library |
| `react-native-svg` | 15.12.1 | SVG support |

### Navigation & Gestures
| Package | Version | Purpose |
|---------|---------|---------|
| `react-native-gesture-handler` | 2.29.1 | Gesture recognition |
| `react-native-reanimated` | 4.1.1 | Smooth animations |
| `react-native-worklets` | 0.5.1 | Performance optimization |
| `expo-linking` | 8.0.0 | Deep linking |

### Resources & Configuration
| Package | Version | Purpose |
|---------|---------|---------|
| `expo-font` | 14.0.0 | Custom fonts |
| `expo-splash-screen` | 31.0.10 | Splash screen control |

### Web Support
| Package | Version | Purpose |
|---------|---------|---------|
| `react-native-web` | 0.21.0 | Web platform support |
| `react-dom` | 19.1.0 | Web rendering |

### Development Tools
| Package | Version | Purpose |
|---------|---------|---------|
| `eslint` | 9.25.1 | Code linting |
| `prettier` | 3.2.5 | Code formatting |
| `prettier-plugin-tailwindcss` | 0.5.11 | Tailwind class sorting |
| `@types/react` | 19.1.10 | TypeScript definitions |
| `@babel/core` | 7.20.0 | JavaScript compiler |

---

## Application Flow

```
┌─────────────────────────────────────────────────────────────┐
│                    APP ENTRY POINT                          │
│                   app/_layout.tsx                           │
│          (Initialize SQLite, Load Auth Context)             │
└────────────────────┬────────────────────────────────────────┘
                     │
                     ▼
            ┌─────────────────┐
            │ Check Auth      │
            │ Status          │
            └────────┬────────┘
                     │
         ┌───────────┴──────────┐
         │                      │
    ▼ (No Auth)          ▼ (Authenticated)
┌──────────────────┐    ┌──────────────────────────┐
│  ONBOARDING      │    │     MAIN APP             │
│  (onboarding)/   │    │     (tabs)/              │
│                  │    │                          │
├──────────────────┤    ├──────────────────────────┤
│ splash.tsx       │    │ ├─ home/index.tsx        │
│ ↓                │    │ │  (Home & Flash Sale)   │
│ onboarding.tsx   │    │ │                        │
│ ↓                │    │ ├─ explore/index.tsx     │
│ ┌─ login.tsx     │    │ │  (Browse Products)     │
│ │  (+)Register   │    │ │                        │
│ │  └─ forgot-pwd │    │ ├─ cart/index.tsx        │
│ │                │    │ │  (Shopping Cart)       │
│ └─────────────── │    │ │                        │
│     ↓ Success    │    │ ├─ orders/index.txt      │
│     └────────────┼────┘ │  (Order History)       │
│                  │    │ │                        │
│                  │    │ └─ profile/index.tsx     │
│                  │    │   (User Profile)        │
└──────────────────┘    └──────────────────────────┘
                                   │
                    ┌──────────────┼──────────────┐
                    │              │              │
                 ▼              ▼              ▼
         ┌──────────────┐ ┌││─────────────┐ ┌─────────────┐
         │ Product      │ │ Admin        │ │ Other       │
         │ Screens      │ │ Screens      │ │ Screens     │
         ├──────────────┤ ├──────────────┤ ├─────────────┤
         │ product/[id] │ │ admin/       │ │ checkout    │
         │              │ │ manage-      │ │ order/[id]  │
         │              │ │ products     │ │ wishlist    │
         │              │ │              │ │ notif.      │
         │              │ │ admin/       │ │ edit-prof.  │
         │              │ │ product/[id] │ │             │
         │              │ │              │ │             │
         │              │ │ admin/       │ │             │
         │              │ │ revenue      │ │             │
         └──────────────┘ └──────────────┘ └─────────────┘

DETAILED FLOW:
1. User opens app (Home → root _layout.tsx)
2. Check authentication (AsyncStorage + AuthContext)
3. If not authenticated: Show onboarding/login flow
4. If authenticated: Show (tabs) with 5 main screens
5. From any screen: Can navigate to:
   - Product details (dynamic route: product/[id].tsx)
   - Checkout (after cart → checkout.tsx)
   - Order details (orders → order/[id].tsx)
   - Admin screens (if role === 'admin')
   - Other utility screens
```

---

## Key Implementation Notes

### 1. **Database Initialization**
- `initDatabase()` được gọi trong `app/_layout.tsx` khi app khởi động
- Nếu database chưa tồn tại, 4 bảng được tạo tự động
- Nếu `products` table rỗng, 6 mock products được seed từ `mockData.ts`
- Database file được lưu persistent trên thiết bị (không bị xóa khi close app)

### 2. **Authentication Architecture**
- **Session Storage:** Token + Current User lưu trong AsyncStorage
- **User Password:** Hiện đang lưu plain text (NOT SAFE)
  - **Production Fix:** Dùng `bcrypt` hoặc `argon2` để hash password trước khi lưu
  - **Login Process:** Hash input password và so sánh với stored hash
- **Token:** Hiện tạo mock token (không validate)
  - **Production Fix:** Dùng JWT (sign/verify) hoặc server-generated session

### 3. **Cart Management**
- **Storage Method:** Component state (React useState)
- **Persistence:** KHÔNG persistent giữa sessions
- **Use Case:** Tạm thời lưu items trong 1 session
- **Production Enhancement:** Dùng AsyncStorage hoặc SQLite để persist cart
  - Tạo bảng `cart_items` hoặc lưu cart array vào AsyncStorage
  - Load cart khi app start từ storage

### 4. **Soft Deletes**
- **Products:** Dùng `is_active` flag thay vì hard delete
  - getAllProducts() chỉ select records với is_active = 1
  - deleteProduct() set is_active = 0
  - **Lợi ích:** Giữ lại history, tránh foreign key conflicts

- **Orders:** Status field dùng để track lifecycle
  - Không nên delete orders (mất audit trail)
  - Dùng status 'Cancelled' thay vì xóa

### 5. **Error Handling**
- **Auth Errors:** Displayed to user in login/register screens
  - "Email already exists"
  - "Invalid email format"
  - "Password too short"
  - "Invalid credentials"

- **Database Errors:** Try-catch blocks với console.error logging
  - Không hiển thị raw error messages cho user
  - Fallback to generic "Something went wrong"

### 6. **Styling Approach**
- **Framework:** NativeWind (Tailwind CSS for React Native)
- **Color System:** Custom colors defined in tailwind.config.js
  - `primary`, `dark`, `coral`, etc.
- **Responsive:** Breakpoints cho desktop/tablet support
- **Dark Mode:** Infrastructure sẵn sàng (tailwind dark: prefix)

### 7. **Routing Pattern** (Expo Router)
- **File-based:** Struktur folder = route structure
  - `app/product/[id].tsx` → `/product/:id`
  - `app/(tabs)/home/index.tsx` → `/home` (in tabs group)
  - `app/(onboarding)/login.tsx` → `/login` (in onboarding group)
- **Route Groups:** () folders dùng để group routes mà không affect URL
  - `(tabs)` = không thêm `/tabs/` vào URL
  - `(onboarding)` = không affect route structure

### 8. **API Ready for Backend**
- `services/api.ts` có sẵn centralized fetch configuration
- Hiện dùng mock data, nhưng dễ switch sang:
  - `POST /api/auth/register` - Register
  - `POST /api/auth/login` - Login
  - `GET /api/products` - Get products
  - `POST /api/orders` - Create order
  - Config authorization header với token
  - Handle response/error mapping

### 9. **TypeScript Usage**
- **Strict Mode:** tsconfig.json có strict: true
- **Interfaces:** Định nghĩa types cho User, Product, Order models
- **Imports:** Path aliases config trong tsconfig (nếu có)
- **Benefit:** Type safety, IDE autocomplete, refactoring support

### 10. **Performance Considerations**
- **Animation:** react-native-reanimated cho 60fps animations
- **Gesture:** react-native-gesture-handler native gestures
- **Code Split:** Expo Router tự động code-split per route
- **Optimization:** React.memo nên dùng cho expensive components
- **Database:** SQLite queries basic (no complex joins optimization)

### 11. **Security Notes**
- **Passwords:** Plain text (MAJOR RISK - must hash in production)
- **API Communication:** HTTP ready (HTTPS + token-based auth needed)
- **Input Validation:** Basic client-side (server-side validation needed)
- **SQL Injection:** Parameterized queries dùng (expo-sqlite default safe)
- **Token Storage:** AsyncStorage (user can access - use secure storage for production)

### 12. **Testing Infrastructure**
- ESLint configured cho code quality
- Prettier configured cho code formatting
- Test files: ??? (không thấy .test.js files - should add)
- **Recommendation:** Thêm Jest + React Native Testing Library

---

**Last Updated:** 2026-03-10
**Project Type:** React Native + Expo (Mobile E-commerce App)
**Maintenance:** Check package.json versions regularly for updates
