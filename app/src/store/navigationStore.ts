import { create } from 'zustand';
import { calculateBearing, getRelativeBearing } from '@/services/compass';

interface Destination {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  bearing?: number;
}

interface NavigationState {
  // Current location
  currentLocation: {
    latitude: number;
    longitude: number;
  } | null;

  // Device heading from compass
  heading: number | null;

  // Current destination
  currentDestination: Destination | null;

  // Navigation status
  isNavigating: boolean;
  distanceToDestination: number | null;

  // Actions
  setCurrentLocation: (location: { latitude: number; longitude: number }) => void;
  setHeading: (heading: number) => void;
  setDestination: (destination: Destination | null) => void;
  clearDestination: () => void;
  updateBearing: () => void;
}

export const useNavigationStore = create<NavigationState>((set, get) => ({
  currentLocation: null,
  heading: null,
  currentDestination: null,
  isNavigating: false,
  distanceToDestination: null,

  setCurrentLocation: (location) => {
    set({ currentLocation: location });
    
    // Update bearing and distance when location changes
    const { currentDestination } = get();
    if (currentDestination) {
      get().updateBearing();
    }
  },

  setHeading: (heading) => {
    set({ heading });
  },

  setDestination: (destination) => {
    if (!destination) {
      set({
        currentDestination: null,
        isNavigating: false,
        distanceToDestination: null,
      });
      return;
    }

    const { currentLocation } = get();
    
    let bearing: number | undefined;
    let distance: number | null = null;

    if (currentLocation) {
      bearing = calculateBearing(
        currentLocation.latitude,
        currentLocation.longitude,
        destination.latitude,
        destination.longitude
      );

      distance = calculateDistance(
        currentLocation.latitude,
        currentLocation.longitude,
        destination.latitude,
        destination.longitude
      );
    }

    set({
      currentDestination: { ...destination, bearing },
      isNavigating: true,
      distanceToDestination: distance,
    });
  },

  clearDestination: () => {
    set({
      currentDestination: null,
      isNavigating: false,
      distanceToDestination: null,
    });
  },

  updateBearing: () => {
    const { currentLocation, currentDestination } = get();

    if (!currentLocation || !currentDestination) return;

    const bearing = calculateBearing(
      currentLocation.latitude,
      currentLocation.longitude,
      currentDestination.latitude,
      currentDestination.longitude
    );

    const distance = calculateDistance(
      currentLocation.latitude,
      currentLocation.longitude,
      currentDestination.latitude,
      currentDestination.longitude
    );

    set({
      currentDestination: { ...currentDestination, bearing },
      distanceToDestination: distance,
    });
  },
}));

/**
 * Calculate distance between two points using Haversine formula
 */
function calculateDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371; // Earth's radius in km
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function toRad(deg: number): number {
  return deg * (Math.PI / 180);
}
