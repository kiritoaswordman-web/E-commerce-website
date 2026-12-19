// products.js acts as our local "fake database" until the backend API is built.
// It stores all categories, hero banner slides, product items, and brand filters.

// 8 store categories displayed on the Home page and inside the Navbar dropdown.
// "icon" matches the icon names inside AnimatedIcon.jsx.
export const CATEGORIES = [
  { id: "mobiles", name: "Mobiles", icon: "Smartphone" },
  { id: "laptops", name: "Laptops", icon: "Laptop" },
  { id: "audio", name: "Audio", icon: "Headphones" },
  { id: "wearables", name: "Wearables", icon: "Watch" },
  { id: "accessories", name: "Accessories", icon: "Mouse" },
  { id: "gaming", name: "Gaming", icon: "Gamepad2" },
  { id: "home-living", name: "Home & Living", icon: "Home" },
  { id: "fashion", name: "Fashion", icon: "Shirt" },
];

// Slides for the Home page Hero banner carousel (images come from /public/images/banners/).
export const HERO_SLIDES = [
  {
    id: 1,
    badge: "New Arrivals",
    titleStart: "Discover the Latest",
    titleHighlight: "Tech & Lifestyle",
    subtitle: "Laptops, Mobiles, Accessories and More at the Best Prices.",
    image: "/images/banners/Neon Mountain Tech Showcase.png",
    primaryCta: { label: "Shop Now", to: "/shop" },
    secondaryCta: { label: "Explore Deals", to: "/deals" },
  },
  {
    id: 2,
    badge: "Pro Gaming",
    titleStart: "Level Up Your",
    titleHighlight: "Gaming Arena",
    subtitle: "RTX laptops, ultra-fast gaming mice, and studio audio gear.",
    image: "/images/banners/gaming-banner.png",
    primaryCta: { label: "Shop Gaming", to: "/shop?category=gaming" },
    secondaryCta: { label: "View Laptops", to: "/shop?category=laptops" },
  },
  {
    id: 3,
    badge: "Mega Flash Sale",
    titleStart: "Up to 40% Off",
    titleHighlight: "Top Electronics",
    subtitle: "Limited-time savings on bestselling smartwatches, phones, and audio.",
    image: "/images/banners/sale-banner.png",
    primaryCta: { label: "Grab Deals", to: "/deals" },
    secondaryCta: { label: "Browse All", to: "/shop" },
  },
];

// Main catalog of products. Each product has a unique "id" used in the URL (/product/:id).
export const PRODUCTS = [
  {
    id: "hp-victus-gaming-laptop",
    name: "HP Victus Gaming Laptop",
    subtitle: "Ryzen 7 | RTX 2050 | 16GB | 512GB",
    shortSpec: "Ryzen 7 | RTX 2050",
    category: "laptops",
    brand: "HP",
    price: 69990,
    originalPrice: 87490,
    discount: 20,
    rating: 4.6,
    reviewsCount: "1.2k",
    reviewsExact: 1248,
    inStock: true,
    trending: true, // trending: true means it appears on the Home page
    image: "/images/products/product-laptop.png",
    gallery: [
      "/images/products/product-laptop.png",
      "/images/banners/gaming-banner.png",
      "/images/banners/Neon Mountain Tech Showcase.png",
    ],
    highlights: [
      "AMD Ryzen 7 7445HS Processor",
      "NVIDIA GeForce RTX 2050 (4GB)",
      "16GB DDR5 RAM | 512GB SSD",
      '15.6" FHD, 144Hz Anti-Glare Display',
    ],
    description:
      "Built for high-frame-rate gaming and heavy multitasking, the HP Victus combines a Ryzen 7 processor with RTX graphics and a crisp 144Hz panel.",
  },
  {
    id: "boat-rockerz-550",
    name: "boAt Rockerz 550 Wireless Headphones",
    subtitle: "50mm Drivers | 20H Playback | Soft Earcups",
    shortSpec: "Wireless Headphones",
    category: "audio",
    brand: "boAt",
    price: 2599,
    originalPrice: 3999,
    discount: 35,
    rating: 4.5,
    reviewsCount: "8.4k",
    reviewsExact: 8412,
    inStock: true,
    trending: true,
    image: "/images/products/product-headphone.png",
    gallery: [
      "/images/products/product-headphone.png",
      "/images/banners/sale-banner.png",
    ],
    highlights: [
      "50mm Dynamic Signature Bass Drivers",
      "Up to 20 Hours Non-Stop Playback",
      "Physical Noise Isolation & Plush Cushioning",
      "Dual Mode: Bluetooth v5.0 & AUX",
    ],
    description:
      "Experience immersive studio-grade bass and all-day comfort with over-ear cushioned cups and seamless wireless connectivity.",
  },
  {
    id: "iqoo-neo-9-pro-5g",
    name: "iQOO Neo 9 Pro 5G",
    subtitle: "12GB RAM | 256GB | Snapdragon 8 Gen 2",
    shortSpec: "(12GB | 256GB)",
    category: "mobiles",
    brand: "iQOO",
    price: 33999,
    originalPrice: 41999,
    discount: 18,
    rating: 4.7,
    reviewsCount: "3.2k",
    reviewsExact: 3210,
    inStock: true,
    trending: true,
    image: "/images/products/product-mobile.png",
    gallery: [
      "/images/products/product-mobile.png",
      "/images/banners/Neon Mountain Tech Showcase.png",
    ],
    highlights: [
      "Snapdragon 8 Gen 2 Flagship Processor",
      "12GB LPDDR5X RAM | 256GB UFS 4.0 Storage",
      '6.78" 144Hz LTPO AMOLED Display',
      "50MP Sony IMX920 OIS Camera + 120W FlashCharge",
    ],
    description:
      "Flagship gaming and photography performance powered by Snapdragon 8 Gen 2 and a dedicated supercomputing Q1 chip.",
  },
  {
    id: "noise-colorfit-pro-5",
    name: "Noise ColorFit Pro 5 Smartwatch",
    subtitle: '1.85" AMOLED | Bluetooth Calling | 100+ Sports',
    shortSpec: "Smartwatch",
    category: "wearables",
    brand: "Noise",
    price: 3749,
    originalPrice: 4999,
    discount: 25,
    rating: 4.4,
    reviewsCount: "5.6k",
    reviewsExact: 5624,
    inStock: true,
    trending: true,
    image: "/images/products/product-watch.png",
    gallery: [
      "/images/products/product-watch.png",
      "/images/banners/sale-banner.png",
    ],
    highlights: [
      '1.85" Vivid AMOLED Always-On Display',
      "Tru Sync Bluetooth Calling & Functional Crown",
      "24/7 Heart Rate, SpO2 & Sleep Tracking",
      "Up to 7 Days Battery Life | IP68 Water Resistant",
    ],
    description:
      "Stay connected and track every workout with a vibrant AMOLED display, functional rotating crown, and health suite.",
  },
  {
    id: "logitech-g502-hero",
    name: "Logitech G502 Hero Gaming Mouse",
    subtitle: "HERO 25K Sensor | 11 Programmable Buttons | RGB",
    shortSpec: "Gaming Mouse",
    category: "accessories",
    brand: "Logitech",
    price: 3499,
    originalPrice: 4999,
    discount: 30,
    rating: 4.6,
    reviewsCount: "2.1k",
    reviewsExact: 2145,
    inStock: true,
    trending: true,
    image: "/images/products/product-mouse.png",
    gallery: [
      "/images/products/product-mouse.png",
      "/images/banners/gaming-banner.png",
    ],
    highlights: [
      "HERO 25K High-Precision Gaming Sensor",
      "11 Customizable Buttons & Dual-Mode Scroll Wheel",
      "Tunable Weight System (Five 3.6g Weights)",
      "LIGHTSYNC Programmable RGB Lighting",
    ],
    description:
      "Precision engineered for competitive gamers with a 25,600 DPI optical sensor, customizable weights, and crisp mechanical switches.",
  },
  {
    id: "dell-g15-gaming-laptop",
    name: "Dell G15 Gaming Laptop",
    subtitle: "Core i7 13th Gen | RTX 3050 | 16GB | 512GB",
    shortSpec: "Core i7 | RTX 3050",
    category: "laptops",
    brand: "Dell",
    price: 74990,
    originalPrice: 91450,
    discount: 18,
    rating: 4.5,
    reviewsCount: "940",
    reviewsExact: 940,
    inStock: true,
    trending: false,
    image: "/images/products/product-laptop.png",
    gallery: [
      "/images/products/product-laptop.png",
      "/images/banners/gaming-banner.png",
    ],
    highlights: [
      "Intel Core i7-13650HX 13th Gen Processor",
      "NVIDIA GeForce RTX 3050 (6GB GDDR6)",
      "16GB DDR5 RAM | 512GB NVMe SSD",
      "Alienware-inspired Thermal Cooling",
    ],
    description:
      "Thermal-engineered gaming machine built for sustained performance in AAA titles and creative workloads.",
  },
  {
    id: "lenovo-loq-15",
    name: "Lenovo LOQ 15",
    subtitle: "Ryzen 5 7640HS | RTX 3050 | 16GB | 512GB",
    shortSpec: "Ryzen 5 | RTX 3050",
    category: "laptops",
    brand: "Lenovo",
    price: 62990,
    originalPrice: 74100,
    discount: 15,
    rating: 4.4,
    reviewsCount: "1.1k",
    reviewsExact: 1120,
    inStock: true,
    trending: false,
    image: "/images/products/product-laptop.png",
    gallery: [
      "/images/products/product-laptop.png",
      "/images/banners/Neon Mountain Tech Showcase.png",
    ],
    highlights: [
      "AMD Ryzen 5 7640HS AI-Enhanced CPU",
      "NVIDIA GeForce RTX 3050 (6GB)",
      "Lenovo LA1 AI Performance Chip",
      '15.6" FHD 144Hz 100% sRGB Display',
    ],
    description:
      "Sleek storm-grey gaming chassis equipped with Lenovo's AI Engine+ for intelligent frame-rate optimization.",
  },
  {
    id: "asus-tuf-a15",
    name: "ASUS TUF A15",
    subtitle: "Ryzen 7 | RTX 4050 | 16GB | 1TB SSD",
    shortSpec: "Ryzen 7 | RTX 4050",
    category: "gaming",
    brand: "ASUS",
    price: 75990,
    originalPrice: 91550,
    discount: 17,
    rating: 4.6,
    reviewsCount: "1.8k",
    reviewsExact: 1840,
    inStock: true,
    trending: false,
    image: "/images/products/product-laptop.png",
    gallery: [
      "/images/products/product-laptop.png",
      "/images/banners/gaming-banner.png",
    ],
    highlights: [
      "AMD Ryzen 7 7735HS Mobile Processor",
      "NVIDIA GeForce RTX 4050 (6GB) with MUX Switch",
      "16GB DDR5 | 1TB PCIe 4.0 NVMe SSD",
      "MIL-STD-810H Military-Grade Durability",
    ],
    description:
      "Rugged military-grade durability paired with RTX 40-series ray tracing and a high-capacity 90Wh battery.",
  },
];

// List of brand names shown in the Shop page filter sidebar.
export const BRANDS = [
  "HP",
  "Dell",
  "Lenovo",
  "ASUS",
  "iQOO",
  "boAt",
  "Noise",
  "Logitech",
];

// Helper function: converts a number like 69990 into Indian Rupee format "₹69,990".
export function formatINR(amount) {
  return `₹${Number(amount).toLocaleString("en-IN")}`;
}
