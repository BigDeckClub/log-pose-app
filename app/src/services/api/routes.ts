import { getActiveRoutes, getRoute } from '@/services/firebase/firestore';
import type { Route } from '@/types/route';

/**
 * Fetch all active routes
 */
export async function fetchRoutes(): Promise<Route[]> {
  return getActiveRoutes();
}

/**
 * Fetch a single route by ID
 */
export async function fetchRoute(routeId: string): Promise<Route | null> {
  return getRoute(routeId);
}

/**
 * Get routes by difficulty
 */
export async function getRoutesByDifficulty(
  difficulty: 'Easy' | 'Normal' | 'Hard' | 'Legendary'
): Promise<Route[]> {
  const routes = await getActiveRoutes();
  return routes.filter((route) => route.difficulty === difficulty);
}

/**
 * Get user's route progress
 */
export async function getUserRouteProgress(
  userId: string,
  routeId: string
): Promise<{
  status: 'not_started' | 'in_progress' | 'completed';
  barsCompleted: number;
  totalBars: number;
} | null> {
  // Placeholder - would fetch from userRouteProgress collection
  return null;
}

/**
 * Start a route
 */
export async function startRoute(
  userId: string,
  routeId: string
): Promise<void> {
  // Placeholder - would create userRouteProgress document
}

/**
 * Complete a route
 */
export async function completeRoute(
  userId: string,
  routeId: string
): Promise<{
  berriesEarned: number;
  bonuses: string[];
}> {
  // Placeholder - would update userRouteProgress and reward user
  return {
    berriesEarned: 500,
    bonuses: ['Route Completion Bonus'],
  };
}
