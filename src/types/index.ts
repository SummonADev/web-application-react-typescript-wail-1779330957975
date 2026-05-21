export type DogBreed = string;

export type User = {
  id: string;
  name: string;
  email: string;
  dogName: string;
  dogBreed: DogBreed;
  createdAt: string;
};

export type FitResult = {
  id: string;
  userId: string;
  breed: string;
  neckCm: number;
  chestCm: number;
  backCm: number;
  weightKg: number;
  recommendedSize: string;
  recommendedStyle: string;
  matchScore: number;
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

export type SurveyResponse = {
  id: string;
  userId: string;
  currentSolution?: string;
  biggestFrustration?: string;
  willingToPay?: string;
  hearAboutUs?: string;
  createdAt: string;
};

export type AnalyticsEvent = {
  id: string;
  event: string;
  data?: Record<string, unknown>;
  createdAt: string;
};

export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  sizes: string[];
  imageEmoji: string;
  tag?: string;
  popular?: boolean;
};
