import { useState, useCallback } from 'react';
import { storage } from '@/lib/storage';
import type { UserProfile } from '@/types';

export function useUser() {
  const [user, setUserState] = useState<UserProfile | null>(() => storage.getUser());

  const setUser = useCallback((profile: UserProfile) => {
    storage.setUser(profile);
    setUserState(profile);
  }, []);

  const clearUser = useCallback(() => {
    storage.clearUser();
    setUserState(null);
  }, []);

  return { user, setUser, clearUser };
}
