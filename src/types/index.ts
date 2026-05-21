export type User = {
  id: string;
  name: string;
  email: string;
  dogName?: string;
  dogBreed?: string;
  createdAt: string;
};

export type WaitlistEntry = {
  id: string;
  email: string;
  name: string;
  dogName?: string;
  dogBreed?: string;
  interestedIn?: string;
  createdAt: string;
};

export type FitResult = {
  id: string;
  userId: string;
  size: string;
  neckIn: number;
  chestIn: number;
  backIn: number;
  weightLbs?: number;
  breed?: string;
  recommendedStyle?: string;
  occasion?: string;
  fitScore: number;
  createdAt: string;
};

export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  sizes: string[];
  emoji: string;
  category: string;
};
