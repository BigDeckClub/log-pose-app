import { create } from 'zustand';
import { fetchRoutes, fetchRoute } from '@/services/api/routes';
import type { Route } from '@/types/route';

interface RouteProgress {
  routeId: string;
  barsCompleted: number;
  totalBars: number;
  currentBarIndex: number;
  status: 'not_started' | 'in_progress' | 'completed' | 'abandoned';
  startedAt: Date | null;
  completedAt: Date | null;
}

interface RouteState {
  routes: Route[];
  activeRoute: Route | null;
  routeProgress: RouteProgress | null;
  isLoading: boolean;
  error: string | null;

  // Actions
  fetchRoutes: () => Promise<void>;
  fetchRoute: (routeId: string) => Promise<Route | null>;
  setActiveRoute: (route: Route | null) => void;
  startRoute: (route: Route) => void;
  completeBar: (barId: string) => void;
  completeRoute: () => void;
  abandonRoute: () => void;
  clearError: () => void;
}

export const useRouteStore = create<RouteState>((set, get) => ({
  routes: [],
  activeRoute: null,
  routeProgress: null,
  isLoading: false,
  error: null,

  fetchRoutes: async () => {
    set({ isLoading: true, error: null });

    try {
      const routes = await fetchRoutes();
      set({ routes, isLoading: false });
    } catch (error) {
      set({
        isLoading: false,
        error: error instanceof Error ? error.message : 'Failed to fetch routes',
      });
    }
  },

  fetchRoute: async (routeId: string) => {
    set({ isLoading: true, error: null });

    try {
      const route = await fetchRoute(routeId);
      set({ isLoading: false });
      return route;
    } catch (error) {
      set({
        isLoading: false,
        error: error instanceof Error ? error.message : 'Failed to fetch route',
      });
      return null;
    }
  },

  setActiveRoute: (route: Route | null) => {
    set({ activeRoute: route });
    
    if (route) {
      // Initialize progress if not already in progress
      const { routeProgress } = get();
      if (!routeProgress || routeProgress.routeId !== route.id) {
        set({
          routeProgress: {
            routeId: route.id,
            barsCompleted: 0,
            totalBars: route.totalBars,
            currentBarIndex: 0,
            status: 'not_started',
            startedAt: null,
            completedAt: null,
          },
        });
      }
    }
  },

  startRoute: (route: Route) => {
    set({
      activeRoute: route,
      routeProgress: {
        routeId: route.id,
        barsCompleted: 0,
        totalBars: route.totalBars,
        currentBarIndex: 0,
        status: 'in_progress',
        startedAt: new Date(),
        completedAt: null,
      },
    });
  },

  completeBar: (barId: string) => {
    const { routeProgress } = get();
    if (!routeProgress) return;

    const newBarsCompleted = routeProgress.barsCompleted + 1;
    const isComplete = newBarsCompleted >= routeProgress.totalBars;

    set({
      routeProgress: {
        ...routeProgress,
        barsCompleted: newBarsCompleted,
        currentBarIndex: routeProgress.currentBarIndex + 1,
        status: isComplete ? 'completed' : 'in_progress',
        completedAt: isComplete ? new Date() : null,
      },
    });

    if (isComplete) {
      get().completeRoute();
    }
  },

  completeRoute: () => {
    const { routeProgress } = get();
    if (!routeProgress) return;

    set({
      routeProgress: {
        ...routeProgress,
        status: 'completed',
        completedAt: new Date(),
      },
    });
  },

  abandonRoute: () => {
    const { routeProgress } = get();
    if (!routeProgress) return;

    set({
      routeProgress: {
        ...routeProgress,
        status: 'abandoned',
      },
      activeRoute: null,
    });
  },

  clearError: () => {
    set({ error: null });
  },
}));
