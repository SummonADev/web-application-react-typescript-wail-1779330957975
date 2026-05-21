export type DogBreed = {
  id: string;
  name: string;
  sizeCategory: 'toy' | 'small' | 'medium' | 'large' | 'xlarge';
  neckRange: [number, number];
  chestRange: [number, number];
  lengthRange: [number, number];
};

export type UserProfile = {
  id: string;
  email: string;
  name: string;
  dogName: string;
  dogBreed: string;
  dogWeight: string;
  goal: string;
  painPoint: string;
  createdAt: string;
};

export type FitResult = {
  id: string;
  userId: string;
  dogName: string;
  breed: string;
  neckSize: number;
  chestSize: number;
  backLength: number;
  recommendedSize: string;
  recommendedProducts: RecommendedProduct[];
  fitScore: number;
  createdAt: string;
};

export type RecommendedProduct = {
  id: string;
  name: string;
  category: 'vest' | 'collar' | 'cuffs' | 'bow-tie' | 'full-set';
  price: number;
  originalPrice: number;
  size: string;
  color: string;
  imagePlaceholder: string;
  inStock: boolean;
};

export type WaitlistEntry = {
  id: string;
  email: string;
  name: string;
  dogName: string;
  dogBreed: string;
  interestedIn: string;
  createdAt: string;
};

export type SurveyResponse = {
  id: string;
  userId: string;
  currentSolution: string;
  biggestFrustration: string;
  willingToPay: string;
  hearAboutUs: string;
  createdAt: string;
};

export type AnalyticsEvent = {
  event: string;
  timestamp: string;
  data?: Record<string, string>;
};

export type OnboardingStep = 'goal' | 'pain' | 'profile' | 'dog' | 'email';

export type QuizStep = 'breed' | 'measurements' | 'style' | 'results';
