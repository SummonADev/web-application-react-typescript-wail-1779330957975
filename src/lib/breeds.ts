import type { DogBreed } from '@/types';

export const BREEDS: DogBreed[] = [
  { id: 'golden-retriever', name: 'Golden Retriever', size: 'lg', popularityRank: 1 },
  { id: 'french-bulldog', name: 'French Bulldog', size: 'sm', popularityRank: 2 },
  { id: 'labrador', name: 'Labrador Retriever', size: 'lg', popularityRank: 3 },
  { id: 'german-shepherd', name: 'German Shepherd', size: 'lg', popularityRank: 4 },
  { id: 'poodle-standard', name: 'Standard Poodle', size: 'lg', popularityRank: 5 },
  { id: 'poodle-toy', name: 'Toy Poodle', size: 'xs', popularityRank: 6 },
  { id: 'beagle', name: 'Beagle', size: 'sm', popularityRank: 7 },
  { id: 'rottweiler', name: 'Rottweiler', size: 'xl', popularityRank: 8 },
  { id: 'yorkshire-terrier', name: 'Yorkshire Terrier', size: 'xs', popularityRank: 9 },
  { id: 'dachshund', name: 'Dachshund', size: 'sm', popularityRank: 10 },
  { id: 'boxer', name: 'Boxer', size: 'lg', popularityRank: 11 },
  { id: 'shih-tzu', name: 'Shih Tzu', size: 'xs', popularityRank: 12 },
  { id: 'doberman', name: 'Doberman', size: 'xl', popularityRank: 13 },
  { id: 'australian-shepherd', name: 'Australian Shepherd', size: 'md', popularityRank: 14 },
  { id: 'cavalier', name: 'Cavalier King Charles Spaniel', size: 'sm', popularityRank: 15 },
  { id: 'border-collie', name: 'Border Collie', size: 'md', popularityRank: 16 },
  { id: 'cocker-spaniel', name: 'Cocker Spaniel', size: 'sm', popularityRank: 17 },
  { id: 'great-dane', name: 'Great Dane', size: 'xl', popularityRank: 18 },
  { id: 'husky', name: 'Siberian Husky', size: 'md', popularityRank: 19 },
  { id: 'maltese', name: 'Maltese', size: 'xs', popularityRank: 20 },
  { id: 'mixed', name: 'Mixed Breed', size: 'md', popularityRank: 99 },
  { id: 'other', name: 'Other', size: 'md', popularityRank: 100 },
];

export function getBreedById(id: string): DogBreed | undefined {
  return BREEDS.find(b => b.id === id);
}

export function getBreedsBySize(size: DogBreed['size']): DogBreed[] {
  return BREEDS.filter(b => b.size === size);
}
