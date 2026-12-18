export interface Product {
  id: string;
  sku: string;
  category: "phones" | "laptops" | "accessories";
  nameEn: string;
  nameKm: string;
  brand: string;
  price: number;
  stock: number;
  warrantyMonths: number;
  imageUrl: string;
  specs: Record<string, { en: string; km: string; value: string }>;
}

const S = (en: string, km: string, value: string) => ({
  en,
  km,
  value,
});

export const CATEGORIES = [
  { id: "phones", en: "Phones", km: "ទូរស័ព្ទ" },
  { id: "laptops", en: "Laptops", km: "កុំព្យូទ័រយួរដៃ" },
  { id: "accessories", en: "Accessories", km: "គ្រឿងបន្លាស់" },
] as const;

type ProductSeed = {
  name: string;
  brand: string;
  price: number;
  stock: number;
  warranty: number;
  imageUrl: string;
};

const phones: ProductSeed[] = [
  {
    name: "Nova X5 256GB",
    brand: "Nova",
    price: 549,
    stock: 14,
    warranty: 12,
    imageUrl: "/images/products/nova_x5.png",
  },
  {
    name: "Arc Lite 128GB",
    brand: "Arc",
    price: 299,
    stock: 0,
    warranty: 12,
    imageUrl: "android-phone",
  },
  {
    name: "Galaxy S25 Ultra",
    brand: "Samsung",
    price: 1199,
    stock: 8,
    warranty: 12,
    imageUrl: "samsung-phone",
  },
  {
    name: "Galaxy S25 Plus",
    brand: "Samsung",
    price: 999,
    stock: 12,
    warranty: 12,
    imageUrl: "samsung-phone",
  },
  {
    name: "Galaxy A56 5G",
    brand: "Samsung",
    price: 449,
    stock: 20,
    warranty: 12,
    imageUrl: "samsung-phone",
  },
  {
    name: "Galaxy A36 5G",
    brand: "Samsung",
    price: 349,
    stock: 16,
    warranty: 12,
    imageUrl: "samsung-phone",
  },
  {
    name: "iPhone 17 Pro Max 256GB",
    brand: "Apple",
    price: 1399,
    stock: 7,
    warranty: 12,
    imageUrl: "iphone",
  },
  {
    name: "iPhone 17 Pro 256GB",
    brand: "Apple",
    price: 1199,
    stock: 9,
    warranty: 12,
    imageUrl: "iphone",
  },
  {
    name: "iPhone 17 128GB",
    brand: "Apple",
    price: 899,
    stock: 13,
    warranty: 12,
    imageUrl: "iphone",
  },
  {
    name: "iPhone 16 Plus 128GB",
    brand: "Apple",
    price: 849,
    stock: 10,
    warranty: 12,
    imageUrl: "iphone",
  },
  {
    name: "iPhone 16 128GB",
    brand: "Apple",
    price: 799,
    stock: 18,
    warranty: 12,
    imageUrl: "iphone",
  },
  {
    name: "Redmi Note 14 Pro",
    brand: "Xiaomi",
    price: 329,
    stock: 25,
    warranty: 12,
    imageUrl: "xiaomi-phone",
  },
  {
    name: "Redmi Note 14",
    brand: "Xiaomi",
    price: 229,
    stock: 30,
    warranty: 12,
    imageUrl: "xiaomi-phone",
  },
  {
    name: "Xiaomi 15 Ultra",
    brand: "Xiaomi",
    price: 1099,
    stock: 5,
    warranty: 12,
    imageUrl: "xiaomi-phone",
  },
  {
    name: "Xiaomi 15",
    brand: "Xiaomi",
    price: 799,
    stock: 8,
    warranty: 12,
    imageUrl: "xiaomi-phone",
  },
  {
    name: "POCO X7 Pro",
    brand: "POCO",
    price: 379,
    stock: 17,
    warranty: 12,
    imageUrl: "smartphone",
  },
  {
    name: "POCO F7 Ultra",
    brand: "POCO",
    price: 649,
    stock: 6,
    warranty: 12,
    imageUrl: "smartphone",
  },
  {
    name: "OPPO Reno 13 Pro",
    brand: "OPPO",
    price: 599,
    stock: 11,
    warranty: 12,
    imageUrl: "oppo-phone",
  },
  {
    name: "OPPO Reno 13",
    brand: "OPPO",
    price: 449,
    stock: 15,
    warranty: 12,
    imageUrl: "oppo-phone",
  },
  {
    name: "OPPO A5 Pro",
    brand: "OPPO",
    price: 249,
    stock: 22,
    warranty: 12,
    imageUrl: "oppo-phone",
  },
  {
    name: "Vivo V50",
    brand: "Vivo",
    price: 499,
    stock: 9,
    warranty: 12,
    imageUrl: "vivo-phone",
  },
  {
    name: "Vivo V40 Lite",
    brand: "Vivo",
    price: 299,
    stock: 19,
    warranty: 12,
    imageUrl: "vivo-phone",
  },
  {
    name: "Vivo Y29",
    brand: "Vivo",
    price: 199,
    stock: 24,
    warranty: 12,
    imageUrl: "vivo-phone",
  },
  {
    name: "Pixel 9 Pro XL",
    brand: "Google",
    price: 999,
    stock: 5,
    warranty: 12,
    imageUrl: "google-pixel",
  },
  {
    name: "Pixel 9 Pro",
    brand: "Google",
    price: 899,
    stock: 7,
    warranty: 12,
    imageUrl: "google-pixel",
  },
  {
    name: "Pixel 9a",
    brand: "Google",
    price: 499,
    stock: 12,
    warranty: 12,
    imageUrl: "google-pixel",
  },
  {
    name: "Nothing Phone 3",
    brand: "Nothing",
    price: 699,
    stock: 6,
    warranty: 12,
    imageUrl: "smartphone",
  },
  {
    name: "Nothing Phone 3a",
    brand: "Nothing",
    price: 379,
    stock: 14,
    warranty: 12,
    imageUrl: "smartphone",
  },
  {
    name: "OnePlus 13",
    brand: "OnePlus",
    price: 899,
    stock: 8,
    warranty: 12,
    imageUrl: "oneplus-phone",
  },
  {
    name: "OnePlus Nord 4",
    brand: "OnePlus",
    price: 429,
    stock: 13,
    warranty: 12,
    imageUrl: "oneplus-phone",
  },
  {
    name: "Realme GT 7 Pro",
    brand: "Realme",
    price: 749,
    stock: 7,
    warranty: 12,
    imageUrl: "realme-phone",
  },
  {
    name: "Realme 14 Pro Plus",
    brand: "Realme",
    price: 399,
    stock: 18,
    warranty: 12,
    imageUrl: "realme-phone",
  },
  {
    name: "Honor Magic 7 Pro",
    brand: "Honor",
    price: 999,
    stock: 4,
    warranty: 12,
    imageUrl: "honor-phone",
  },
  {
    name: "Honor X9c",
    brand: "Honor",
    price: 329,
    stock: 20,
    warranty: 12,
    imageUrl: "honor-phone",
  },
];

const laptops: ProductSeed[] = [
  {
    name: "MacBook Air M4 13-inch",
    brand: "Apple",
    price: 1099,
    stock: 8,
    warranty: 12,
    imageUrl: "macbook",
  },
  {
    name: "MacBook Air M4 15-inch",
    brand: "Apple",
    price: 1299,
    stock: 5,
    warranty: 12,
    imageUrl: "macbook",
  },
  {
    name: "MacBook Pro M4 14-inch",
    brand: "Apple",
    price: 1599,
    stock: 4,
    warranty: 12,
    imageUrl: "macbook",
  },
  {
    name: "MacBook Pro M4 Pro 16-inch",
    brand: "Apple",
    price: 2499,
    stock: 3,
    warranty: 12,
    imageUrl: "macbook",
  },
  {
    name: "Dell XPS 13",
    brand: "Dell",
    price: 1399,
    stock: 6,
    warranty: 24,
    imageUrl: "dell-laptop",
  },
  {
    name: "Dell XPS 15",
    brand: "Dell",
    price: 1799,
    stock: 4,
    warranty: 24,
    imageUrl: "dell-laptop",
  },
  {
    name: "Dell Inspiron 14",
    brand: "Dell",
    price: 699,
    stock: 12,
    warranty: 24,
    imageUrl: "dell-laptop",
  },
  {
    name: "Dell Latitude 5450",
    brand: "Dell",
    price: 999,
    stock: 7,
    warranty: 24,
    imageUrl: "dell-laptop",
  },
  {
    name: "HP Pavilion 15",
    brand: "HP",
    price: 749,
    stock: 10,
    warranty: 24,
    imageUrl: "hp-laptop",
  },
  {
    name: "HP Envy x360 14",
    brand: "HP",
    price: 1099,
    stock: 5,
    warranty: 24,
    imageUrl: "hp-laptop",
  },
  {
    name: "HP Spectre x360 14",
    brand: "HP",
    price: 1499,
    stock: 4,
    warranty: 24,
    imageUrl: "hp-laptop",
  },
  {
    name: "HP EliteBook 840 G11",
    brand: "HP",
    price: 1299,
    stock: 6,
    warranty: 24,
    imageUrl: "hp-laptop",
  },
  {
    name: "Lenovo ThinkPad X1 Carbon",
    brand: "Lenovo",
    price: 1699,
    stock: 4,
    warranty: 24,
    imageUrl: "thinkpad-laptop",
  },
  {
    name: "Lenovo ThinkPad E14",
    brand: "Lenovo",
    price: 899,
    stock: 9,
    warranty: 24,
    imageUrl: "thinkpad-laptop",
  },
  {
    name: "Lenovo IdeaPad Slim 5",
    brand: "Lenovo",
    price: 799,
    stock: 11,
    warranty: 24,
    imageUrl: "lenovo-laptop",
  },
  {
    name: "Lenovo Yoga 7",
    brand: "Lenovo",
    price: 1099,
    stock: 6,
    warranty: 24,
    imageUrl: "lenovo-laptop",
  },
  {
    name: "Lenovo Legion 5",
    brand: "Lenovo",
    price: 1499,
    stock: 5,
    warranty: 24,
    imageUrl: "gaming-laptop",
  },
  {
    name: "ASUS Zenbook 14 OLED",
    brand: "ASUS",
    price: 1199,
    stock: 7,
    warranty: 24,
    imageUrl: "asus-laptop",
  },
  {
    name: "ASUS Vivobook 15",
    brand: "ASUS",
    price: 649,
    stock: 13,
    warranty: 24,
    imageUrl: "asus-laptop",
  },
  {
    name: "ASUS ROG Zephyrus G16",
    brand: "ASUS",
    price: 1999,
    stock: 3,
    warranty: 24,
    imageUrl: "gaming-laptop",
  },
  {
    name: "ASUS TUF Gaming A15",
    brand: "ASUS",
    price: 1199,
    stock: 8,
    warranty: 24,
    imageUrl: "gaming-laptop",
  },
  {
    name: "Acer Swift Go 14",
    brand: "Acer",
    price: 799,
    stock: 10,
    warranty: 24,
    imageUrl: "acer-laptop",
  },
  {
    name: "Acer Aspire 5",
    brand: "Acer",
    price: 599,
    stock: 15,
    warranty: 24,
    imageUrl: "acer-laptop",
  },
  {
    name: "Acer Predator Helios Neo",
    brand: "Acer",
    price: 1399,
    stock: 5,
    warranty: 24,
    imageUrl: "gaming-laptop",
  },
  {
    name: "Microsoft Surface Laptop 7",
    brand: "Microsoft",
    price: 1299,
    stock: 5,
    warranty: 12,
    imageUrl: "surface-laptop",
  },
  {
    name: "Microsoft Surface Pro 11",
    brand: "Microsoft",
    price: 1199,
    stock: 4,
    warranty: 12,
    imageUrl: "surface-laptop",
  },
  {
    name: "MSI Modern 14",
    brand: "MSI",
    price: 699,
    stock: 9,
    warranty: 24,
    imageUrl: "msi-laptop",
  },
  {
    name: "MSI Katana 15",
    brand: "MSI",
    price: 1299,
    stock: 6,
    warranty: 24,
    imageUrl: "gaming-laptop",
  },
  {
    name: "MSI Stealth 16 AI",
    brand: "MSI",
    price: 1899,
    stock: 3,
    warranty: 24,
    imageUrl: "gaming-laptop",
  },
  {
    name: "Samsung Galaxy Book5 Pro",
    brand: "Samsung",
    price: 1499,
    stock: 4,
    warranty: 12,
    imageUrl: "samsung-laptop",
  },
  {
    name: "Samsung Galaxy Book5 360",
    brand: "Samsung",
    price: 1399,
    stock: 5,
    warranty: 12,
    imageUrl: "samsung-laptop",
  },
  {
    name: "Huawei MateBook 14",
    brand: "Huawei",
    price: 999,
    stock: 7,
    warranty: 12,
    imageUrl: "huawei-laptop",
  },
  {
    name: "Huawei MateBook X Pro",
    brand: "Huawei",
    price: 1699,
    stock: 3,
    warranty: 12,
    imageUrl: "huawei-laptop",
  },
];

const accessories: ProductSeed[] = [
  {
    name: "Pulse Wireless Earbuds",
    brand: "Pulse",
    price: 39,
    stock: 40,
    warranty: 6,
    imageUrl: "wireless-earbuds",
  },
  {
    name: "65W GaN USB-C Charger",
    brand: "Volt",
    price: 29,
    stock: 25,
    warranty: 12,
    imageUrl: "usb-c-charger",
  },
  {
    name: "100W GaN Charger",
    brand: "Anker",
    price: 69,
    stock: 18,
    warranty: 18,
    imageUrl: "usb-c-charger",
  },
  {
    name: "20W USB-C Adapter",
    brand: "Apple",
    price: 19,
    stock: 30,
    warranty: 12,
    imageUrl: "phone-charger",
  },
  {
    name: "MagSafe Wireless Charger",
    brand: "Apple",
    price: 39,
    stock: 20,
    warranty: 12,
    imageUrl: "wireless-charger",
  },
  {
    name: "PowerCore 20000mAh",
    brand: "Anker",
    price: 49,
    stock: 22,
    warranty: 18,
    imageUrl: "power-bank",
  },
  {
    name: "Power Bank 10000mAh",
    brand: "Baseus",
    price: 25,
    stock: 35,
    warranty: 12,
    imageUrl: "power-bank",
  },
  {
    name: "USB-C Hub 7-in-1",
    brand: "UGREEN",
    price: 35,
    stock: 15,
    warranty: 12,
    imageUrl: "usb-c-hub",
  },
  {
    name: "USB-C Hub 10-in-1",
    brand: "Anker",
    price: 59,
    stock: 10,
    warranty: 18,
    imageUrl: "usb-c-hub",
  },
  {
    name: "Bluetooth Speaker Mini",
    brand: "JBL",
    price: 49,
    stock: 18,
    warranty: 12,
    imageUrl: "bluetooth-speaker",
  },
  {
    name: "JBL Flip 7 Speaker",
    brand: "JBL",
    price: 129,
    stock: 9,
    warranty: 12,
    imageUrl: "bluetooth-speaker",
  },
  {
    name: "Sony WH-1000XM5 Headphones",
    brand: "Sony",
    price: 299,
    stock: 6,
    warranty: 12,
    imageUrl: "headphones",
  },
  {
    name: "Sony WF-1000XM5 Earbuds",
    brand: "Sony",
    price: 249,
    stock: 7,
    warranty: 12,
    imageUrl: "wireless-earbuds",
  },
  {
    name: "Logitech MX Master 3S",
    brand: "Logitech",
    price: 99,
    stock: 12,
    warranty: 12,
    imageUrl: "wireless-mouse",
  },
  {
    name: "Logitech Pebble Mouse 2",
    brand: "Logitech",
    price: 29,
    stock: 20,
    warranty: 12,
    imageUrl: "wireless-mouse",
  },
  {
    name: "Logitech K380 Keyboard",
    brand: "Logitech",
    price: 39,
    stock: 14,
    warranty: 12,
    imageUrl: "wireless-keyboard",
  },
  {
    name: "Mechanical RGB Keyboard",
    brand: "Keychron",
    price: 89,
    stock: 8,
    warranty: 12,
    imageUrl: "mechanical-keyboard",
  },
  {
    name: "Gaming Mouse G502",
    brand: "Logitech",
    price: 69,
    stock: 11,
    warranty: 12,
    imageUrl: "gaming-mouse",
  },
  {
    name: "1080p USB Webcam",
    brand: "Logitech",
    price: 59,
    stock: 10,
    warranty: 12,
    imageUrl: "webcam",
  },
  {
    name: "4K USB Webcam",
    brand: "Anker",
    price: 129,
    stock: 5,
    warranty: 18,
    imageUrl: "webcam",
  },
  {
    name: "Portable SSD 1TB",
    brand: "Samsung",
    price: 109,
    stock: 9,
    warranty: 36,
    imageUrl: "portable-ssd",
  },
  {
    name: "Portable SSD 2TB",
    brand: "SanDisk",
    price: 179,
    stock: 6,
    warranty: 36,
    imageUrl: "portable-ssd",
  },
  {
    name: "MicroSD Card 256GB",
    brand: "SanDisk",
    price: 29,
    stock: 25,
    warranty: 12,
    imageUrl: "memory-card",
  },
  {
    name: "USB Flash Drive 128GB",
    brand: "Kingston",
    price: 15,
    stock: 40,
    warranty: 12,
    imageUrl: "usb-flash-drive",
  },
  {
    name: "Laptop Sleeve 14-inch",
    brand: "Tomtoc",
    price: 25,
    stock: 16,
    warranty: 6,
    imageUrl: "laptop-sleeve",
  },
  {
    name: "Laptop Backpack 15-inch",
    brand: "Targus",
    price: 49,
    stock: 12,
    warranty: 6,
    imageUrl: "laptop-backpack",
  },
  {
    name: "Aluminum Laptop Stand",
    brand: "UGREEN",
    price: 35,
    stock: 14,
    warranty: 12,
    imageUrl: "laptop-stand",
  },
  {
    name: "USB-C Display Cable",
    brand: "Baseus",
    price: 19,
    stock: 28,
    warranty: 12,
    imageUrl: "usb-c-cable",
  },
  {
    name: "Braided USB-C Cable 2m",
    brand: "Anker",
    price: 12,
    stock: 35,
    warranty: 12,
    imageUrl: "usb-c-cable",
  },
  {
    name: "HDMI 2.1 Cable",
    brand: "UGREEN",
    price: 15,
    stock: 22,
    warranty: 12,
    imageUrl: "hdmi-cable",
  },
  {
    name: "Smart Watch Series 10",
    brand: "Apple",
    price: 399,
    stock: 5,
    warranty: 12,
    imageUrl: "smartwatch",
  },
  {
    name: "Galaxy Watch 7",
    brand: "Samsung",
    price: 299,
    stock: 7,
    warranty: 12,
    imageUrl: "smartwatch",
  },
  {
    name: "Wireless Charging Stand",
    brand: "Belkin",
    price: 59,
    stock: 8,
    warranty: 12,
    imageUrl: "wireless-charger",
  },
];


type ProductSpecs = Product['specs'];

function makeSpecs(
  category: Product['category'],
  index: number
): ProductSpecs {
  if (category === 'phones') {
    return {
      display: S('Display', 'អេក្រង់', `${6.1 + (index % 5) * 0.2}" AMOLED`),
      chip: S('Chipset', 'បន្ទះឈីប', 'Octa-core processor'),
      ram: S('Memory', 'អង្គចងចាំ', '8 GB RAM / 256 GB'),
      camera: S('Main camera', 'កាមេរ៉ាមេ', '50 MP'),
      battery: S('Battery', 'ថ្ម', '5000 mAh'),
    };
  }

  if (category === 'laptops') {
    return {
      display: S('Display', 'អេក្រង់', '14-inch IPS'),
      processor: S('Processor', 'ប្រព័ន្ធដំណើរការ', 'Intel Core / Apple Silicon'),
      ram: S('Memory', 'អង្គចងចាំ', '16 GB RAM / 512 GB SSD'),
      graphics: S('Graphics', 'ក្រាហ្វិក', 'Integrated graphics'),
      battery: S('Battery', 'ថ្ម', 'Up to 10 hours'),
    };
  }

  return {
    type: S('Product type', 'ប្រភេទផលិតផល', 'Electronic accessory'),
    compatibility: S('Compatibility', 'ភាពឆបគ្នា', 'USB-C / Bluetooth'),
    connection: S('Connection', 'ការតភ្ជាប់', 'Wireless'),
    warranty: S('Warranty', 'ការធានា', 'Manufacturer warranty'),
  };
}

function makeProducts(
  items: ProductSeed[],
  category: Product["category"],
  prefix: string,
  startIndex: number,
): Product[] {
  return items.map((item: ProductSeed, index: number): Product => {
    const number = startIndex + index + 1;

    return {
      id: `p${String(number).padStart(3, "0")}`,
      sku: `${prefix}-${String(number).padStart(3, "0")}`,
      category,
      nameEn: item.name,
      nameKm: item.name,
      brand: item.brand,
      price: item.price,
      stock: item.stock,
      warrantyMonths: item.warranty,
      imageUrl: item.imageUrl.startsWith("/")
        ? item.imageUrl
        : "/images/products/placeholder.png",
      specs: makeSpecs(category, index),
    };
  });
}

export const PRODUCTS: Product[] = [
  ...makeProducts(phones, "phones", "PH", 0),
  ...makeProducts(laptops, "laptops", "LP", phones.length),
  ...makeProducts(
    accessories,
    "accessories",
    "AC",
    phones.length + laptops.length,
  ),
];

export const productName = (p: Product, lng: string) =>
  lng === "km" ? p.nameKm : p.nameEn;

export const bySku = (q: string) =>
  PRODUCTS.filter((p) =>
    `${p.sku} ${p.nameEn} ${p.nameKm} ${p.brand}`
      .toLowerCase()
      .includes(q.toLowerCase()),
  );

export const PLACEHOLDER_IMAGE = "/images/products/placeholder.png";

export const productImage = (p: Product) =>
  p.imageUrl || PLACEHOLDER_IMAGE;
