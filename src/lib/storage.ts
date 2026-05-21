import type { UserProfile, FitResult, WaitlistEntry, SurveyResponse, AnalyticsEvent } from '@/types';

const KEYS = {
  USER: 'dd_user',
  FIT_RESULTS: 'dd_fit_results',
  WAITLIST: 'dd_waitlist',
  SURVEYS: 'dd_surveys',
  ANALYTICS: 'dd_analytics',
  ONBOARDED: 'dd_onboarded',
};

function getItem<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

function setItem<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore
  }
}

export const storage = {
  getUser: (): UserProfile | null => getItem<UserProfile>(KEYS.USER),
  setUser: (user: UserProfile): void => setItem(KEYS.USER, user),
  clearUser: (): void => localStorage.removeItem(KEYS.USER),

  getFitResults: (): FitResult[] => getItem<FitResult[]>(KEYS.FIT_RESULTS) ?? [],
  addFitResult: (result: FitResult): void => {
    const existing = getItem<FitResult[]>(KEYS.FIT_RESULTS) ?? [];
    setItem(KEYS.FIT_RESULTS, [result, ...existing]);
  },

  getWaitlist: (): WaitlistEntry[] => getItem<WaitlistEntry[]>(KEYS.WAITLIST) ?? [],
  addWaitlistEntry: (entry: WaitlistEntry): void => {
    const existing = getItem<WaitlistEntry[]>(KEYS.WAITLIST) ?? [];
    setItem(KEYS.WAITLIST, [entry, ...existing]);
  },

  getSurveys: (): SurveyResponse[] => getItem<SurveyResponse[]>(KEYS.SURVEYS) ?? [],
  addSurvey: (survey: SurveyResponse): void => {
    const existing = getItem<SurveyResponse[]>(KEYS.SURVEYS) ?? [];
    setItem(KEYS.SURVEYS, [survey, ...existing]);
  },

  getAnalytics: (): AnalyticsEvent[] => getItem<AnalyticsEvent[]>(KEYS.ANALYTICS) ?? [],
  trackEvent: (event: string, data?: Record<string, string>): void => {
    const existing = getItem<AnalyticsEvent[]>(KEYS.ANALYTICS) ?? [];
    const newEvent: AnalyticsEvent = { event, timestamp: new Date().toISOString(), data };
    setItem(KEYS.ANALYTICS, [...existing, newEvent]);
  },

  isOnboarded: (): boolean => localStorage.getItem(KEYS.ONBOARDED) === 'true',
  setOnboarded: (): void => localStorage.setItem(KEYS.ONBOARDED, 'true'),
};
