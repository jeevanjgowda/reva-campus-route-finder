import { describe, expect, it } from 'vitest';
import { EDGES, STATIONS } from '../data/campusNetwork';
import {
  WALKING_SPEED_MPS,
  polylineDistanceMeters,
  walkingMinutesFromPoints,
} from './distance';

describe('Geographic distance & 1.3 m/s walking time', () => {
  it('computes polyline distance and minutes at 1.3 m/s', () => {
    // ~111m north-south segment (~0.001 deg latitude)
    const pts: [number, number][] = [
      [13.114, 77.635],
      [13.115, 77.635],
    ];
    const meters = polylineDistanceMeters(pts);
    expect(meters).toBeGreaterThan(105);
    expect(meters).toBeLessThan(118);

    const mins = walkingMinutesFromPoints(pts, WALKING_SPEED_MPS);
    const expected = Math.round((meters / 1.3 / 60) * 10) / 10;
    expect(mins).toBe(expected);
  });

  it('uses valid lat/lng coordinates inside REVA University for all stations and edge points', () => {
    for (const s of STATIONS) {
      expect(s.lat).toBeGreaterThan(13.113);
      expect(s.lat).toBeLessThan(13.119);
      expect(s.lng).toBeGreaterThan(77.633);
      expect(s.lng).toBeLessThan(77.638);
    }

    for (const e of EDGES) {
      expect(e.points.length).toBeGreaterThanOrEqual(2);
      expect(e.distanceMeters).toBeGreaterThan(0);
      expect(e.minutes).toBeGreaterThan(0);
    }
  });
});
