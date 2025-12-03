import { Magnetometer, MagnetometerMeasurement } from 'expo-sensors';
import { Platform } from 'react-native';

export interface CompassData {
  heading: number;
  x: number;
  y: number;
  z: number;
}

/**
 * Check if compass is available on this device
 */
export async function isCompassAvailable(): Promise<boolean> {
  return Magnetometer.isAvailableAsync();
}

/**
 * Start listening to compass updates
 */
export function subscribeToCompass(
  callback: (data: CompassData) => void,
  updateInterval: number = 100
): { remove: () => void } {
  Magnetometer.setUpdateInterval(updateInterval);

  return Magnetometer.addListener((measurement: MagnetometerMeasurement) => {
    const { x, y, z } = measurement;

    // Calculate heading from magnetometer data
    let heading = Math.atan2(y, x) * (180 / Math.PI);

    // Normalize to 0-360
    if (heading < 0) {
      heading += 360;
    }

    // Adjust for iOS
    if (Platform.OS === 'ios') {
      heading = (360 - heading) % 360;
    }

    callback({
      heading,
      x,
      y,
      z,
    });
  });
}

/**
 * Calculate the bearing from current position to target
 */
export function calculateBearing(
  fromLat: number,
  fromLon: number,
  toLat: number,
  toLon: number
): number {
  const φ1 = (fromLat * Math.PI) / 180;
  const φ2 = (toLat * Math.PI) / 180;
  const Δλ = ((toLon - fromLon) * Math.PI) / 180;

  const y = Math.sin(Δλ) * Math.cos(φ2);
  const x =
    Math.cos(φ1) * Math.sin(φ2) - Math.sin(φ1) * Math.cos(φ2) * Math.cos(Δλ);

  let bearing = Math.atan2(y, x) * (180 / Math.PI);
  bearing = (bearing + 360) % 360;

  return bearing;
}

/**
 * Get the relative bearing (angle between device heading and target)
 */
export function getRelativeBearing(
  deviceHeading: number,
  targetBearing: number
): number {
  let relative = targetBearing - deviceHeading;

  // Normalize to -180 to 180
  while (relative > 180) relative -= 360;
  while (relative < -180) relative += 360;

  return relative;
}

/**
 * Get cardinal direction from heading
 */
export function getCardinalDirection(heading: number): string {
  const directions = [
    'N',
    'NNE',
    'NE',
    'ENE',
    'E',
    'ESE',
    'SE',
    'SSE',
    'S',
    'SSW',
    'SW',
    'WSW',
    'W',
    'WNW',
    'NW',
    'NNW',
  ];

  const index = Math.round(heading / 22.5) % 16;
  return directions[index];
}
