export type WaitlistEntry = {
  id: string;
  email: string;
  name: string;
  dogName: string;
  dogBreed: string;
  interestedIn: string;
  createdAt: string;
};

export type SurveyEntry = {
  id: string;
  userId: string;
  currentSolution: string;
  biggestFrustration: string;
  willingToPay: string;
  hearAboutUs: string;
  createdAt: string;
};

export type FitResult = {
  id: string;
  userId: string;
  dogName: string;
  breed: string;
  measurements: Record<string, number>;
  recommendedSize: string;
  products: string[];
  createdAt: string;
};

export type UserProfile = {
  id: string;
  name: string;
  email: string;
  dogName: string;
  dogBreed: string;
  onboarded: boolean;
  createdAt: string;
};

export type OnboardingStep = 'welcome' | 'dog-info' | 'owner-info' | 'complete';

export type DogBreed = {
  id: string;
  name: string;
  size: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  popularityRank: number;
};

export type RecommendedProduct = {
  id: string;
  name: string;
  description: string;
  price: number;
  imageEmoji: string;
  category: string;
  sizes: string[];
  badge?: string;
};
