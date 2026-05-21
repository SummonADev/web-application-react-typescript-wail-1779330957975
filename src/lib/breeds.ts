import type { DogBreed } from '@/types';

export const BREEDS: DogBreed[] = [
  { id: 'chihuahua', name: 'Chihuahua', sizeCategory: 'toy', neckRange: [16, 22], chestRange: [28, 36], lengthRange: [18, 25] },
  { id: 'yorkshire', name: 'Yorkshire Terrier', sizeCategory: 'toy', neckRange: [18, 24], chestRange: [30, 38], lengthRange: [20, 27] },
  { id: 'pomeranian', name: 'Pomeranian', sizeCategory: 'toy', neckRange: [18, 25], chestRange: [30, 40], lengthRange: [20, 28] },
  { id: 'maltese', name: 'Maltese', sizeCategory: 'toy', neckRange: [18, 24], chestRange: [28, 36], lengthRange: [20, 27] },
  { id: 'shih-tzu', name: 'Shih Tzu', sizeCategory: 'small', neckRange: [22, 30], chestRange: [36, 48], lengthRange: [22, 30] },
  { id: 'dachshund', name: 'Dachshund', sizeCategory: 'small', neckRange: [24, 32], chestRange: [38, 50], lengthRange: [28, 40] },
  { id: 'french-bulldog', name: 'French Bulldog', sizeCategory: 'small', neckRange: [28, 38], chestRange: [48, 62], lengthRange: [22, 30] },
  { id: 'boston-terrier', name: 'Boston Terrier', sizeCategory: 'small', neckRange: [26, 35], chestRange: [44, 58], lengthRange: [25, 34] },
  { id: 'beagle', name: 'Beagle', sizeCategory: 'medium', neckRange: [30, 40], chestRange: [50, 65], lengthRange: [32, 42] },
  { id: 'corgi', name: 'Welsh Corgi', sizeCategory: 'medium', neckRange: [30, 40], chestRange: [52, 68], lengthRange: [30, 42] },
  { id: 'cocker-spaniel', name: 'Cocker Spaniel', sizeCategory: 'medium', neckRange: [30, 40], chestRange: [50, 65], lengthRange: [32, 44] },
  { id: 'poodle-mini', name: 'Miniature Poodle', sizeCategory: 'medium', neckRange: [28, 36], chestRange: [46, 60], lengthRange: [30, 40] },
  { id: 'bulldog', name: 'English Bulldog', sizeCategory: 'medium', neckRange: [38, 50], chestRange: [60, 80], lengthRange: [28, 38] },
  { id: 'border-collie', name: 'Border Collie', sizeCategory: 'large', neckRange: [36, 46], chestRange: [58, 76], lengthRange: [40, 54] },
  { id: 'labrador', name: 'Labrador Retriever', sizeCategory: 'large', neckRange: [40, 54], chestRange: [66, 86], lengthRange: [46, 62] },
  { id: 'golden-retriever', name: 'Golden Retriever', sizeCategory: 'large', neckRange: [40, 54], chestRange: [66, 86], lengthRange: [46, 62] },
  { id: 'german-shepherd', name: 'German Shepherd', sizeCategory: 'large', neckRange: [42, 56], chestRange: [68, 88], lengthRange: [48, 65] },
  { id: 'standard-poodle', name: 'Standard Poodle', sizeCategory: 'large', neckRange: [38, 50], chestRange: [60, 80], lengthRange: [46, 62] },
  { id: 'great-dane', name: 'Great Dane', sizeCategory: 'xlarge', neckRange: [50, 68], chestRange: [80, 104], lengthRange: [60, 82] },
  { id: 'rottweiler', name: 'Rottweiler', sizeCategory: 'xlarge', neckRange: [48, 64], chestRange: [78, 102], lengthRange: [54, 74] },
];

export function getBreedById(id: string): DogBreed | undefined {
  return BREEDS.find(b => b.id === id);
}

export function calculateFitScore(
  neckSize: number,
  chestSize: number,
  backLength: number,
  breed: DogBreed
): number {
  const neckScore = neckSize >= breed.neckRange[0] && neckSize <= breed.neckRange[1] ? 100 :
    Math.max(0, 100 - Math.abs(neckSize - (breed.neckRange[0] + breed.neckRange[1]) / 2) * 3);
  const chestScore = chestSize >= breed.chestRange[0] && chestSize <= breed.chestRange[1] ? 100 :
    Math.max(0, 100 - Math.abs(chestSize - (breed.chestRange[0] + breed.chestRange[1]) / 2) * 2);
  const lengthScore = backLength >= breed.lengthRange[0] && backLength <= breed.lengthRange[1] ? 100 :
    Math.max(0, 100 - Math.abs(backLength - (breed.lengthRange[0] + breed.lengthRange[1]) / 2) * 2.5);
  return Math.round((neckScore + chestScore + lengthScore) / 3);
}

export function getRecommendedSize(chestSize: number): string {
  if (chestSize < 36) return 'XS';
  if (chestSize < 50) return 'S';
  if (chestSize < 65) return 'M';
  if (chestSize < 82) return 'L';
  if (chestSize < 100) return 'XL';
  return 'XXL';
}
