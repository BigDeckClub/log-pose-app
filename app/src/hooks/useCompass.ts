import { useState, useEffect } from 'react';
import { Magnetometer } from 'expo-sensors';
import { Platform } from 'react-native';

interface CompassState {
  heading: number | null;
  accuracy: number | null;
  isAvailable: boolean;
  error: string | null;
}

/**
 * useCompass - Hook for device compass/magnetometer
 * 
 * Provides device heading from the magnetometer sensor.
 * Used for the Log Pose navigation compass.
 */
export function useCompass() {
  const [state, setState] = useState<CompassState>({
    heading: null,
    accuracy: null,
    isAvailable: false,
    error: null,
  });

  useEffect(() => {
    let subscription: { remove: () => void } | null = null;

    const startCompass = async () => {
      try {
        // Check if magnetometer is available
        const isAvailable = await Magnetometer.isAvailableAsync();
        
        if (!isAvailable) {
          setState({
            heading: null,
            accuracy: null,
            isAvailable: false,
            error: 'Compass not available on this device.',
          });
          return;
        }

        // Set update interval (100ms)
        Magnetometer.setUpdateInterval(100);

        // Subscribe to magnetometer updates
        subscription = Magnetometer.addListener((data) => {
          // Calculate heading from magnetometer data
          const { x, y } = data;
          
          // Calculate angle in radians
          let angle = Math.atan2(y, x);
          
          // Convert to degrees
          let heading = angle * (180 / Math.PI);
          
          // Normalize to 0-360
          if (heading < 0) {
            heading += 360;
          }

          // On iOS, we need to adjust for device orientation
          if (Platform.OS === 'ios') {
            heading = (360 - heading) % 360;
          }

          setState({
            heading,
            accuracy: null, // Magnetometer doesn't provide accuracy
            isAvailable: true,
            error: null,
          });
        });
      } catch (err) {
        setState({
          heading: null,
          accuracy: null,
          isAvailable: false,
          error: 'Failed to access compass.',
        });
      }
    };

    startCompass();

    return () => {
      if (subscription) {
        subscription.remove();
      }
    };
  }, []);

  /**
   * Calculate bearing from current position to target
   */
  const calculateBearing = (
    fromLat: number,
    fromLon: number,
    toLat: number,
    toLon: number
  ): number => {
    const φ1 = (fromLat * Math.PI) / 180;
    const φ2 = (toLat * Math.PI) / 180;
    const Δλ = ((toLon - fromLon) * Math.PI) / 180;

    const y = Math.sin(Δλ) * Math.cos(φ2);
    const x =
      Math.cos(φ1) * Math.sin(φ2) -
      Math.sin(φ1) * Math.cos(φ2) * Math.cos(Δλ);

    let bearing = Math.atan2(y, x) * (180 / Math.PI);
    bearing = (bearing + 360) % 360;

    return bearing;
  };

  return {
    ...state,
    calculateBearing,
  };
}
