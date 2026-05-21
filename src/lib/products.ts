import type { RecommendedProduct } from '@/types';

export const PRODUCTS: RecommendedProduct[] = [
  {
    id: 'tuxedo-vest-classic',
    name: 'Classic Tuxedo Vest',
    description: 'Timeless black & white tuxedo vest with satin lapels. Perfect for weddings and galas.',
    price: 4900,
    imageEmoji: '🎩',
    category: 'Vests',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    badge: 'Best Seller',
  },
  {
    id: 'bow-tie-classic',
    name: 'Classic Black Bow Tie',
    description: 'Adjustable pre-tied bow tie in premium satin. Clips onto any collar.',
    price: 1800,
    imageEmoji: '🎀',
    category: 'Bow Ties',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
  },
  {
    id: 'bow-tie-floral',
    name: 'Floral Bow Tie',
    description: 'Playful floral pattern bow tie for the fashion-forward pup.',
    price: 1900,
    imageEmoji: '🌸',
    category: 'Bow Ties',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    badge: 'New',
  },
  {
    id: 'full-tuxedo-set',
    name: 'Full Tuxedo Set',
    description: 'Complete formal look: vest, bow tie, and pocket square. Guaranteed fit or free exchange.',
    price: 7900,
    imageEmoji: '🤵',
    category: 'Sets',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    badge: 'Best Value',
  },
  {
    id: 'collar-premium',
    name: 'Premium Leather Collar',
    description: 'Hand-stitched Italian leather collar with gold-tone hardware.',
    price: 3400,
    imageEmoji: '📿',
    category: 'Collars',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
  },
  {
    id: 'holiday-bundle',
    name: 'Holiday Bundle',
    description: 'Tuxedo vest + 2 seasonal bow ties + gift box. Perfect for the holidays.',
    price: 8900,
    imageEmoji: '🎄',
    category: 'Bundles',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    badge: 'Limited',
  },
];

export function getProductById(id: string): RecommendedProduct | undefined {
  return PRODUCTS.find(p => p.id === id);
}

export function getProductsByCategory(category: string): RecommendedProduct[] {
  return PRODUCTS.filter(p => p.category === category);
}
