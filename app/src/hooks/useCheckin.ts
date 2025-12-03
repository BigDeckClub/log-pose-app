import { useState, useCallback } from 'react';
import { processCheckin } from '@/services/api/checkins';
import type { Checkin } from '@/types/checkin';

interface CheckinResult {
  checkin: Checkin;
  berriesEarned: number;
  bonuses: string[];
}

/**
 * useCheckin - Hook for check-in operations
 * 
 * Handles the check-in process including location verification
 * and reward processing.
 */
export function useCheckin() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastCheckin, setLastCheckin] = useState<Checkin | null>(null);

  const performCheckin = useCallback(
    async (barId: string): Promise<CheckinResult> => {
      setIsLoading(true);
      setError(null);

      try {
        const result = await processCheckin(barId);
        setLastCheckin(result.checkin);
        return result;
      } catch (err) {
        const errorMessage =
          err instanceof Error ? err.message : 'Failed to check in';
        setError(errorMessage);
        throw err;
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  const canCheckinAt = useCallback(
    (barId: string, lastCheckinTime?: Date): boolean => {
      // Check if enough time has passed since last check-in at this bar
      // Minimum 4 hours between check-ins at the same bar
      if (!lastCheckinTime) return true;

      const fourHoursMs = 4 * 60 * 60 * 1000;
      const timeSinceLastCheckin = Date.now() - lastCheckinTime.getTime();

      return timeSinceLastCheckin >= fourHoursMs;
    },
    []
  );

  return {
    performCheckin,
    canCheckinAt,
    isLoading,
    error,
    lastCheckin,
  };
}
