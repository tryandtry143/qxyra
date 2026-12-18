export const BRAND_NAME = 'QXYRA';
export const BRAND_FULL_NAME = 'QXYRA — Heavyweight Luxury Streetwear & Boxy Tees';
export const BRAND_TAGLINE = 'Heavyweight Boxy Tees & Streetwear';
export const BRAND_DESCRIPTION =
  'QXYRA engineers architectural 280–340gsm combed-cotton boxy oversized tees, vintage acid-wash silhouettes, and limited graphic drops built for quiet street luxury.';

export const CURRENCY_SYMBOL = '$';
export const CURRENCY_LKR_SYMBOL = 'Rs.';
export const ISLANDWIDE_DELIVERY_LKR = 550;
export const FREE_SHIPPING_THRESHOLD = 150;
export const ITEMS_PER_PAGE = 12;

export const CATEGORIES = [
  {
    id: 'boxy-tees',
    name: 'Boxy Fit Tees',
    slug: 'boxy-tees',
    description:
      'Signature dropped-shoulder boxy silhouettes engineered with structured 2.8cm high-rib crew collars.',
    image: '/images/tees_hero_boxy.jpg',
    subcategories: [
      { id: 'essential-boxy', name: 'Essential Boxy', slug: 'essential-boxy' },
      { id: 'cropped-boxy', name: 'Cropped Architectural Boxy', slug: 'cropped-boxy' },
    ],
  },
  {
    id: 'heavyweight',
    name: '300gsm+ Heavyweight',
    slug: 'heavyweight',
    description:
      'Dense double-carded loopwheel organic cotton jersey with zero transparency and sculptural drape.',
    image: '/images/tees_heavyweight_stack.jpg',
    subcategories: [
      { id: '300gsm-core', name: '300gsm Signature Core', slug: '300gsm-core' },
      { id: '340gsm-archival', name: '340gsm Archival Knit', slug: '340gsm-archival' },
    ],
  },
  {
    id: 'acid-wash',
    name: 'Acid & Vintage Wash',
    slug: 'acid-wash',
    description:
      'Enzyme-washed & sun-faded mineral charcoal palettes finished with tonal twin-needle yoke stitching.',
    image: '/images/tees_acid_wash.jpg',
    subcategories: [
      { id: 'mineral-wash', name: 'Mineral Enzyme Wash', slug: 'mineral-wash' },
      { id: 'sun-faded', name: 'Sun-Faded Charcoal', slug: 'sun-faded' },
    ],
  },
  {
    id: 'graphic',
    name: 'Graphic Editions',
    slug: 'graphic',
    description:
      'Numbered puff-print, tonal embroidery, and crackle-ink collector streetwear editions.',
    image: '/images/tees_atelier_fit.jpg',
    subcategories: [
      { id: 'puff-print', name: '3D Puff Print', slug: 'puff-print' },
      { id: 'tonal-embroidery', name: 'Tonal Embroidery', slug: 'tonal-embroidery' },
    ],
  },
];

export interface NavChildItem {
  name: string;
  href: string;
  description?: string;
  badge?: string;
}

export interface NavItem {
  name: string;
  href: string;
  badge?: string;
  children?: NavChildItem[];
}

export const NAV_LINKS: NavItem[] = [
  { name: 'Home', href: '/' },
  {
    name: 'Boxy Tees',
    href: '/tees',
    badge: 'DROP 01',
    children: [
      {
        name: 'Signature Boxy Fit',
        href: '/tees?fit=boxy-tees',
        description: 'Architectural drop-shoulder cuts with 2.8cm ribbed collar',
      },
      {
        name: '300gsm+ Heavyweight',
        href: '/tees?fit=heavyweight',
        description: 'Dense combed cotton jersey with structured luxury drape',
      },
      {
        name: 'Acid & Vintage Wash',
        href: '/tees?fit=acid-wash',
        description: 'Garment-dyed charcoal & mineral enzyme washes',
      },
      {
        name: 'Graphic Editions',
        href: '/tees?fit=graphic',
        description: 'Limited puff-print & tonal embroidered drops',
        badge: 'LIMITED',
      },
    ],
  },
  { name: 'Fit & GSM Studio', href: '/#fit-studio', badge: 'ATELIER' },
  { name: 'All Drops', href: '/store' },
  { name: 'About', href: '/about' },
];

export const FOOTER_LINKS = [
  {
    title: 'Silhouettes',
    links: [
      { name: 'Signature Boxy Tees', href: '/tees?fit=boxy-tees' },
      { name: '300gsm+ Heavyweight', href: '/tees?fit=heavyweight' },
      { name: 'Acid & Vintage Wash', href: '/tees?fit=acid-wash' },
      { name: 'Graphic Editions', href: '/tees?fit=graphic' },
      { name: 'All Streetwear Drops', href: '/store' },
    ],
  },
  {
    title: 'The Atelier',
    links: [
      { name: 'GSM & Fit Studio', href: '/#fit-studio' },
      { name: 'Size & Measurement Guide', href: '/#fit-studio' },
      { name: 'About QXYRA', href: '/about' },
      { name: 'Search Drops', href: '/search' },
    ],
  },
  {
    title: 'Client Service',
    links: [
      { name: 'Track Order', href: '/account/orders' },
      { name: 'Islandwide Delivery', href: '/shipping' },
      { name: '7-Day Size Exchange', href: '/returns' },
      { name: 'Contact Concierge', href: '/contact' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { name: 'Privacy Policy', href: '/privacy' },
      { name: 'Terms & Conditions', href: '/terms' },
    ],
  },
];

export const WHATSAPP_NUMBER = '94743031990';
export const WHATSAPP_DISPLAY_NUMBER = '+94 74 303 1990';
export const HOTLINE_PHONE = '+94 74 303 1990';
export const SUPPORT_EMAIL = 'concierge@qxyra.com';
export const STORE_ADDRESS = 'QXYRA Streetwear Atelier, 42 Ward Place, Colombo 00700, Sri Lanka';
export const STORE_HOURS = 'Monday – Saturday: 10:00 AM – 8:00 PM | Sunday: By Appointment';
export const STORE_MAP_EMBED_URL =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.798511757662!2d79.861243!3d6.914677!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae2596d3cb8a60f%3A0x604c8786e180c39a!2sWard%20Place%2C%20Colombo!5e0!3m2!1sen!2slk!4v1710000000000!5m2!1sen!2slk';
export const STORE_MAP_DIRECTIONS_URL = 'https://maps.google.com/?q=Ward+Place,+Colombo+07,+Sri+Lanka';

export const SOCIAL_LINKS = [
  { name: 'Instagram', href: 'https://instagram.com/qxyra' },
  { name: 'TikTok', href: 'https://tiktok.com/@qxyra' },
  { name: 'Facebook', href: 'https://facebook.com/qxyra' },
];
