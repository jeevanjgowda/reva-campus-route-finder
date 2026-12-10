export type LineId = 'blue' | 'green' | 'amber' | 'purple';

export type LatLngPoint = [number, number];

export type StationCategory =
  | 'gate'
  | 'academic'
  | 'facility'
  | 'dining'
  | 'sports'
  | 'venue';

export interface MetroLine {
  id: LineId;
  name: string;
  shortName: string;
  corridor: string;
  color: string;
  lightBg: string;
  textColor: string;
}

export interface Station {
  id: string;
  name: string;
  shortName: string;
  subtitle: string;
  category: StationCategory;
  lat: number;
  lng: number;
  lines: LineId[];
  highlights?: string[];
}

export interface Edge {
  id: string;
  from: string;
  to: string;
  line: LineId;
  /** List of [lat, lng] bends along the real campus walkway */
  points: LatLngPoint[];
  /** Total walkway length in metres computed from `points` */
  distanceMeters: number;
  /** Walking duration in minutes computed at 1.3 m/s */
  minutes: number;
}

export interface RouteStep {
  type: 'board' | 'ride' | 'transfer' | 'arrive';
  line: LineId;
  fromStation: Station;
  toStation: Station;
  minutes: number;
  distanceMeters: number;
  stopsCount: number;
  stations: Station[];
}

export interface RouteResult {
  status: 'found' | 'same-station' | 'no-route';
  from: Station;
  to: Station;
  totalMinutes: number;
  totalDistanceMeters: number;
  lineChanges: number;
  steps: RouteStep[];
  /** Edge IDs along the optimal path for highlighting on the map */
  activeEdgeIds: string[];
  /** Station IDs along the optimal path */
  activeStationIds: string[];
  /** Interchange station IDs where the user changes lines */
  transferStationIds: string[];
}
