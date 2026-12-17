// Sample catalog until the Catalog API (Sprint 3) exists. Replace with API calls via TanStack Query.
export interface Product {
  id: string; sku: string; category: 'phones' | 'laptops' | 'accessories';
  nameEn: string; nameKm: string; brand: string; price: number; stock: number; warrantyMonths: number;
  image?: string;
  specs: Record<string, { en: string; km: string; value: string }>;
}
const S = (en: string, km: string, value: string) => ({ en, km, value });
export const PLACEHOLDER_IMAGE = '/images/products/placeholder.png';
export const productImage = (p: Product) => p.image || PLACEHOLDER_IMAGE;

export const CATEGORIES = [
  { id: 'phones', en: 'Phones', km: 'ទូរស័ព្ទ' },
  { id: 'laptops', en: 'Laptops', km: 'កុំព្យូទ័រយួរដៃ' },
  { id: 'accessories', en: 'Accessories', km: 'គ្រឿងបន្លាស់' },
] as const;

export const PRODUCTS: Product[] = [
  { id: 'p1', sku: 'PH-NOVA-256', category: 'phones', nameEn: 'Nova X5 256GB', nameKm: 'Nova X5 256GB', brand: 'Nova', price: 549, stock: 14, warrantyMonths: 12,
    image: '/images/products/nova_x5.png',
    specs: { display: S('Display', 'អេក្រង់', '6.5" AMOLED, 120 Hz'), chip: S('Chipset', 'ឆ្នាំងដំណើរការ', 'Octa-core 3.0 GHz'), ram: S('Memory', 'អង្គចងចាំ', '8 GB RAM / 256 GB'), camera: S('Main camera', 'កាមេរ៉ាមុខសំខាន់', '50 MP + 12 MP'), battery: S('Battery', 'ថ្ម', '5000 mAh, 67 W') } },
  { id: 'p2', sku: 'PH-ARC-128', category: 'phones', nameEn: 'Arc Lite 128GB', nameKm: 'Arc Lite 128GB', brand: 'Arc', price: 299, stock: 0, warrantyMonths: 12,
    specs: { display: S('Display', 'អេក្រង់', '6.1" LCD, 90 Hz'), chip: S('Chipset', 'ឆ្នាំងដំណើរការ', 'Octa-core 2.4 GHz'), ram: S('Memory', 'អង្គចងចាំ', '6 GB RAM / 128 GB'), camera: S('Main camera', 'កាមេរ៉ាមុខសំខាន់', '48 MP'), battery: S('Battery', 'ថ្ម', '4500 mAh, 33 W') } },
  { id: 'p3', sku: 'LP-FLEX-14', category: 'laptops', nameEn: 'Flex Book 14 i5', nameKm: 'Flex Book 14 i5', brand: 'Flex', price: 749, stock: 6, warrantyMonths: 24,
    specs: { display: S('Display', 'អេក្រង់', '14" IPS, 1920×1200'), chip: S('Processor', 'ឆ្នាំងដំណើរការ', 'Core i5, 12 cores'), ram: S('Memory', 'អង្គចងចាំ', '16 GB RAM / 512 GB SSD'), camera: S('Webcam', 'វេបខាម', '1080p'), battery: S('Battery', 'ថ្ម', '56 Wh, up to 12 h') } },
  { id: 'p4', sku: 'LP-PRO-16', category: 'laptops', nameEn: 'Pro Studio 16 i7', nameKm: 'Pro Studio 16 i7', brand: 'Flex', price: 1299, stock: 3, warrantyMonths: 24,
    specs: { display: S('Display', 'អេក្រង់', '16" OLED, 120 Hz'), chip: S('Processor', 'ឆ្នាំងដំណើរការ', 'Core i7, 14 cores'), ram: S('Memory', 'អង្គចងចាំ', '32 GB RAM / 1 TB SSD'), camera: S('Webcam', 'វេបខាម', '1080p'), battery: S('Battery', 'ថ្ម', '90 Wh, up to 10 h') } },
  { id: 'p5', sku: 'AC-BUDS-01', category: 'accessories', nameEn: 'Pulse Earbuds', nameKm: 'កាស Pulse Earbuds', brand: 'Pulse', price: 39, stock: 40, warrantyMonths: 6,
    specs: { display: S('Type', 'ប្រភេទ', 'True wireless'), battery: S('Battery', 'ថ្ម', '28 h with case'), chip: S('Bluetooth', 'ប៊្លូធូស', '5.3') } },
  { id: 'p6', sku: 'AC-CHG-65', category: 'accessories', nameEn: '65W GaN Charger', nameKm: 'ឆ្នាំងសាក 65W GaN', brand: 'Volt', price: 29, stock: 25, warrantyMonths: 12,
    specs: { display: S('Output', 'ថាមពលចេញ', '65 W USB-C PD'), chip: S('Ports', 'រន្ធ', '2× USB-C, 1× USB-A') } },
];

export const productName = (p: Product, lng: string) => (lng === 'km' ? p.nameKm : p.nameEn);
export const bySku = (q: string) => PRODUCTS.filter(p => (p.sku + p.nameEn + p.nameKm).toLowerCase().includes(q.toLowerCase()));
