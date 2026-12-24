export interface HotspotPin {
  id: string;
  title: string;
  type: 'photo' | 'water' | 'campsite';
  coordinates: [number, number]; // [lng, lat]
  description: string;
  image?: string;
}

export interface ITrek {
  id: string;
  name: string;
  region: 'Himachal Pradesh' | 'Uttarakhand' | 'Ladakh' | 'Western Ghats';
  difficulty: 'Easy' | 'Moderate' | 'Extreme';
  durationDays: number;
  maxAltitudeFeet: number;
  bestSeasons: ('Winter' | 'Spring' | 'Summer' | 'Monsoon' | 'Autumn')[];
  baseCampTempC: number;
  maxGroupSize: number;
  waterSourcesCount: number;
  photoHotspotsCount: number;
  image: string;
  description: string;
  hotspots: HotspotPin[];
  trailCoordinates: [number, number][];
}

export const MOCK_TREKS: ITrek[] = [
  {
    id: '1',
    name: 'Kedarkantha Trek',
    region: 'Uttarakhand',
    difficulty: 'Moderate',
    durationDays: 5,
    maxAltitudeFeet: 12500,
    bestSeasons: ['Winter', 'Spring'],
    baseCampTempC: -4,
    maxGroupSize: 8,
    waterSourcesCount: 4,
    photoHotspotsCount: 6,
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80',
    description: 'Famous winter summit trek featuring pristine pine forests and 360-degree Himalayan peak views.',
    hotspots: [
      { id: 'h1', title: 'Sunset Ridge Peak', type: 'photo', coordinates: [78.1828, 30.5222], description: 'Golden hour view of Swargarohini peaks.' },
      { id: 'h2', title: 'Juda ka Talab Stream', type: 'water', coordinates: [78.1901, 30.5280], description: 'Frozen glacial lake with natural water stream.' }
    ],
    trailCoordinates: [
      [78.1810, 30.5210], [78.1828, 30.5222], [78.1850, 30.5240], [78.1901, 30.5280]
    ]
  },
  {
    id: '2',
    name: 'Triund Ridge',
    region: 'Himachal Pradesh',
    difficulty: 'Easy',
    durationDays: 2,
    maxAltitudeFeet: 9350,
    bestSeasons: ['Spring', 'Summer', 'Autumn', 'Winter'],
    baseCampTempC: 12,
    maxGroupSize: 10,
    waterSourcesCount: 2,
    photoHotspotsCount: 5,
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
    description: 'An accessible ridge trail overlooking the majestic Dhauladhar range and Kangra valley.',
    hotspots: [
      { id: 'h3', title: 'Magic View Café', type: 'photo', coordinates: [76.3210, 32.2410], description: 'Best panoramic night sky photography spot.' }
    ],
    trailCoordinates: [
      [76.3100, 32.2300], [76.3210, 32.2410]
    ]
  },
  {
    id: '3',
    name: 'Roopkund Skeleton Lake',
    region: 'Uttarakhand',
    difficulty: 'Extreme',
    durationDays: 8,
    maxAltitudeFeet: 15750,
    bestSeasons: ['Summer', 'Autumn'],
    baseCampTempC: -8,
    maxGroupSize: 6,
    waterSourcesCount: 7,
    photoHotspotsCount: 10,
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80',
    description: 'Legendary high-altitude glacial lake trek known for mysterious human skeletal remains and sheer vertical ridges.',
    hotspots: [],
    trailCoordinates: [[79.3100, 30.2300]]
  }
];

export const SliderData = [
  {
    id: 1,
    pillText: "The September Pick",
    Coordinates: ["46°36′N", "11°43′E"],
    city: "Dehradun",
    country: "India",
    mountainsImage:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b",
    title: "Walk the edge of Seceda.",
    subTitle:
      "A ridgeline above the ordinary. Meadows, limestone spires, and a little perspective.",
    buttonText: "Explore Seceda",
    trekDetail: {
      onThetrail: "12.5km",
      highPoint: "2519",
      bestWindow: { start: "June", end: "October" },
    },
  },
  {
    id: 2,
    pillText: "The Mountain Escape",
    Coordinates: ["30°27′N", "78°06′E"],
    city: "Mussoorie",
    country: "India",
    mountainsImage:
      "https://images.unsplash.com/photo-1454496522488-7a8e488e8606",
    title: "Find your way to the clouds.",
    subTitle:
      "Winding mountain trails, misty forests, and panoramic views that make every step worthwhile.",
    buttonText: "Explore Mussoorie",
    trekDetail: {
      onThetrail: "8km",
      highPoint: "2200",
      bestWindow: { start: "March", end: "June" },
    },
  },
  {
    id: 3,
    pillText: "The Alpine Escape",
    Coordinates: ["46°51′N", "9°31′E"],
    city: "Davos",
    country: "Switzerland",
    mountainsImage:
      "https://images.unsplash.com/photo-1464278533981-50106e6176b1",
    title: "Discover the beauty of the Alps.",
    subTitle:
      "Alpine meadows, dramatic peaks, and peaceful trails that take you far beyond the everyday.",
    buttonText: "Explore Davos",
    trekDetail: {
      onThetrail: "10km",
      highPoint: "2844",
      bestWindow: { start: "June", end: "September" },
    },
  },
  {
    id: 4,
    pillText: "The Himalayan Trail",
    Coordinates: ["30°44′N", "79°36′E"],
    city: "Auli",
    country: "India",
    mountainsImage:
      "https://images.unsplash.com/photo-1464278533981-50106e6176b1",
    title: "Chase the silence of the mountains.",
    subTitle:
      "Walk through pine forests and open meadows, with breathtaking Himalayan peaks on the horizon.",
    buttonText: "Explore Auli",
    trekDetail: {
      onThetrail: "9km",
      highPoint: "3050",
      bestWindow: { start: "April", end: "June" },
    },
  },
  {
    id: 5,
    pillText: "The Wild Frontier",
    Coordinates: ["27°59′N", "86°55′E"],
    city: "Namche Bazaar",
    country: "Nepal",
    mountainsImage:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b",
    title: "Step into the shadow of Everest.",
    subTitle:
      "Ancient mountain trails, rugged landscapes, and unforgettable views in the heart of the Himalayas.",
    buttonText: "Explore Everest",
    trekDetail: {
      onThetrail: "6km",
      highPoint: "3880",
      bestWindow: { start: "March", end: "May" },
    },
  },
];

export const TREKS_DATA: Trek[] = [
  {
    id: 1,
    title: 'Seceda ridgeline',
    subtitle: 'Ridge walks & golden-hour peaks',
    location: 'VAL GARDENA',
    region: 'SOUTH TYROL',
    difficulty: 'Moderate',
    isBookmarked: false,
    distanceKm: 12.5,
    durationHours: '5-6 hr',
    elevationGainM: 2519,
    imageUrl: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb',
  },
  {
    id: 2,
    title: 'Lago di Sorapis',
    subtitle: 'Turquoise water, wild limestone',
    location: 'CORTINA',
    region: 'VENETO',
    isBookmarked: false,
    difficulty: 'Moderate',
    distanceKm: 13.2,
    durationHours: '5-6 hr',
    elevationGainM: 1923,
    imageUrl: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470',
  },
];
export interface Trek {
  id: number;
  title: string;
  subtitle: string;
  location: string;
  region: string;
  difficulty: 'Easy' | 'Moderate' | 'Hard';
  distanceKm: number;
  durationHours: string;
  elevationGainM: number;
  imageUrl: string;
  isBookmarked: boolean;
}

export interface Trail {
  id: string;
  name: string;
  location: string;
  tagline: string;
  difficulty: 'Easy' | 'Moderate' | 'Hard';
  distance: string;
  duration: string;
  elevation: string;
  image: string;
}

export interface Expedition {
  id: string;
  title: string;
  date: string;
  spotsFilled: number;
  totalSpots: number;
  daysRemaining: number;
}
export interface PackingItem {
  id: string;
  name: string;
  note: string;
  packed: boolean;
  tag?: string;
}

export interface PhotoSpot {
  id: string;
  title: string;
  subtitle: string;
  bestTime: string;
  focalLength: string;
  description: string;
  imageUrl: string;
}

export interface WaterSource {
  id: string;
  name: string;
  km: string;
  type: string;
  note: string;
}

export type UserRole = 'hiker' | 'organizer';

export interface userData {
  user: Record<string, any> | null;
  isAuthenticated: boolean;
  savedTrailIds: string[];
  login: (user: Record<string, any>, isAuthenticated: boolean) => void;
  logout: () => void;
  toggleSavedTrail: (trailId: string) => void;
}
export interface homeStoreType{
  featureHeroData:[Object] | [];
   
}
export interface field_guideStoreType{
 
}
export interface expedition_store_type{
expedition_data:Object | null,
overView:{}

}
export interface CrewMember {
  id: string;
  name: string;
  initials: string;
  role: string;
  title: string;
  packedStatus: string;
  isHost?: boolean;
}

export interface ChatMessage {
  id: string;
  author: string;
  time: string;
  text: string;
  systemTag?: string;
}
export interface TrailReview {
  id: string;
  trailId: string;
  trailName: string;
  userName: string;
  userInitials: string;
  rating: number; // 1 to 5 stars
  date: string;
  userAvatar:string;
  seasonHiked: string;
  title: string;
  comment: string;
  helpfulCount: number;
  verifiedHiker: boolean;
  tags: string[];
}