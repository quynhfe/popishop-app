export interface Product {
    id: string;
    name: string;
    price: number;
    sale_price: number | null;
    image_url: string | number;
    category: string;
    rating: number;
    reviews: number;
    description?: string;
    inStock?: boolean;
}

export const MOCK_PRODUCTS: Product[] = [
    {
        id: "1",
        name: "Polaroid Now+ Gen 2",
        price: 149.99,
        sale_price: 119.99,
        image_url:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuAMQ3c4GeitT5g2_x61VrnEWeIBjPvNc_pPv5wK10xpg01wmeRq3eAUsGuSNCwvxrkM9njmkat3gUzM0tV10iapyVr1dlAeuMdcTdXmDz2Ab2Ozv2WNgti-ELwdXzpw4b43hoLwQI5caxdDCCGqXWZ4JecI3sFjOMsXse00Hcq7vfG9rZ6oeLdwi8dnvRKmDY7i0y1k18QtQAn9NQxdFObkyZyxjIGFSibjxMCCJqVPOReYrUN8Qjhg6GwY2_VkOZLO5rIGGnIyUMA",
        category: "Instant",
        rating: 4.8,
        reviews: 124,
        description:
            "The Polaroid Now+ 2nd Generation instant camera with 5 creative lens filters. Connect via Bluetooth to creative modes via the Polaroid app.",
        inStock: true,
    },
    {
        id: "2",
        name: "Fujifilm Instax Mini 12",
        price: 79.95,
        sale_price: null,
        image_url:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuAMQ3c4GeitT5g2_x61VrnEWeIBjPvNc_pPv5wK10xpg01wmeRq3eAUsGuSNCwvxrkM9njmkat3gUzM0tV10iapyVr1dlAeuMdcTdXmDz2Ab2Ozv2WNgti-ELwdXzpw4b43hoLwQI5caxdDCCGqXWZ4JecI3sFjOMsXse00Hcq7vfG9rZ6oeLdwi8dnvRKmDY7i0y1k18QtQAn9NQxdFObkyZyxjIGFSibjxMCCJqVPOReYrUN8Qjhg6GwY2_VkOZLO5rIGGnIyUMA",
        category: "Instant",
        rating: 4.5,
        reviews: 88,
        description:
            "The Fujifilm Instax Mini 12 is the newest addition to the Instax Mini range. It features automatic exposure, a close-up mode and a selfie mirror.",
        inStock: true,
    },
    {
        id: "3",
        name: "Canon IXY",
        price: 249.99,
        sale_price: 199.99,
        image_url: require("../assets/CanonIXY.jpg"),
        category: "Canon",
        rating: 4.6,
        reviews: 78,
        description:
            "Compact Canon IXY with 20.2MP sensor and 5x optical zoom. Perfect for everyday photography.",
        inStock: true,
    },
    {
        id: "4",
        name: "Canon IXY 620F",
        price: 299.99,
        sale_price: 249.99,
        image_url: require("../assets/CanonIXY620F.jpg"),
        category: "Canon",
        rating: 4.7,
        reviews: 92,
        description:
            "Advanced Canon IXY 620F with 20.2MP sensor and face detection technology. High-performance compact camera.",
        inStock: true,
    },
    {
        id: "5",
        name: "Canon PowerShot",
        price: 349.99,
        sale_price: 299.99,
        image_url: require("../assets/CanonPowershot.jpg"),
        category: "Canon",
        rating: 4.8,
        reviews: 156,
        description:
            "Professional Canon PowerShot with 20MP sensor and advanced features. Ideal for serious photographers.",
        inStock: true,
    },
    {
        id: "6",
        name: "Casio Exilim",
        price: 179.99,
        sale_price: 149.99,
        image_url: require("../assets/CasioExilim.jpg"),
        category: "Casio",
        rating: 4.5,
        reviews: 65,
        description:
            "Durable Casio Exilim with shock-resistant design and 16.1MP sensor. Built to withstand adventures.",
        inStock: true,
    },
    {
        id: "7",
        name: "Nikon Coolpix A100",
        price: 229.99,
        sale_price: null,
        image_url: require("../assets/NikonCoolpixA100.jpg"),
        category: "Nikon",
        rating: 4.4,
        reviews: 103,
        description:
            "Beginner-friendly Nikon Coolpix A100 with 20.1MP sensor and 5x zoom. Easy to use and reliable.",
        inStock: true,
    },
    {
        id: "8",
        name: "Panasonic Lumix",
        price: 449.99,
        sale_price: 399.99,
        image_url: require("../assets/PanasonicLumix.jpg"),
        category: "Panasonic",
        rating: 4.7,
        reviews: 128,
        description:
            "Premium Panasonic Lumix with advanced stabilization and 4K video capability. Professional quality output.",
        inStock: true,
    },
    {
        id: "9",
        name: "Canon EOS R50",
        price: 679.99,
        sale_price: 599.99,
        image_url:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuAMQ3c4GeitT5g2_x61VrnEWeIBjPvNc_pPv5wK10xpg01wmeRq3eAUsGuSNCwvxrkM9njmkat3gUzM0tV10iapyVr1dlAeuMdcTdXmDz2Ab2Ozv2WNgti-ELwdXzpw4b43hoLwQI5caxdDCCGqXWZ4JecI3sFjOMsXse00Hcq7vfG9rZ6oeLdwi8dnvRKmDY7i0y1k18QtQAn9NQxdFObkyZyxjIGFSibjxMCCJqVPOReYrUN8Qjhg6GwY2_VkOZLO5rIGGnIyUMA",
        category: "Mirrorless",
        rating: 4.7,
        reviews: 56,
        description:
            "24.2MP APS-C CMOS sensor, DIGIC X Image Processor, 4K video capable mirrorless camera perfect for creators.",
        inStock: true,
    },
    {
        id: "10",
        name: "Nikon D3500",
        price: 499.0,
        sale_price: null,
        image_url:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuAMQ3c4GeitT5g2_x61VrnEWeIBjPvNc_pPv5wK10xpg01wmeRq3eAUsGuSNCwvxrkM9njmkat3gUzM0tV10iapyVr1dlAeuMdcTdXmDz2Ab2Ozv2WNgti-ELwdXzpw4b43hoLwQI5caxdDCCGqXWZ4JecI3sFjOMsXse00Hcq7vfG9rZ6oeLdwi8dnvRKmDY7i0y1k18QtQAn9NQxdFObkyZyxjIGFSibjxMCCJqVPOReYrUN8Qjhg6GwY2_VkOZLO5rIGGnIyUMA",
        category: "DSLR",
        rating: 4.6,
        reviews: 212,
        description:
            "24.2MP DX-format CMOS sensor with in-camera processing. Guide Mode and 5 fps burst shooting for beginners.",
        inStock: true,
    },
    {
        id: "11",
        name: "Sony ZV-E10",
        price: 748.0,
        sale_price: 698.0,
        image_url:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuAMQ3c4GeitT5g2_x61VrnEWeIBjPvNc_pPv5wK10xpg01wmeRq3eAUsGuSNCwvxrkM9njmkat3gUzM0tV10iapyVr1dlAeuMdcTdXmDz2Ab2Ozv2WNgti-ELwdXzpw4b43hoLwQI5caxdDCCGqXWZ4JecI3sFjOMsXse00Hcq7vfG9rZ6oeLdwi8dnvRKmDY7i0y1k18QtQAn9NQxdFObkyZyxjIGFSibjxMCCJqVPOReYrUN8Qjhg6GwY2_VkOZLO5rIGGnIyUMA",
        category: "Mirrorless",
        rating: 4.4,
        reviews: 97,
        description:
            "Sony α ZV-E10 Interchangeable Lens Vlog Camera with APS-C Sensor for Content Creators.",
        inStock: true,
    },
    {
        id: "12",
        name: "GoPro HERO12 Black",
        price: 399.99,
        sale_price: 349.99,
        image_url:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuAMQ3c4GeitT5g2_x61VrnEWeIBjPvNc_pPv5wK10xpg01wmeRq3eAUsGuSNCwvxrkM9njmkat3gUzM0tV10iapyVr1dlAeuMdcTdXmDz2Ab2Ozv2WNgti-ELwdXzpw4b43hoLwQI5caxdDCCGqXWZ4JecI3sFjOMsXse00Hcq7vfG9rZ6oeLdwi8dnvRKmDY7i0y1k18QtQAn9NQxdFObkyZyxjIGFSibjxMCCJqVPOReYrUN8Qjhg6GwY2_VkOZLO5rIGGnIyUMA",
        category: "Accessories",
        rating: 4.9,
        reviews: 341,
        description:
            "GoPro HERO12 Black – Waterproof Action Camera with 5.3K60 Ultra HD Video, 27MP Photos, HDR, with HyperSmooth 6.0.",
        inStock: false,
    },
];

export const MOCK_ORDERS = [
    {
        id: "ORD-001",
        date: "2026-02-15",
        status: "Delivered",
        total: 239.98,
        subtotal: 219.98,
        shipping: 10.0,
        tax: 10.0,
        items: [{ ...MOCK_PRODUCTS[0], qty: 1 }, { ...MOCK_PRODUCTS[1], qty: 1 }],
        address: "123 Camera Street, Apt 4B\nNew York, NY 10001",
        paymentMethod: "**** **** **** 4242",
    },
    {
        id: "ORD-002",
        date: "2026-03-01",
        status: "Processing",
        total: 599.99,
        subtotal: 579.99,
        shipping: 10.0,
        tax: 10.0,
        items: [{ ...MOCK_PRODUCTS[2], qty: 1 }],
        address: "123 Camera Street, Apt 4B\nNew York, NY 10001",
        paymentMethod: "**** **** **** 4242",
    },
    {
        id: "ORD-003",
        date: "2026-03-05",
        status: "Shipped",
        total: 698.0,
        subtotal: 678.0,
        shipping: 10.0,
        tax: 10.0,
        items: [{ ...MOCK_PRODUCTS[4], qty: 1 }],
        address: "123 Camera Street, Apt 4B\nNew York, NY 10001",
        paymentMethod: "**** **** **** 4242",
    },
];

export const MOCK_NOTIFICATIONS = [
    {
        id: "n1",
        title: "Order Shipped!",
        body: "Your order ORD-002 has been shipped and is on the way.",
        time: "2h ago",
        read: false,
        type: "order",
    },
    {
        id: "n2",
        title: "Flash Sale Ends Soon",
        body: "Don't miss out on up to 30% off selected cameras!",
        time: "5h ago",
        read: false,
        type: "promo",
    },
    {
        id: "n3",
        title: "Order Delivered",
        body: "Your order ORD-001 has been delivered successfully.",
        time: "1d ago",
        read: true,
        type: "order",
    },
    {
        id: "n4",
        title: "New Arrivals",
        body: "Check out the latest Mirrorless cameras just added to our store.",
        time: "2d ago",
        read: true,
        type: "promo",
    },
];
