import type { LatLngPoint } from '../types/campus';

export const WALKING_SPEED_MPS = 1.3;
const EARTH_RADIUS_M = 6371000;

function toRadians(deg: number): number {
  return (deg * Math.PI) / 180;
}

/**
 * Computes great-circle distance in metres between two [lat, lng] coordinates
 * using the Haversine formula.
 */
export function haversineMeters(a: LatLngPoint, b: LatLngPoint): number {
  const dLat = toRadians(b[0] - a[0]);
  const dLng = toRadians(b[1] - a[1]);
  const lat1 = toRadians(a[0]);
  const lat2 = toRadians(b[0]);

  const sinDLat = Math.sin(dLat / 2);
  const sinDLng = Math.sin(dLng / 2);
  const h =
    sinDLat * sinDLat + Math.cos(lat1) * Math.cos(lat2) * sinDLng * sinDLng;
  return 2 * EARTH_RADIUS_M * Math.asin(Math.min(1, Math.sqrt(h)));
}

/**
 * Sums the segment lengths along a polyline of [lat, lng] points in metres.
 */
export function polylineDistanceMeters(points: LatLngPoint[]): number {
  let total = 0;
  for (let i = 0; i < points.length - 1; i++) {
    total += haversineMeters(points[i], points[i + 1]);
  }
  return Math.round(total);
}

/**
 * Converts a polyline of [lat, lng] points to walking minutes at 1.3 m/s.
 */
export function walkingMinutesFromPoints(
  points: LatLngPoint[],
  speedMps = WALKING_SPEED_MPS
): number {
  const meters = polylineDistanceMeters(points);
  const minutes = meters / speedMps / 60;
  return Math.round(minutes * 10) / 10;
}
