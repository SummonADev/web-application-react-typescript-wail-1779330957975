import { useState, useCallback } from 'react';
import { storage } from '@/lib/storage';
import type { FitResult } from '@/types';

export function useFitResults() {
  const [results, setResults] = useState<FitResult[]>(() => storage.getFitResults());

  const addResult = useCallback((result: FitResult) => {
    storage.addFitResult(result);
    setResults(storage.getFitResults());
  }, []);

  return { results, addResult };
}
