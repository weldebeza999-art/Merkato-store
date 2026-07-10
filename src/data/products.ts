import laptopImg from '../assets/labtop.png';
import phoneImg from '../assets/iphone-17.png';
import tabletImg from '../assets/tablet.png';
import headphonesImg from '../assets/head.png';
import smartwatchImg from '../assets/Smart-Watch.png';
import cameraImg from '../assets/camera.png';

export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  categoryIcon: string;
  stall: string;
  description: string;
  highlights: string[];
  stock: number;
}

export const products: Product[] = [
  {
    id: 1,
    name: 'Aster 14 Laptop',
    price: 1000,
    image: laptopImg,
    category: 'Computers',
    categoryIcon: '/images/laptop.svg',
    stall: 'Row 4, Electronics Row',
    description:
      'A slim 14-inch workhorse for the daily hustle between the office and the coffee stalls of Merkato — fast enough for spreadsheets, light enough for a shoulder bag.',
    highlights: ['14" 1080p display', 'All-day battery', '512GB storage', '1-year vendor warranty'],
    stock: 8,
  },
  {
    id: 2,
    name: 'Nova X Phone',
    price: 500,
    image: phoneImg,
    category: 'Phones',
    categoryIcon: '/images/phone.svg',
    stall: 'Row 1, Phone Alley',
    description:
      'A dependable everyday phone with a bright display and a camera good enough to photograph every corner of the market for your story.',
    highlights: ['6.4" OLED display', 'Dual rear camera', '128GB storage', 'Dual SIM'],
    stock: 15,
  },
  {
    id: 3,
    name: 'Slate Tablet',
    price: 300,
    image: tabletImg,
    category: 'Tablets',
    categoryIcon: '/images/tablet.svg',
    stall: 'Row 4, Electronics Row',
    description:
      'A light, wide-screen tablet built for reading, sketching, and streaming — the perfect companion for a slow afternoon.',
    highlights: ['10.5" display', 'Stylus supported', '64GB storage', 'Front & rear camera'],
    stock: 11,
  },
  {
    id: 4,
    name: 'Echo Fold Headphones',
    price: 150,
    image: headphonesImg,
    category: 'Audio',
    categoryIcon: '/images/headphones.svg',
    stall: 'Row 2, Sound Corner',
    description:
      'Foldable over-ear headphones tuned for the walk through a busy market — enough noise isolation to hear your own thoughts.',
    highlights: ['Active noise cancelling', '30-hour battery', 'Foldable design', 'Padded carry case'],
    stock: 22,
  },
  {
    id: 5,
    name: 'Orbit Smart Watch',
    price: 200,
    image: smartwatchImg,
    category: 'Wearables',
    categoryIcon: '/images/smartwatch.svg',
    stall: 'Row 3, Wearables Nook',
    description:
      'Track your steps between stalls, your heart rate while haggling, and the time you spent finding the perfect gift.',
    highlights: ['Heart-rate & sleep tracking', '7-day battery', 'Water resistant', 'Notifications on wrist'],
    stock: 17,
  },
  {
    id: 6,
    name: 'Frame One Camera',
    price: 800,
    image: cameraImg,
    category: 'Cameras',
    categoryIcon: '/images/camera.svg',
    stall: 'Row 5, Lens & Frame',
    description:
      'A compact mirrorless camera with a fast lens, built to catch the colour of the textile stalls and the motion of the crowd.',
    highlights: ['24MP sensor', 'Interchangeable lens mount', '4K video', 'In-body stabilisation'],
    stock: 6,
  },
];

export const categories = Array.from(
  new Map(products.map((p) => [p.category, { name: p.category, icon: p.categoryIcon }])).values()
);

export function getProductById(id: number): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getRelatedProducts(product: Product, limit = 3): Product[] {
  return products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, limit);
}
