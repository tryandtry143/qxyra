import { Product, Category, Review } from '@/types';

export const categories: Category[] = [
  {
    id: 'boxy-tees',
    name: 'Boxy Fit Tees',
    slug: 'boxy-tees',
    description:
      'Architectural drop-shoulder boxy silhouettes engineered with thick 2.8cm ribbed collars and structured drape.',
    image: '/images/tees_hero_boxy.jpg',
    productCount: 0,
    children: [
      {
        id: 'essential-boxy',
        name: 'Essential Boxy',
        slug: 'essential-boxy',
        parentId: 'boxy-tees',
        image: '/images/tees_hero_boxy.jpg',
      },
      {
        id: 'cropped-boxy',
        name: 'Cropped Boxy',
        slug: 'cropped-boxy',
        parentId: 'boxy-tees',
        image: '/images/tees_atelier_fit.jpg',
      },
    ],
  },
  {
    id: 'heavyweight',
    name: '300gsm+ Heavyweight',
    slug: 'heavyweight',
    description:
      'Dense 280–340gsm combed loopwheel organic cotton jersey knitted for substantial hand-feel and durability.',
    image: '/images/tees_heavyweight_stack.jpg',
    productCount: 0,
    children: [
      {
        id: '300gsm-core',
        name: '300gsm Signature Core',
        slug: '300gsm-core',
        parentId: 'heavyweight',
        image: '/images/tees_heavyweight_stack.jpg',
      },
      {
        id: '340gsm-archival',
        name: '340gsm Archival Knit',
        slug: '340gsm-archival',
        parentId: 'heavyweight',
        image: '/images/tees_atelier_fit.jpg',
      },
    ],
  },
  {
    id: 'acid-wash',
    name: 'Acid & Vintage Wash',
    slug: 'acid-wash',
    description:
      'Garment-dyed mineral charcoal & enzyme-washed vintage finishes with twin-needle yoke detailing.',
    image: '/images/tees_acid_wash.jpg',
    productCount: 0,
    children: [
      {
        id: 'mineral-wash',
        name: 'Mineral Enzyme Wash',
        slug: 'mineral-wash',
        parentId: 'acid-wash',
        image: '/images/tees_acid_wash.jpg',
      },
      {
        id: 'sun-faded',
        name: 'Sun-Faded Slate',
        slug: 'sun-faded',
        parentId: 'acid-wash',
        image: '/images/tees_heavyweight_stack.jpg',
      },
    ],
  },
  {
    id: 'graphic',
    name: 'Graphic Editions',
    slug: 'graphic',
    description:
      'Limited release 3D puff-print, tonal studio embroidery, and archival graphic streetwear tees.',
    image: '/images/tees_atelier_fit.jpg',
    productCount: 1,
    children: [
      {
        id: 'puff-print',
        name: '3D Puff Print',
        slug: 'puff-print',
        parentId: 'graphic',
        image: '/images/tees_atelier_fit.jpg',
      },
      {
        id: 'tonal-embroidery',
        name: 'Tonal Embroidery',
        slug: 'tonal-embroidery',
        parentId: 'graphic',
        image: '/images/tees_hero_boxy.jpg',
      },
    ],
  },
];

// Live Streetwear Tee Drop Catalog
export const products: Product[] = [
  {
    id: 'ronin-samurai-graphic-oversized-tee',
    name: 'Ronin Samurai Graphic - Oversized T-Shirt',
    slug: 'ronin-samurai-graphic-oversized-t-shirt',
    brand: 'QXYRA',
    warranty: '7-Day Size Exchange',
    seoTitle:
      'Ronin Samurai Graphic Oversized T-Shirt Sri Lanka (Rs. 2,950) | 220GSM',
    seoDescription:
      'Buy the Ronin Samurai Graphic Oversized T-Shirt in Pure White for Rs. 2,950 in Sri Lanka. 220GSM 65/35 cotton-poly crew neck tee with Oni Vengeance back print. Sizes M, L, XL. Islandwide COD.',
    seoKeywords: [
      'Ronin Samurai oversized t-shirt Sri Lanka',
      'Ronin Samurai graphic t-shirt',
      'Oni Vengeance oversized tee Sri Lanka',
      'oversized t-shirt Sri Lanka',
      'oversized t-shirt price in Sri Lanka',
      'white oversized t-shirt Colombo',
      '220gsm oversized tee Sri Lanka',
      'Japanese samurai graphic t-shirt Sri Lanka',
      'streetwear t-shirt Sri Lanka cash on delivery',
      'back print oversized t-shirt Sri Lanka',
      'unisex oversized crew neck tee Rs 2950',
      'QXYRA streetwear Sri Lanka',
    ],
    description:
      'Elevate your everyday rotation with the Ronin Samurai Graphic Oversized T-Shirt in Pure White. Featuring a crisp, minimalist "RONIN" chest print on the front and a high-impact Japanese Oni Samurai "ONI Vengeance" (鬼の復讐) crimson-and-charcoal artwork with sakura blossoms on the back, this drop-shoulder streetwear tee is cut for relaxed modern drape. Crafted from a breathable 220GSM premium 65/35 cotton-polyester blend with a structured crew neck and clean size-label finish (no scratchy printed neck labels), it delivers lasting shape retention and all-day comfort in Sri Lankan weather. Available in sizes M, L, and XL for Rs. 2,950 with Islandwide Cash on Delivery and a 7-day size exchange.',
    basePrice: 8.93,
    lkrPrice: 2950,
    categoryId: 'graphic',
    gender: 'Unisex',
    rating: 0,
    totalSold: 0,
    isActive: true,
    isFeatured: true,
    specsHighlights: [
      '220GSM Cotton Blend',
      'Oversized Fit',
      'Crew Neck',
      '65/35 Cotton-Poly',
      'Front & Back Print',
      'Islandwide COD',
    ],
    technicalSpecs: [
      { label: 'Product Type', value: 'Oversized Tee - 220GSM' },
      { label: 'GSM', value: '220 GSM' },
      { label: 'Fit', value: 'Oversized (Unisex Drop-Shoulder)' },
      { label: 'Neck Type', value: 'Crew Neck' },
      { label: 'Fabric', value: 'Premium Cotton Blends' },
      { label: 'Composition', value: '65% Cotton / 35% Polyester' },
      { label: 'Color Variant', value: 'Pure White' },
      { label: 'Artwork', value: 'Front "RONIN" Chest Print · Back "ONI Vengeance" Samurai Graphic' },
      { label: 'Accessories', value: 'Size Label' },
      { label: 'Printed Labels', value: 'None' },
      { label: 'Available Sizes', value: 'M, L, XL' },
    ],
    colorOptions: [
      {
        name: 'Pure White',
        hex: '#FFFFFF',
        image: '/images/products/ronin-samurai-oversized-tee-back.jpg',
      },
    ],
    images: [
      {
        id: 'ronin-samurai-img-1',
        productId: 'ronin-samurai-graphic-oversized-tee',
        url: '/images/products/ronin-samurai-oversized-tee-back.jpg',
        alt: 'Ronin Samurai Graphic Oversized T-Shirt in Pure White — back Oni Vengeance Japanese samurai artwork',
        isPrimary: true,
        sortOrder: 0,
      },
      {
        id: 'ronin-samurai-img-2',
        productId: 'ronin-samurai-graphic-oversized-tee',
        url: '/images/products/ronin-samurai-oversized-tee-front.jpg',
        alt: 'Ronin Samurai Graphic Oversized T-Shirt in Pure White — front RONIN minimalist chest print',
        isPrimary: false,
        sortOrder: 1,
      },
    ],
    variants: [
      {
        id: 'ronin-samurai-white-m',
        productId: 'ronin-samurai-graphic-oversized-tee',
        color: 'Pure White',
        size: 'M',
        price: 8.93,
        lkrPrice: 2950,
        stock: 20,
        sku: 'QXYRA-RSG-WHT-M',
      },
      {
        id: 'ronin-samurai-white-l',
        productId: 'ronin-samurai-graphic-oversized-tee',
        color: 'Pure White',
        size: 'L',
        price: 8.93,
        lkrPrice: 2950,
        stock: 20,
        sku: 'QXYRA-RSG-WHT-L',
      },
      {
        id: 'ronin-samurai-white-xl',
        productId: 'ronin-samurai-graphic-oversized-tee',
        color: 'Pure White',
        size: 'XL',
        price: 8.93,
        lkrPrice: 2950,
        stock: 20,
        sku: 'QXYRA-RSG-WHT-XL',
      },
    ],
    createdAt: '2026-12-16T14:15:00.000Z',
    updatedAt: '2026-12-16T14:15:00.000Z',
  },
];

export const reviews: Review[] = [];
