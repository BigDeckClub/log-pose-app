/**
 * Geo utilities for distance and bearing calculations
 */

/**
 * Earth's radius in kilometers
 */
export const EARTH_RADIUS_KM = 6371;

/**
 * Calculate distance between two coordinates using Haversine formula
 * @returns Distance in kilometers
 */
export function calculateDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const dLat = toRadians(lat2 - lat1);
  const dLon = toRadians(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRadians(lat1)) *
      Math.cos(toRadians(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return EARTH_RADIUS_KM * c;
}

/**
 * Calculate bearing from point A to point B
 * @returns Bearing in degrees (0-360)
 */
export function calculateBearing(
  fromLat: number,
  fromLon: number,
  toLat: number,
  toLon: number
): number {
  const φ1 = toRadians(fromLat);
  const φ2 = toRadians(toLat);
  const Δλ = toRadians(toLon - fromLon);

  const y = Math.sin(Δλ) * Math.cos(φ2);
  const x =
    Math.cos(φ1) * Math.sin(φ2) - Math.sin(φ1) * Math.cos(φ2) * Math.cos(Δλ);

  let bearing = Math.atan2(y, x) * (180 / Math.PI);
  bearing = (bearing + 360) % 360;

  return bearing;
}

/**
 * Format distance for display
 */
export function formatDistance(distanceKm: number): string {
  if (distanceKm < 0.1) {
    // Less than 100m, show in meters
    return `${Math.round(distanceKm * 1000)}m`;
  } else if (distanceKm < 1) {
    // Less than 1km, show in meters
    return `${Math.round(distanceKm * 1000)}m`;
  } else if (distanceKm < 10) {
    // Less than 10km, show with one decimal
    return `${distanceKm.toFixed(1)}km`;
  } else {
    // 10km or more, show as integer
    return `${Math.round(distanceKm)}km`;
  }
}

/**
 * Check if a point is within a radius of another point
 */
export function isWithinRadius(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number,
  radiusKm: number
): boolean {
  return calculateDistance(lat1, lon1, lat2, lon2) <= radiusKm;
}

/**
 * Get cardinal direction from bearing
 */
export function getCardinalDirection(bearing: number): string {
  const directions = [
    'N', 'NNE', 'NE', 'ENE',
    'E', 'ESE', 'SE', 'SSE',
    'S', 'SSW', 'SW', 'WSW',
    'W', 'WNW', 'NW', 'NNW',
  ];
  const index = Math.round(bearing / 22.5) % 16;
  return directions[index];
}

/**
 * Get relative bearing (difference between heading and target)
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
 * Convert degrees to radians
 */
export function toRadians(degrees: number): number {
  return degrees * (Math.PI / 180);
}

/**
 * Convert radians to degrees
 */
export function toDegrees(radians: number): number {
  return radians * (180 / Math.PI);
}

/**
 * Calculate estimated walking time
 * Assumes average walking speed of 5 km/h
 */
export function estimateWalkingTime(distanceKm: number): number {
  const walkingSpeedKmPerHour = 5;
  return Math.ceil((distanceKm / walkingSpeedKmPerHour) * 60); // minutes
}

/**
 * Format walking time for display
 */
export function formatWalkingTime(minutes: number): string {
  if (minutes < 1) {
    return 'Less than 1 min';
  } else if (minutes < 60) {
    return `${minutes} min walk`;
  } else {
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    if (remainingMinutes === 0) {
      return `${hours}h walk`;
    }
    return `${hours}h ${remainingMinutes}min walk`;
  }
}
