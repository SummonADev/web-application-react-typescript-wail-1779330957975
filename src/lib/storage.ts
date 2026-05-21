import type { WaitlistEntry, SurveyEntry, FitResult, UserProfile } from '@/types';

const KEYS = {
  waitlist: 'dapper_waitlist',
  surveys: 'dapper_surveys',
  fitResults: 'dapper_fit_results',
  events: 'dapper_events',
  user: 'dapper_user',
  onboarded: 'dapper_onboarded',
};

function get<T>(key: string): T[] {
  try {
    return JSON.parse(localStorage.getItem(key) || '[]');
  } catch {
    return [];
  }
}

function set<T>(key: string, value: T): void {
  localStorage.setItem(key, JSON.stringify(value));
}

export const storage = {
  getWaitlist(): WaitlistEntry[] {
    return get<WaitlistEntry>(KEYS.waitlist);
  },
  addWaitlistEntry(entry: WaitlistEntry): void {
    const list = this.getWaitlist();
    list.push(entry);
    set(KEYS.waitlist, list);
  },

  getFitResults(): FitResult[] {
    return get<FitResult>(KEYS.fitResults);
  },
  addFitResult(result: FitResult): void {
    const list = this.getFitResults();
    list.push(result);
    set(KEYS.fitResults, list);
  },

  getSurveys(): SurveyEntry[] {
    return get<SurveyEntry>(KEYS.surveys);
  },
  addSurvey(entry: SurveyEntry): void {
    const list = this.getSurveys();
    list.push(entry);
    set(KEYS.surveys, list);
  },

  trackEvent(name: string, data?: Record<string, unknown>): void {
    const events = get<{ name: string; data?: Record<string, unknown>; ts: string }>(KEYS.events);
    events.push({ name, data, ts: new Date().toISOString() });
    set(KEYS.events, events);
  },

  getEvents(): { name: string; data?: Record<string, unknown>; ts: string }[] {
    return get(KEYS.events);
  },

  getUser(): UserProfile | null {
    try {
      const raw = localStorage.getItem(KEYS.user);
      return raw ? (JSON.parse(raw) as UserProfile) : null;
    } catch {
      return null;
    }
  },
  setUser(user: UserProfile): void {
    set(KEYS.user, user);
  },
  clearUser(): void {
    localStorage.removeItem(KEYS.user);
  },

  isOnboarded(): boolean {
    return localStorage.getItem(KEYS.onboarded) === 'true';
  },
  setOnboarded(): void {
    localStorage.setItem(KEYS.onboarded, 'true');
  },

  clearAll(): void {
    Object.values(KEYS).forEach(k => localStorage.removeItem(k));
  },
};
