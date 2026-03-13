export { getDatabase, initDatabase } from './db/index';
export type { DBUser } from './db/userRepository';
export { findUserByEmail, insertUser } from './db/userRepository';
export type { DBProduct } from './db/productRepository';
export {
  getAllProducts,
  getAllProductsAdmin,
  getProductById,
  getProductCount,
  insertProduct,
  updateProduct,
  deleteProduct,
} from './db/productRepository';
export type { DBOrder, AdminOrder } from './db/orderRepository';
export {
  createOrder,
  getUserOrdersWithItems,
  updateOrderStatus,
  getAllOrders,
  getRecentOrdersForAdmin,
  getRevenueByRange,
  getOrderCountByRange,
  getOrderCount,
  getCustomerCount,
  getTotalRevenue,
  getDailyRevenueForWeek,
  getCustomerCountByRange,
} from './db/orderRepository';
