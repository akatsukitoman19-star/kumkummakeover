import { MEDIA_ASSETS } from './media';

export const BUSINESS_INFO = {
  name: 'Kumkum Make Over',
  tagline: 'Luxury Bridal & Occasion Makeup Artistry',
  location: 'Lucknow, Uttar Pradesh',
  serviceArea: 'Lucknow and nearby areas',
  phoneDisplay: '+91 96707 53526',
  phoneHref: 'tel:+919670753526',
  whatsappNumber: '919670753526',
  whatsappHref: 'https://wa.me/919670753526',
  instagramHandle: '@kumkum_make_over',
  instagramHref: 'https://www.instagram.com/kumkummakeover__/',
} as const;

export interface NavItem {
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Our Work', href: '#portfolio' },
  { label: 'Contact', href: '#contact' },
];

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  iconKey: 'crown' | 'gem' | 'sparkles' | 'moon' | 'feather' | 'palette';
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'bridal',
    number: '01',
    title: 'Bridal Makeup',
    description:
      'Timeless, long-wear bridal artistry tailored to complement your outfit, jewellery, and lighting.',
    iconKey: 'crown',
  },
  {
    id: 'engagement',
    number: '02',
    title: 'Engagement Makeup',
    description:
      'Luminous, camera-ready elegance designed for your ring ceremony and intimate celebrations.',
    iconKey: 'gem',
  },
  {
    id: 'party',
    number: '03',
    title: 'Party Makeup',
    description:
      'Polished, balanced glamour for wedding guests, sangeet evenings, and festive gatherings.',
    iconKey: 'sparkles',
  },
  {
    id: 'reception',
    number: '04',
    title: 'Reception Look',
    description:
      'Sophisticated evening definition with rich eyes, sculpted radiance, and effortless poise.',
    iconKey: 'moon',
  },
  {
    id: 'hairstyling',
    number: '05',
    title: 'Hairstyling',
    description:
      'Classic bridal buns, fresh floral styling, textured waves, and secure dupatta setting.',
    iconKey: 'feather',
  },
  {
    id: 'all-types',
    number: '06',
    title: 'All Types of Makeup',
    description:
      'Customised looks for Haldi, Mehendi, pre-wedding shoots, and every special occasion.',
    iconKey: 'palette',
  },
];

export type PortfolioCategory =
  | 'All'
  | 'Bridal'
  | 'Haldi'
  | 'Party'
  | 'Reception'
  | 'Soft Glam'
  | 'Hairstyling';

export interface PortfolioItem {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All'>;
  subtitle: string;
  image: string;
  alt: string;
  serviceMatch: string;
}

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'All',
  'Bridal',
  'Haldi',
  'Party',
  'Reception',
  'Soft Glam',
  'Hairstyling',
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'royal-bridal',
    title: 'Classic Royal Bridal',
    category: 'Bridal',
    subtitle: 'Gold shimmer eyes · Velvet crimson lip',
    image: MEDIA_ASSETS.bridalKundan,
    alt: 'Bridal makeup look with antique gold eyeshadow, winged liner, kundan maang tikka, and nath',
    serviceMatch: 'Bridal Makeup',
  },
  {
    id: 'haldi-sunlit',
    title: 'Haldi Ceremony Radiance',
    category: 'Haldi',
    subtitle: 'Dewy sunlit finish · Fresh floral accents',
    image: MEDIA_ASSETS.haldiRadiance,
    alt: 'Haldi ceremony makeup look with luminous hydrated skin and marigold floral jewellery',
    serviceMatch: 'All Types of Makeup',
  },
  {
    id: 'evening-reception',
    title: 'Evening Reception Glam',
    category: 'Reception',
    subtitle: 'Bronze cut-crease · Satin mauve lip',
    image: MEDIA_ASSETS.receptionGlam,
    alt: 'Evening reception makeup look with soft bronze eyes, sculpted glow, and Hollywood waves',
    serviceMatch: 'Reception Look',
  },
  {
    id: 'signature-bridal-editorial',
    title: 'Soft Glam Bridal Portrait',
    category: 'Soft Glam',
    subtitle: 'Luminous skin · Defined elegance',
    image: MEDIA_ASSETS.heroBridal,
    alt: 'Indian bridal soft-glam editorial portrait in crimson lehenga and traditional kundan jewellery',
    serviceMatch: 'Bridal Makeup',
  },
  {
    id: 'floral-bridal-bun',
    title: 'Jasmine & Gold Chignon',
    category: 'Hairstyling',
    subtitle: 'Textured low bun · Fresh gajra',
    image: MEDIA_ASSETS.bridalHairstyling,
    alt: 'Intricate bridal low bun hairstyling adorned with fresh white jasmine gajra and gold hairpins',
    serviceMatch: 'Hairstyling',
  },
  {
    id: 'sangeet-party-glam',
    title: 'Cocktail & Party Glamour',
    category: 'Party',
    subtitle: 'Warm metallic glow · Sculpted waves',
    image: MEDIA_ASSETS.receptionGlam,
    alt: 'Party makeup look with warm golden eye definition and soft waves hairstyling',
    serviceMatch: 'Party Makeup',
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    number: '01',
    title: 'Professional Makeup Artistry',
    description:
      'Refined blending, skin-first preparation, and lasting finishes crafted for photography and real life.',
  },
  {
    number: '02',
    title: 'Looks for Every Special Occasion',
    description:
      'From morning Haldi radiance to grand wedding receptions, every ceremony receives its own distinct mood.',
  },
  {
    number: '03',
    title: 'Personalised Beauty Approach',
    description:
      'Shades, textures, and detailing chosen around your skin tone, natural features, and personal comfort.',
  },
  {
    number: '04',
    title: 'Home Service Available',
    description:
      'Relaxed on-location makeup and hairstyling across Lucknow and nearby areas on your special day.',
  },
] as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
