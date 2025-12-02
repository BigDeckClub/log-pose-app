import { useState, useEffect } from 'react';
import * as Location from 'expo-location';

interface LocationState {
  location: Location.LocationObject | null;
  error: string | null;
  isLoading: boolean;
}

/**
 * useLocation - Hook for device location tracking
 * 
 * Handles location permissions and provides real-time location updates.
 */
export function useLocation() {
  const [state, setState] = useState<LocationState>({
    location: null,
    error: null,
    isLoading: true,
  });

  useEffect(() => {
    let locationSubscription: Location.LocationSubscription | null = null;

    const startLocationTracking = async () => {
      try {
        // Request permissions
        const { status } = await Location.requestForegroundPermissionsAsync();
        
        if (status !== 'granted') {
          setState({
            location: null,
            error: 'Location permission denied. Please enable location access to use navigation features.',
            isLoading: false,
          });
          return;
        }

        // Get initial location
        const initialLocation = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.High,
        });

        setState({
          location: initialLocation,
          error: null,
          isLoading: false,
        });

        // Start watching location
        locationSubscription = await Location.watchPositionAsync(
          {
            accuracy: Location.Accuracy.High,
            distanceInterval: 10, // Update every 10 meters
            timeInterval: 5000, // Or every 5 seconds
          },
          (newLocation) => {
            setState((prev) => ({
              ...prev,
              location: newLocation,
              error: null,
            }));
          }
        );
      } catch (err) {
        setState({
          location: null,
          error: 'Failed to get location. Please try again.',
          isLoading: false,
        });
      }
    };

    startLocationTracking();

    return () => {
      if (locationSubscription) {
        locationSubscription.remove();
      }
    };
  }, []);

  const refreshLocation = async () => {
    setState((prev) => ({ ...prev, isLoading: true }));
    
    try {
      const newLocation = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });
      
      setState({
        location: newLocation,
        error: null,
        isLoading: false,
      });
    } catch (err) {
      setState((prev) => ({
        ...prev,
        error: 'Failed to refresh location.',
        isLoading: false,
      }));
    }
  };

  return {
    ...state,
    refreshLocation,
  };
}
