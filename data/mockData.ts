export interface Product {
  id: string;
  name: string;
  price: number;
  sale_price: number | null;
  image_url: any;
  category: string;
  brand?: string;
  rating: number;
  reviews: number;
  description?: string;
  inStock?: boolean;
  colors?: string[];
}

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '3',
    name: 'Canon IXY',
    price: 249.99,
    sale_price: 199.99,
    image_url: require('../assets/CanonIXY.jpg'),
    category: 'Canon',
    brand: 'Canon',
    rating: 4.6,
    reviews: 78,
    description:
      'Compact Canon IXY with 20.2MP sensor and 5x optical zoom. Perfect for everyday photography.',
    inStock: true,
    colors: ['Silver'],
  },
  {
    id: '4',
    name: 'Canon IXY 620F',
    price: 299.99,
    sale_price: 249.99,
    image_url: require('../assets/CanonIXY620F.jpg'),
    category: 'Canon',
    brand: 'Canon',
    rating: 4.7,
    reviews: 92,
    description:
      'Advanced Canon IXY 620F with 20.2MP sensor and face detection technology. High-performance compact camera.',
    inStock: true,
    colors: ['Pink', 'Silver', 'Black'],
  },
  {
    id: '5',
    name: 'Canon PowerShot',
    price: 349.99,
    sale_price: 299.99,
    image_url: require('../assets/CanonPowershot.jpg'),
    category: 'Canon',
    brand: 'Canon',
    rating: 4.8,
    reviews: 156,
    description:
      'Professional Canon PowerShot with 20MP sensor and advanced features. Ideal for serious photographers.',
    inStock: true,
    colors: ['Blue', 'Black', 'Silver'],
  },
  {
    id: '6',
    name: 'Casio Exilim',
    price: 179.99,
    sale_price: 149.99,
    image_url: require('../assets/CasioExilim.jpg'),
    category: 'Casio',
    brand: 'Casio',
    rating: 4.5,
    reviews: 65,
    description:
      'Durable Casio Exilim with shock-resistant design and 16.1MP sensor. Built to withstand adventures.',
    inStock: true,
    colors: ['Gold', 'Silver', 'Pink'],
  },
  {
    id: '7',
    name: 'Nikon Coolpix A100',
    price: 229.99,
    sale_price: null,
    image_url: require('../assets/NikonCoolpixA100.jpg'),
    category: 'Nikon',
    brand: 'Nikon',
    rating: 4.4,
    reviews: 103,
    description:
      'Beginner-friendly Nikon Coolpix A100 with 20.1MP sensor and 5x zoom. Easy to use and reliable.',
    inStock: true,
    colors: ['Red', 'Black', 'Silver'],
  },
  {
    id: '8',
    name: 'Panasonic Lumix',
    price: 449.99,
    sale_price: 399.99,
    image_url: require('../assets/PanasonicLumix.jpg'),
    category: 'Panasonic',
    brand: 'Panasonic',
    rating: 4.7,
    reviews: 128,
    description:
      'Premium Panasonic Lumix with advanced stabilization and 4K video capability. Professional quality output.',
    inStock: true,
    colors: ['Brown', 'Black', 'Silver'],
  },
  {
    id: '9',
    name: 'Fujifilm FinePix',
    price: 159.99,
    sale_price: null,
    image_url: require('../assets/fujifilm.png'),
    category: 'Fujifilm',
    brand: 'Fujifilm',
    rating: 4.3,
    reviews: 45,
    description: 'Compact Fujifilm FinePix digital camera with HD movie recording capability.',
    inStock: true,
    colors: ['Pink', 'Silver', 'Black'],
  },
];

export const MOCK_ORDERS = [
  {
    id: 'ORD-001',
    date: '2026-02-15',
    status: 'Delivered',
    total: 239.98,
    subtotal: 219.98,
    shipping: 10.0,
    tax: 10.0,
    items: [
      { ...MOCK_PRODUCTS[0], qty: 1 },
      { ...MOCK_PRODUCTS[1], qty: 1 },
    ],
    address: '123 Camera Street, Apt 4B\nNew York, NY 10001',
    paymentMethod: '**** **** **** 4242',
  },
  {
    id: 'ORD-002',
    date: '2026-03-01',
    status: 'Processing',
    total: 599.99,
    subtotal: 579.99,
    shipping: 10.0,
    tax: 10.0,
    items: [{ ...MOCK_PRODUCTS[2], qty: 1 }],
    address: '123 Camera Street, Apt 4B\nNew York, NY 10001',
    paymentMethod: '**** **** **** 4242',
  },
  {
    id: 'ORD-003',
    date: '2026-03-05',
    status: 'Shipped',
    total: 698.0,
    subtotal: 678.0,
    shipping: 10.0,
    tax: 10.0,
    items: [{ ...MOCK_PRODUCTS[4], qty: 1 }],
    address: '123 Camera Street, Apt 4B\nNew York, NY 10001',
    paymentMethod: '**** **** **** 4242',
  },
];

export const MOCK_NOTIFICATIONS = [
  {
    id: 'n1',
    title: 'Order Shipped!',
    body: 'Your order ORD-002 has been shipped and is on the way.',
    time: '2h ago',
    read: false,
    type: 'order',
  },
  {
    id: 'n2',
    title: 'Flash Sale Ends Soon',
    body: "Don't miss out on up to 30% off selected cameras!",
    time: '5h ago',
    read: false,
    type: 'promo',
  },
  {
    id: 'n3',
    title: 'Order Delivered',
    body: 'Your order ORD-001 has been delivered successfully.',
    time: '1d ago',
    read: true,
    type: 'order',
  },
  {
    id: 'n4',
    title: 'New Arrivals',
    body: 'Check out the latest Mirrorless cameras just added to our store.',
    time: '2d ago',
    read: true,
    type: 'promo',
  },
];
