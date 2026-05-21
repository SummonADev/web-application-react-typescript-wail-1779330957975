import type { WaitlistEntry, FitResult, User } from '@/types';

type SurveyEntry = {
  id: string;
  userId: string;
  currentSolution: string;
  biggestFrustration: string;
  willingToPay: string;
  hearAboutUs: string;
  createdAt: string;
};

type AnalyticsEvent = {
  name: string;
  data?: Record<string, unknown>;
  timestamp: string;
};

const KEYS = {
  waitlist: 'dapperdogWaitlist',
  fitResults: 'dapperdogFitResults',
  user: 'dapperdogUser',
  surveys: 'dapperdogSurveys',
  events: 'dapperdogEvents',
};

function get<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function set<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore
  }
}

export const storage = {
  getWaitlist: (): WaitlistEntry[] => get(KEYS.waitlist, []),
  addWaitlistEntry: (entry: WaitlistEntry) => {
    const list = get<WaitlistEntry[]>(KEYS.waitlist, []);
    set(KEYS.waitlist, [...list, entry]);
  },

  getFitResults: (): FitResult[] => get(KEYS.fitResults, []),
  addFitResult: (result: FitResult) => {
    const list = get<FitResult[]>(KEYS.fitResults, []);
    set(KEYS.fitResults, [...list, result]);
  },

  getUser: (): User | null => get<User | null>(KEYS.user, null),
  setUser: (user: User) => set(KEYS.user, user),
  clearUser: () => {
    try { localStorage.removeItem(KEYS.user); } catch { /* ignore */ }
  },

  getSurveys: (): SurveyEntry[] => get(KEYS.surveys, []),
  addSurvey: (entry: SurveyEntry) => {
    const list = get<SurveyEntry[]>(KEYS.surveys, []);
    set(KEYS.surveys, [...list, entry]);
  },

  getEvents: (): AnalyticsEvent[] => get(KEYS.events, []),
  trackEvent: (name: string, data?: Record<string, unknown>) => {
    const list = get<AnalyticsEvent[]>(KEYS.events, []);
    set(KEYS.events, [...list, { name, data, timestamp: new Date().toISOString() }]);
  },

  clearAll: () => {
    Object.values(KEYS).forEach(k => {
      try { localStorage.removeItem(k); } catch { /* ignore */ }
    });
  },
};
