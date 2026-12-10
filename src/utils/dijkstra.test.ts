import { describe, expect, it } from 'vitest';
import { EDGES, STATIONS } from '../data/campusNetwork';
import type { Edge, Station } from '../types/campus';
import { findBestCampusRoute } from './dijkstra';

describe('findBestCampusRoute (Dijkstra over (station, line) states)', () => {
  it('finds the direct Blue Line route from Main Gate to Swami Vivekananda Block', () => {
    const res = findBestCampusRoute('main-gate', 'sv-block', STATIONS, EDGES);
    expect(res.status).toBe('found');
    expect(res.totalMinutes).toBeGreaterThan(0);
    expect(res.totalDistanceMeters).toBeGreaterThan(250);
    expect(res.lineChanges).toBe(0);
    expect(res.activeStationIds).toEqual([
      'main-gate',
      'cv-raman',
      'research-building',
      'smv-block',
      'sv-block',
    ]);
  });

  it('handles same From and To gracefully', () => {
    const res = findBestCampusRoute('library', 'library', STATIONS, EDGES);
    expect(res.status).toBe('same-station');
    expect(res.totalMinutes).toBe(0);
    expect(res.totalDistanceMeters).toBe(0);
    expect(res.lineChanges).toBe(0);
    expect(res.steps).toEqual([]);
  });

  it('handles no route found when stations are disconnected or unknown', () => {
    const disconnectedStations: Station[] = [
      ...STATIONS,
      {
        id: 'isolated-block',
        name: 'Isolated Block',
        shortName: 'Isolated',
        subtitle: 'Disconnected test node',
        category: 'academic',
        lat: 13.115,
        lng: 77.635,
        lines: ['blue'],
      },
    ];
    const res = findBestCampusRoute('main-gate', 'isolated-block', disconnectedStations, EDGES);
    expect(res.status).toBe('no-route');
    expect(res.steps).toEqual([]);
  });

  it('tracks line changes accurately when transferring at interchanges', () => {
    // Main Gate -> Basketball Court requires transferring from Green to Amber at Roundabout
    const res = findBestCampusRoute('main-gate', 'basketball-court', STATIONS, EDGES);
    expect(res.status).toBe('found');
    expect(res.lineChanges).toBeGreaterThanOrEqual(1);
    expect(res.transferStationIds.length).toBe(res.lineChanges);
  });

  it('breaks ties on walking minutes by choosing fewer line changes', () => {
    const tieStations: Station[] = [
      {
        id: 'A',
        name: 'Station A',
        shortName: 'A',
        subtitle: '',
        category: 'gate',
        lat: 13.114,
        lng: 77.634,
        lines: ['blue', 'green'],
      },
      {
        id: 'B',
        name: 'Station B',
        shortName: 'B',
        subtitle: '',
        category: 'academic',
        lat: 13.115,
        lng: 77.634,
        lines: ['blue', 'green'],
      },
      {
        id: 'C',
        name: 'Station C',
        shortName: 'C',
        subtitle: '',
        category: 'academic',
        lat: 13.116,
        lng: 77.634,
        lines: ['blue', 'green'],
      },
    ];

    const tieEdges: Edge[] = [
      {
        id: 'e1',
        from: 'A',
        to: 'B',
        line: 'green',
        points: [
          [13.114, 77.634],
          [13.115, 77.634],
        ],
        distanceMeters: 111,
        minutes: 1.4,
      },
      {
        id: 'e2',
        from: 'A',
        to: 'B',
        line: 'blue',
        points: [
          [13.114, 77.634],
          [13.115, 77.634],
        ],
        distanceMeters: 111,
        minutes: 1.4,
      },
      {
        id: 'e3',
        from: 'B',
        to: 'C',
        line: 'blue',
        points: [
          [13.115, 77.634],
          [13.116, 77.634],
        ],
        distanceMeters: 111,
        minutes: 1.4,
      },
    ];

    const res = findBestCampusRoute('A', 'C', tieStations, tieEdges);
    expect(res.status).toBe('found');
    expect(res.totalMinutes).toBe(2.8);
    expect(res.lineChanges).toBe(0);
    expect(res.activeEdgeIds).toEqual(['e2', 'e3']);
  });
});
