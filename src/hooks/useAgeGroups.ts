import { useState, useEffect, useCallback } from 'react';
import type { AgeGroup } from '../types';
import { getAgeGroups } from '../services/ageGroups';

export function useAgeGroups(activeOnly = false) {
  const [ageGroups, setAgeGroups] = useState<AgeGroup[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchAgeGroups = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getAgeGroups(activeOnly);
      setAgeGroups(data);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to load age groups');
    } finally {
      setLoading(false);
    }
  }, [activeOnly]);

  useEffect(() => {
    fetchAgeGroups();
  }, [fetchAgeGroups]);

  return { ageGroups, loading, error, refetch: fetchAgeGroups };
}
