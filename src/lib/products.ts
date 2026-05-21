import type { RecommendedProduct } from '@/types';

export const SAMPLE_PRODUCTS: RecommendedProduct[] = [
  {
    id: 'p1',
    name: 'The Gatsby Tuxedo Vest',
    category: 'vest',
    price: 42,
    originalPrice: 65,
    size: 'M',
    color: 'Midnight Black',
    imagePlaceholder: '🥻',
    inStock: true,
  },
  {
    id: 'p2',
    name: 'The Windsor Collar',
    category: 'collar',
    price: 18,
    originalPrice: 28,
    size: 'M',
    color: 'Ivory White',
    imagePlaceholder: '👔',
    inStock: true,
  },
  {
    id: 'p3',
    name: 'The Ascot Bow Tie',
    category: 'bow-tie',
    price: 14,
    originalPrice: 22,
    size: 'One Size',
    color: 'Champagne Gold',
    imagePlaceholder: '🎀',
    inStock: true,
  },
  {
    id: 'p4',
    name: 'Pearl Cuff Set',
    category: 'cuffs',
    price: 16,
    originalPrice: 24,
    size: 'M',
    color: 'Cream White',
    imagePlaceholder: '✨',
    inStock: true,
  },
  {
    id: 'p5',
    name: 'The Black Tie Full Set',
    category: 'full-set',
    price: 58,
    originalPrice: 120,
    size: 'M',
    color: 'Classic Black & White',
    imagePlaceholder: '🎩',
    inStock: true,
  },
];

export function getProductsForSize(size: string): RecommendedProduct[] {
  return SAMPLE_PRODUCTS.map(p => ({ ...p, size: p.size === 'One Size' ? 'One Size' : size }));
}
