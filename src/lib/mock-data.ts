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
    productCount: 0,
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

// Live Streetwear Tee Drop Catalog — ready for QXYRA drops
export const products: Product[] = [];

export const reviews: Review[] = [];
