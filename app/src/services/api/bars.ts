import { getBarsByRegion, getBar } from '@/services/firebase/firestore';
import type { Bar } from '@/types/bar';

/**
 * Fetch bars for the current region
 */
export async function fetchBars(regionId: string): Promise<Bar[]> {
  return getBarsByRegion(regionId);
}

/**
 * Fetch a single bar by ID
 */
export async function fetchBar(barId: string): Promise<Bar | null> {
  return getBar(barId);
}

/**
 * Search bars by name or location
 */
export async function searchBars(
  query: string,
  regionId?: string
): Promise<Bar[]> {
  // For now, fetch all bars and filter client-side
  // In production, this would use Algolia or similar for full-text search
  const bars = regionId ? await getBarsByRegion(regionId) : [];
  
  const lowerQuery = query.toLowerCase();
  return bars.filter(
    (bar) =>
      bar.name.toLowerCase().includes(lowerQuery) ||
      bar.opName?.toLowerCase().includes(lowerQuery) ||
      bar.city.toLowerCase().includes(lowerQuery)
  );
}

/**
 * Get nearby bars based on current location
 */
export async function getNearbyBars(
  latitude: number,
  longitude: number,
  radiusKm: number = 5
): Promise<Bar[]> {
  // This would use geospatial queries in production
  // For now, returns empty array as placeholder
  return [];
}
