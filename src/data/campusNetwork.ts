import type { Edge, LatLngPoint, LineId, MetroLine, Station } from '../types/campus';
import { polylineDistanceMeters, walkingMinutesFromPoints } from '../utils/distance';

/**
 * Geographic center of REVA University, Kattigenahalli, Yelahanka, Bengaluru
 * from OpenStreetMap (way/353766456).
 */
export const CAMPUS_CENTER: LatLngPoint = [13.115403, 77.63577];

export const CAMPUS_BOUNDS: [LatLngPoint, LatLngPoint] = [
  [13.1135, 77.6337],
  [13.1178, 77.6375],
];

export const METRO_LINES: Record<LineId, MetroLine> = {
  blue: {
    id: 'blue',
    name: 'Blue Line',
    shortName: 'Blue',
    corridor: 'Academic Spine (Main Gate → Blocks → Green Park)',
    color: '#1A73E8',
    lightBg: '#E8F0FE',
    textColor: '#174EA6',
  },
  green: {
    id: 'green',
    name: 'Green Line',
    shortName: 'Green',
    corridor: 'Central Quad (Temple → Saugandhika → Library → RBS)',
    color: '#1E8E3E',
    lightBg: '#E6F4EA',
    textColor: '#137333',
  },
  amber: {
    id: 'amber',
    name: 'Amber Line',
    shortName: 'Amber',
    corridor: 'Sports, Food Court & Hostels',
    color: '#F29900',
    lightBg: '#FEF7E0',
    textColor: '#B06000',
  },
  purple: {
    id: 'purple',
    name: 'Purple Line',
    shortName: 'Purple',
    corridor: 'East Campus & Wellness (Library → Food Court → Health Centre)',
    color: '#9334E6',
    lightBg: '#F3E8FD',
    textColor: '#681DA8',
  },
};

export const LINE_ORDER: LineId[] = ['blue', 'green', 'amber', 'purple'];

/**
 * Campus stations aligned with the hand-drawn REVA campus map and
 * OpenStreetMap internal road network.
 */
export const STATIONS: Station[] = [
  {
    id: 'main-gate',
    name: 'Main Gate',
    shortName: 'Main Gate',
    subtitle: 'Main Entrance • Bellahalli Main Road',
    category: 'gate',
    lat: 13.117264,
    lng: 77.634118,
    lines: ['blue', 'green'],
    highlights: ['Visitor Entry', 'Security', 'Parking'],
  },
  {
    id: 'atm',
    name: 'ATM & Secondary Admin',
    shortName: 'ATM',
    subtitle: 'Bank Branch, ATM & Parking Gate',
    category: 'facility',
    lat: 13.11746,
    lng: 77.634238,
    lines: ['green'],
    highlights: ['ATM', 'Parking Access'],
  },
  {
    id: 'roundabout',
    name: 'Campus Roundabout',
    shortName: 'Roundabout',
    subtitle: 'North Internal Road Junction',
    category: 'venue',
    lat: 13.117235,
    lng: 77.635435,
    lines: ['green', 'amber'],
    highlights: ['Sports Access', 'Parking'],
  },
  {
    id: 'cv-raman',
    name: 'C.V. Raman Block',
    shortName: 'C.V. Raman Block',
    subtitle: 'ECE, EEE & Kuvempu Auditorium',
    category: 'academic',
    lat: 13.116753,
    lng: 77.634587,
    lines: ['blue'],
    highlights: ['Kuvempu Auditorium', 'ECE & EEE'],
  },
  {
    id: 'research-building',
    name: 'Research Building',
    shortName: 'Research Bldg',
    subtitle: 'Innovation & R&D Centres',
    category: 'academic',
    lat: 13.11622,
    lng: 77.63462,
    lines: ['blue'],
    highlights: ['R&D Labs'],
  },
  {
    id: 'smv-block',
    name: 'Sir M. Visvesvaraya Block',
    shortName: 'Visvesvaraya Block',
    subtitle: 'C&IT, Civil, Mechanical & Architecture',
    category: 'academic',
    lat: 13.11574,
    lng: 77.634578,
    lines: ['blue'],
    highlights: ['C&IT', 'Civil & Mech'],
  },
  {
    id: 'sv-block',
    name: 'Swami Vivekananda Block (Rangasthala)',
    shortName: 'Vivekananda Block',
    subtitle: 'CSE, CSA, Law, Commerce & Rangasthala',
    category: 'academic',
    lat: 13.114813,
    lng: 77.634662,
    lines: ['blue'],
    highlights: ['REVA Rangasthala', 'CSE & Law'],
  },
  {
    id: 'science-block',
    name: 'Science Block',
    shortName: 'Science Block',
    subtitle: 'Applied Sciences, Biotech & Labs',
    category: 'academic',
    lat: 13.113946,
    lng: 77.635489,
    lines: ['blue'],
    highlights: ['Science Labs'],
  },
  {
    id: 'yippee-point',
    name: 'Yippee Point',
    shortName: 'Yippee Point',
    subtitle: 'Quick Bites & Student Hangout',
    category: 'dining',
    lat: 13.114117,
    lng: 77.635949,
    lines: ['blue', 'green'],
    highlights: ['Snacks & Tea'],
  },
  {
    id: 'green-park',
    name: 'Green Park',
    shortName: 'Green Park',
    subtitle: 'South-East Garden & Seating',
    category: 'venue',
    lat: 13.11378,
    lng: 77.63575,
    lines: ['blue'],
    highlights: ['Garden', 'Walkways'],
  },
  {
    id: 'reva-temple',
    name: 'Reva Temple',
    shortName: 'Reva Temple',
    subtitle: 'Campus Temple & Lawn',
    category: 'venue',
    lat: 13.116512,
    lng: 77.635137,
    lines: ['green'],
    highlights: ['Temple', 'Lawn'],
  },
  {
    id: 'saugandhika',
    name: 'Saugandhika & Open Lawn',
    shortName: 'Saugandhika',
    subtitle: 'Open-Air Amphitheatre & Central Lawn',
    category: 'venue',
    lat: 13.115603,
    lng: 77.63518,
    lines: ['green', 'amber'],
    highlights: ['Amphitheatre', 'Open Lawn'],
  },
  {
    id: 'nandini-point',
    name: 'Nandini Point',
    shortName: 'Nandini Point',
    subtitle: 'Dairy & Refreshments Kiosk',
    category: 'dining',
    lat: 13.116098,
    lng: 77.635474,
    lines: ['amber'],
    highlights: ['Beverages', 'Dairy'],
  },
  {
    id: 'library',
    name: 'Central Library',
    shortName: 'Central Library',
    subtitle: 'Knowledge Resource Centre & Reading Hall',
    category: 'facility',
    lat: 13.11463,
    lng: 77.635293,
    lines: ['green', 'purple'],
    highlights: ['Reading Hall', 'Digital Library'],
  },
  {
    id: 'admin-block',
    name: 'Administrative Block',
    shortName: 'Admin Block',
    subtitle: 'Admissions, COE & University Offices',
    category: 'facility',
    lat: 13.11445,
    lng: 77.63548,
    lines: ['green'],
    highlights: ['Admissions', 'Helpdesk'],
  },
  {
    id: 'rbs-block',
    name: 'RBS Block (Chanakya Auditorium)',
    shortName: 'RBS Block',
    subtitle: 'REVA Business School & Chanakya Auditorium',
    category: 'academic',
    lat: 13.11429,
    lng: 77.636435,
    lines: ['green', 'purple'],
    highlights: ['Chanakya Auditorium', 'Business School'],
  },
  {
    id: 'sports-ground',
    name: 'Sports Ground',
    shortName: 'Sports Ground',
    subtitle: 'Athletics Track, Cricket & Football',
    category: 'sports',
    lat: 13.116861,
    lng: 77.636101,
    lines: ['amber'],
    highlights: ['Running Track', 'Ground'],
  },
  {
    id: 'basketball-court',
    name: 'Basketball & Tennis Courts',
    shortName: 'Basketball Court',
    subtitle: 'Outdoor Basketball & Tennis Courts',
    category: 'sports',
    lat: 13.116861,
    lng: 77.636641,
    lines: ['amber'],
    highlights: ['Basketball', 'Tennis'],
  },
  {
    id: 'food-court',
    name: 'REVA Food Court',
    shortName: 'Food Court',
    subtitle: 'Main Campus Cafeteria & Dining',
    category: 'dining',
    lat: 13.115935,
    lng: 77.636357,
    lines: ['amber', 'purple'],
    highlights: ['Dining', 'Outdoor Seating'],
  },
  {
    id: 'boys-hostels',
    name: 'Boys Hostels',
    shortName: 'Boys Hostels',
    subtitle: 'North-East Hostel Complex',
    category: 'facility',
    lat: 13.1156,
    lng: 77.63695,
    lines: ['amber'],
    highlights: ['Student Residence'],
  },
  {
    id: 'girls-hostels',
    name: 'Girls Hostels',
    shortName: 'Girls Hostels',
    subtitle: 'East Campus Hostel Complex',
    category: 'facility',
    lat: 13.115335,
    lng: 77.637012,
    lines: ['amber', 'purple'],
    highlights: ['Hostel Gate'],
  },
  {
    id: 'health-centre',
    name: 'Health Centre',
    shortName: 'Health Centre',
    subtitle: '24x7 Campus Medical Clinic',
    category: 'facility',
    lat: 13.114734,
    lng: 77.636766,
    lines: ['purple'],
    highlights: ['Medical Care', 'First Aid'],
  },
  {
    id: 'gate-2',
    name: 'Gate 2 (Perimeter Gate)',
    shortName: 'Gate 2',
    subtitle: 'North-East Perimeter Road Exit',
    category: 'gate',
    lat: 13.117084,
    lng: 77.637339,
    lines: ['amber'],
    highlights: ['Perimeter Gate'],
  },
];

function createEdge(
  id: string,
  from: string,
  to: string,
  line: LineId,
  points: LatLngPoint[]
): Edge {
  return {
    id,
    from,
    to,
    line,
    points,
    distanceMeters: polylineDistanceMeters(points),
    minutes: walkingMinutesFromPoints(points),
  };
}

/**
 * Each connection traces the campus internal roads and walkways shown on the
 * hand-drawn map and OpenStreetMap road network.
 */
export const EDGES: Edge[] = [
  // Blue Line — Lower Internal Road (Academic Spine)
  createEdge('blue-1', 'main-gate', 'cv-raman', 'blue', [
    [13.117264, 77.634118],
    [13.117256, 77.634394],
    [13.117236, 77.634853],
    [13.11681, 77.63485],
    [13.116753, 77.634587],
  ]),
  createEdge('blue-2', 'cv-raman', 'research-building', 'blue', [
    [13.116753, 77.634587],
    [13.11681, 77.63485],
    [13.11622, 77.63487],
    [13.11622, 77.63462],
  ]),
  createEdge('blue-3', 'research-building', 'smv-block', 'blue', [
    [13.11622, 77.63462],
    [13.116059, 77.63488],
    [13.11574, 77.63489],
    [13.11574, 77.634578],
  ]),
  createEdge('blue-4', 'smv-block', 'sv-block', 'blue', [
    [13.11574, 77.634578],
    [13.11574, 77.63489],
    [13.114922, 77.63496],
    [13.114813, 77.634662],
  ]),
  createEdge('blue-5', 'sv-block', 'science-block', 'blue', [
    [13.114813, 77.634662],
    [13.114388, 77.634998],
    [13.114318, 77.635123],
    [13.114358, 77.63559],
    [13.113946, 77.635489],
  ]),
  createEdge('blue-6', 'science-block', 'yippee-point', 'blue', [
    [13.113946, 77.635489],
    [13.114358, 77.63559],
    [13.114365, 77.635728],
    [13.114117, 77.635949],
  ]),
  createEdge('blue-7', 'yippee-point', 'green-park', 'blue', [
    [13.114117, 77.635949],
    [13.1138, 77.635773],
    [13.11378, 77.63575],
  ]),

  // Green Line — Central Quad & Heritage
  createEdge('green-1', 'main-gate', 'atm', 'green', [
    [13.117264, 77.634118],
    [13.11746, 77.634238],
  ]),
  createEdge('green-2', 'atm', 'roundabout', 'green', [
    [13.11746, 77.634238],
    [13.117303, 77.634674],
    [13.117318, 77.63545],
    [13.117235, 77.635435],
  ]),
  createEdge('green-3', 'roundabout', 'reva-temple', 'green', [
    [13.117235, 77.635435],
    [13.117236, 77.634853],
    [13.11681, 77.63485],
    [13.116512, 77.635137],
  ]),
  createEdge('green-4', 'reva-temple', 'saugandhika', 'green', [
    [13.116512, 77.635137],
    [13.116059, 77.63488],
    [13.115603, 77.63518],
  ]),
  createEdge('green-5', 'saugandhika', 'library', 'green', [
    [13.115603, 77.63518],
    [13.114922, 77.63496],
    [13.114937, 77.635293],
    [13.11463, 77.635293],
  ]),
  createEdge('green-6', 'library', 'admin-block', 'green', [
    [13.11463, 77.635293],
    [13.114438, 77.635672],
    [13.11445, 77.63548],
  ]),
  createEdge('green-7', 'admin-block', 'rbs-block', 'green', [
    [13.11445, 77.63548],
    [13.114438, 77.635672],
    [13.114471, 77.636096],
    [13.1145, 77.636472],
    [13.11429, 77.636435],
  ]),
  createEdge('green-8', 'rbs-block', 'yippee-point', 'green', [
    [13.11429, 77.636435],
    [13.114471, 77.636096],
    [13.114365, 77.635728],
    [13.114117, 77.635949],
  ]),

  // Amber Line — Sports, Food Court & Hostels
  createEdge('amber-1', 'roundabout', 'sports-ground', 'amber', [
    [13.117235, 77.635435],
    [13.116841, 77.635493],
    [13.116861, 77.636101],
  ]),
  createEdge('amber-2', 'sports-ground', 'basketball-court', 'amber', [
    [13.116861, 77.636101],
    [13.116861, 77.636641],
  ]),
  createEdge('amber-3', 'basketball-court', 'food-court', 'amber', [
    [13.116861, 77.636641],
    [13.116841, 77.635493],
    [13.116087, 77.635549],
    [13.115912, 77.635982],
    [13.115935, 77.636357],
  ]),
  createEdge('amber-4', 'food-court', 'nandini-point', 'amber', [
    [13.115935, 77.636357],
    [13.115912, 77.635982],
    [13.115886, 77.635564],
    [13.116098, 77.635474],
  ]),
  createEdge('amber-5', 'nandini-point', 'saugandhika', 'amber', [
    [13.116098, 77.635474],
    [13.116087, 77.635549],
    [13.115886, 77.635564],
    [13.115603, 77.63518],
  ]),
  createEdge('amber-6', 'food-court', 'boys-hostels', 'amber', [
    [13.115935, 77.636357],
    [13.115961, 77.636783],
    [13.1156, 77.63695],
  ]),
  createEdge('amber-7', 'boys-hostels', 'girls-hostels', 'amber', [
    [13.1156, 77.63695],
    [13.115335, 77.637012],
  ]),
  createEdge('amber-8', 'boys-hostels', 'gate-2', 'amber', [
    [13.1156, 77.63695],
    [13.115961, 77.636783],
    [13.117084, 77.637339],
  ]),

  // Purple Line — East Campus & Wellness
  createEdge('purple-1', 'library', 'food-court', 'purple', [
    [13.11463, 77.635293],
    [13.114937, 77.635293],
    [13.114952, 77.635634],
    [13.115335, 77.635605],
    [13.115886, 77.635564],
    [13.115912, 77.635982],
    [13.115935, 77.636357],
  ]),
  createEdge('purple-2', 'food-court', 'girls-hostels', 'purple', [
    [13.115935, 77.636357],
    [13.115396, 77.6364],
    [13.115335, 77.637012],
  ]),
  createEdge('purple-3', 'girls-hostels', 'health-centre', 'purple', [
    [13.115335, 77.637012],
    [13.115108, 77.63698],
    [13.114734, 77.636766],
  ]),
  createEdge('purple-4', 'health-centre', 'rbs-block', 'purple', [
    [13.114734, 77.636766],
    [13.1145, 77.636472],
    [13.11429, 77.636435],
  ]),
];

export const STATION_BY_ID: Record<string, Station> = Object.fromEntries(
  STATIONS.map((s) => [s.id, s])
);

export const POPULAR_SPOTS = [
  { id: 'main-gate', label: 'Main Gate' },
  { id: 'sv-block', label: 'Rangasthala' },
  { id: 'library', label: 'Library' },
  { id: 'food-court', label: 'Food Court' },
  { id: 'admin-block', label: 'Admin' },
  { id: 'sports-ground', label: 'Sports' },
];
