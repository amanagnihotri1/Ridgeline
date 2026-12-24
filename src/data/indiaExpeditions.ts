export type ExpeditionStatus = 'Upcoming' | 'Planning' | 'Completed' | 'Cancelled';
export type DepartureWindow = 'Anytime' | 'Next 7 days' | 'Next 30 days' | 'Pick dates';
export type IndiaTrekRegion = 'All India' | 'Uttarakhand' | 'Himachal' | 'Kashmir & Ladakh';
export type TrekDifficulty = 'Any difficulty' | 'Easy' | 'Moderate' | 'Challenging';
export type TrekDuration = 'Any duration' | 'Weekend (2–3d)' | '4–6 days' | '7+ days';
export type CrewRole = 'Any role' | 'Organizer' | 'Crew member';

export interface ExpeditionFilterState {
  status: ExpeditionStatus;
  departure: DepartureWindow;
  region: IndiaTrekRegion;
  difficulty: TrekDifficulty;
  duration: TrekDuration;
  role: CrewRole;
  dateRange: [string | null, string | null];
}

export interface IndiaExpedition {
  id: string;
  slug: string;
  title: string;
  trailName: string;
  locationLabel: string;
  region: Exclude<IndiaTrekRegion, 'All India'>;
  status: ExpeditionStatus;
  departureBucket: 'Next 7 days' | 'Next 30 days' | 'Later';
  difficulty: Exclude<TrekDifficulty, 'Any difficulty'>;
  durationCategory: Exclude<TrekDuration, 'Any duration'>;
  durationLabel: string;
  elevationLabel: string;
  distanceLabel: string;
  dateLabel: string;
  role: Exclude<CrewRole, 'Any role'>;
  confirmedCrew: number;
  maxCrew: number;
  image: string;
}

export const DEFAULT_EXPEDITION_FILTERS: ExpeditionFilterState = {
  status: 'Upcoming',
  departure: 'Anytime',
  region: 'All India',
  difficulty: 'Any difficulty',
  duration: 'Any duration',
  role: 'Any role',
  dateRange: [null, null],
};

export interface FilterSectionConfig {
  key: Exclude<keyof ExpeditionFilterState, 'dateRange'>;
  code: string;
  label: string;
  options: readonly string[];
  spanLastOption?: boolean;
}

export const EXPEDITION_FILTER_SECTIONS: readonly FilterSectionConfig[] = [
  { key: 'status', code: '01', label: 'EXPEDITION STATUS', options: ['Upcoming', 'Planning', 'Completed', 'Cancelled'] },
  { key: 'departure', code: '02', label: 'DEPARTURE', options: ['Anytime', 'Next 7 days', 'Next 30 days', 'Pick dates'] },
  { key: 'region', code: '03', label: 'REGION', options: ['All India', 'Uttarakhand', 'Himachal', 'Kashmir & Ladakh'] },
  { key: 'difficulty', code: '04', label: 'DIFFICULTY', options: ['Any difficulty', 'Easy', 'Moderate', 'Challenging'] },
  { key: 'duration', code: '05', label: 'DURATION', options: ['Any duration', 'Weekend (2–3d)', '4–6 days', '7+ days'] },
  // { key: 'role', code: '06', label: 'YOUR ROLE', options: ['Any role', 'Organizer', 'Crew member'], spanLastOption: true },
];

export const INDIA_EXPEDITIONS: IndiaExpedition[] = [
  {
    id: 'ind-1',
    slug: 'kedarkantha-summit',
    title: 'Kedarkantha summit crew',
    trailName: 'Kedarkantha Ridge',
    locationLabel: 'SANKRI · UTTARAKHAND',
    region: 'Uttarakhand',
    status: 'Upcoming',
    departureBucket: 'Next 7 days',
    difficulty: 'Moderate',
    durationCategory: '4–6 days',
    durationLabel: '5 days',
    elevationLabel: '3,810 m',
    distanceLabel: '20 km',
    dateLabel: '19 Dec 2026',
    role: 'Organizer',
    confirmedCrew: 4,
    maxCrew: 6,
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'ind-2',
    slug: 'triund-ridge-loop',
    title: 'Triund & Snowline camp',
    trailName: 'Triund Ridge',
    locationLabel: 'MCLEODGANJ · HIMACHAL',
    region: 'Himachal',
    status: 'Upcoming',
    departureBucket: 'Next 7 days',
    difficulty: 'Easy',
    durationCategory: 'Weekend (2–3d)',
    durationLabel: '2 days',
    elevationLabel: '2,850 m',
    distanceLabel: '14 km',
    dateLabel: '14 Dec 2026',
    role: 'Crew member',
    confirmedCrew: 5,
    maxCrew: 8,
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'ind-3',
    slug: 'hampta-pass-traverse',
    title: 'Hampta Pass to Chandratal',
    trailName: 'Hampta Pass',
    locationLabel: 'MANALI · HIMACHAL',
    region: 'Himachal',
    status: 'Planning',
    departureBucket: 'Next 30 days',
    difficulty: 'Moderate',
    durationCategory: '4–6 days',
    durationLabel: '5 days',
    elevationLabel: '4,270 m',
    distanceLabel: '26 km',
    dateLabel: '04 Jan 2027',
    role: 'Organizer',
    confirmedCrew: 3,
    maxCrew: 6,
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'ind-4',
    slug: 'kashmir-great-lakes',
    title: 'Kashmir Great Lakes traverse',
    trailName: 'Vishansar – Gangabal',
    locationLabel: 'SONAMARG · KASHMIR & LADAKH',
    region: 'Kashmir & Ladakh',
    status: 'Upcoming',
    departureBucket: 'Next 30 days',
    difficulty: 'Challenging',
    durationCategory: '7+ days',
    durationLabel: '7 days',
    elevationLabel: '4,190 m',
    distanceLabel: '72 km',
    dateLabel: '28 Dec 2026',
    role: 'Crew member',
    confirmedCrew: 4,
    maxCrew: 6,
    image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'ind-5',
    slug: 'kuari-pass-curzon-trail',
    title: 'Kuari Pass winter ridge',
    trailName: 'Kuari Pass',
    locationLabel: 'JOSHIMATH · UTTARAKHAND',
    region: 'Uttarakhand',
    status: 'Upcoming',
    departureBucket: 'Next 30 days',
    difficulty: 'Moderate',
    durationCategory: '4–6 days',
    durationLabel: '6 days',
    elevationLabel: '3,876 m',
    distanceLabel: '33 km',
    dateLabel: '26 Dec 2026',
    role: 'Organizer',
    confirmedCrew: 4,
    maxCrew: 6,
    image: 'https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'ind-6',
    slug: 'markha-valley-circuit',
    title: 'Markha Valley high passes',
    trailName: 'Kongmaru La Circuit',
    locationLabel: 'LEH · KASHMIR & LADAKH',
    region: 'Kashmir & Ladakh',
    status: 'Completed',
    departureBucket: 'Later',
    difficulty: 'Challenging',
    durationCategory: '7+ days',
    durationLabel: '8 days',
    elevationLabel: '5,260 m',
    distanceLabel: '65 km',
    dateLabel: '12 Sep 2026',
    role: 'Crew member',
    confirmedCrew: 6,
    maxCrew: 6,
    image: 'https://images.unsplash.com/photo-1464278533981-50106e6176b1?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'ind-7',
    slug: 'nag-tibba-summit',
    title: 'Nag Tibba pine ridge',
    trailName: 'Nag Tibba',
    locationLabel: 'PANTWARI · UTTARAKHAND',
    region: 'Uttarakhand',
    status: 'Completed',
    departureBucket: 'Later',
    difficulty: 'Easy',
    durationCategory: 'Weekend (2–3d)',
    durationLabel: '2 days',
    elevationLabel: '3,022 m',
    distanceLabel: '16 km',
    dateLabel: '18 Oct 2026',
    role: 'Organizer',
    confirmedCrew: 5,
    maxCrew: 5,
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'ind-8',
    slug: 'pin-parvati-pass',
    title: 'Pin Parvati glacier push',
    trailName: 'Pin Parvati Pass',
    locationLabel: 'KULLU – SPITI · HIMACHAL',
    region: 'Himachal',
    status: 'Cancelled',
    departureBucket: 'Later',
    difficulty: 'Challenging',
    durationCategory: '7+ days',
    durationLabel: '10 days',
    elevationLabel: '5,319 m',
    distanceLabel: '110 km',
    dateLabel: '02 Aug 2026',
    role: 'Crew member',
    confirmedCrew: 2,
    maxCrew: 6,
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80',
  },
];
