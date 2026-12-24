import { Trail } from './trek';

export const INDIA_TRENDING_TRAILS: Trail[] = [
  {
    id: '1',
    name: 'Kedarkantha Ridge',
    location: 'SANKRI · UTTARAKHAND',
    tagline: 'Pine camps & 360° snow peaks',
    difficulty: 'Moderate',
    distance: '20 km',
    duration: '5 days',
    elevation: '3,810 m',
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '2',
    name: 'Triund Ridge',
    location: 'MCLEODGANJ · HIMACHAL',
    tagline: 'Dhauladhar walls, weekend climb',
    difficulty: 'Easy',
    distance: '14 km',
    duration: '2 days',
    elevation: '2,850 m',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '3',
    name: 'Hampta Pass',
    location: 'MANALI · HIMACHAL',
    tagline: 'Green valley to Spiti desert',
    difficulty: 'Moderate',
    distance: '26 km',
    duration: '5 days',
    elevation: '4,270 m',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '4',
    name: 'Kashmir Great Lakes',
    location: 'SONAMARG · KASHMIR & LADAKH',
    tagline: 'Seven glacial lakes & high passes',
    difficulty: 'Hard',
    distance: '72 km',
    duration: '7 days',
    elevation: '4,190 m',
    image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80',
  },
];

export const DISCOVERY_STATS = [
  { value: '42', label: 'MAPPED ROUTES' },
  { value: '03', label: 'HIMALAYAN REGIONS' },
  { value: '120+', label: 'ACTIVE CREWS' },
  { value: '18', label: 'WINTER DEPARTURES' },
] as const;

export interface TrailAlert {
  id: string;
  status: 'OPEN' | 'CAUTION' | 'PERMIT';
  trail: string;
  note: string;
}

export const TRAIL_ALERTS: TrailAlert[] = [
  {
    id: 'a1',
    status: 'OPEN',
    trail: 'Kedarkantha · Sankri',
    note: 'Fresh snow above 3,000 m. Microspikes recommended past Juda ka Talab.',
  },
  {
    id: 'a2',
    status: 'CAUTION',
    trail: 'Rohtang & Hampta',
    note: 'High-pass crossings closed for winter; open window resumes June 2027.',
  },
  {
    id: 'a3',
    status: 'PERMIT',
    trail: 'Kashmir Great Lakes',
    note: 'Carry valid govt ID for Sonamarg checkpost and forest entry permits.',
  },
];

export interface SeasonalPick {
  id: string;
  slug: string;
  name: string;
  region: string;
  elevation: string;
  duration: string;
  tag: string;
}

export const WINTER_SEASONAL_PICKS: SeasonalPick[] = [
  {
    id: 's1',
    slug: 'kuari-pass-curzon-trail',
    name: 'Kuari Pass',
    region: 'JOSHIMATH · UTTARAKHAND',
    elevation: '3,876 m',
    duration: '6 days',
    tag: 'Nanda Devi views',
  },
  {
    id: 's2',
    slug: 'nag-tibba-summit',
    name: 'Nag Tibba',
    region: 'PANTWARI · UTTARAKHAND',
    elevation: '3,022 m',
    duration: '2 days',
    tag: 'Best weekend snow',
  },
  {
    id: 's3',
    slug: 'brahmatal-lake',
    name: 'Brahmatal',
    region: 'LOHAJUNG · UTTARAKHAND',
    elevation: '3,734 m',
    duration: '6 days',
    tag: 'Frozen alpine lake',
  },
];
