import { create } from 'zustand';
import dayjs from 'dayjs';
import { Trail } from '../data/trek';

export interface TrailTemplate extends Trail {
  slug: string;
  region: 'Uttarakhand' | 'Himachal' | 'Kashmir & Ladakh';
  defaultMeetingPoint: string;
  defaultMeetTime: string;
  defaultWeatherCutoff: string;
}

export interface ExpeditionDeparture {
  id: string;
  trailId: string;
  sourceExpeditionId?: string;
  expeditionDate: string; // YYYY-MM-DD
  meetTimeLabel: string;
  meetingPoint: string;
  weatherCutoffNote: string;
  organizerUserId: string;
  organizerName: string;
  maxCrewSize: number;
  confirmedCrew: number;
  status: 'Upcoming' | 'Planning' | 'Completed' | 'Cancelled';
  inviteCode: string;
  chatRoomId: string;
}

export interface CloneDepartureInput {
  trailId: string;
  sourceExpeditionId?: string;
  expeditionDate: string;
  meetTimeLabel: string;
  meetingPoint: string;
  weatherCutoffNote: string;
  organizerUserId: string;
  organizerName: string;
}

export interface DepartureSummary {
  upcomingCount: number;
  nextDateLabel: string | null;
  openSeatsTotal: number;
}

export const TRAIL_TEMPLATES: TrailTemplate[] = [
  {
    id: 'trail-kedarkantha',
    slug: 'kedarkantha-ridge',
    name: 'Kedarkantha Ridge',
    location: 'SANKRI · UTTARAKHAND',
    region: 'Uttarakhand',
    tagline: 'Pine camps & 360° snow peaks',
    difficulty: 'Moderate',
    distance: '20 km',
    duration: '5 days',
    elevation: '3,810 m',
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80',
    defaultMeetingPoint: 'Sankri Base Camp · GMVN Gate',
    defaultMeetTime: '06:30 IST · Start before morning frost',
    defaultWeatherCutoff: 'Day 1 18:00 check. No summit push in blizzard or <50 m visibility.',
  },
  {
    id: 'trail-triund',
    slug: 'triund-ridge',
    name: 'Triund Ridge',
    location: 'MCLEODGANJ · HIMACHAL',
    region: 'Himachal',
    tagline: 'Dhauladhar walls, weekend climb',
    difficulty: 'Easy',
    distance: '14 km',
    duration: '2 days',
    elevation: '2,850 m',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
    defaultMeetingPoint: 'Gallu Devi Temple Trailhead',
    defaultMeetTime: '08:00 IST · Check-in at forest post',
    defaultWeatherCutoff: 'Evening ridge check 17:00 IST. Descend to Magic View in lightning.',
  },
  {
    id: 'trail-hampta',
    slug: 'hampta-pass',
    name: 'Hampta Pass',
    location: 'MANALI · HIMACHAL',
    region: 'Himachal',
    tagline: 'Green valley to Spiti desert',
    difficulty: 'Moderate',
    distance: '26 km',
    duration: '5 days',
    elevation: '4,270 m',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80',
    defaultMeetingPoint: 'Jobra Bridge · Near Manali',
    defaultMeetTime: '07:00 IST · Briefing & load check',
    defaultWeatherCutoff: 'Pass crossing decision 05:30 IST based on Balu ka Ghera wind.',
  },
  {
    id: 'trail-kgl',
    slug: 'kashmir-great-lakes',
    name: 'Kashmir Great Lakes',
    location: 'SONAMARG · KASHMIR & LADAKH',
    region: 'Kashmir & Ladakh',
    tagline: 'Seven glacial lakes & high passes',
    difficulty: 'Hard',
    distance: '72 km',
    duration: '7 days',
    elevation: '4,190 m',
    image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80',
    defaultMeetingPoint: 'Shitkadi Checkpost · Sonamarg',
    defaultMeetTime: '06:00 IST · Permit & ID verification',
    defaultWeatherCutoff: 'Army checkpost clearance & 18:00 weather briefing nightly.',
  },
];

const INITIAL_DEPARTURES: ExpeditionDeparture[] = [
  // Kedarkantha (3 upcoming departures)
  {
    id: 'dep-kk-1',
    trailId: 'trail-kedarkantha',
    expeditionDate: '2026-12-26',
    meetTimeLabel: '06:30 IST · Start before morning frost',
    meetingPoint: 'Sankri Base Camp · GMVN Gate',
    weatherCutoffNote: 'Friday 18:00 weather check. Alex confirms here.',
    organizerUserId: 'org-alex',
    organizerName: 'Alex',
    maxCrewSize: 6,
    confirmedCrew: 4,
    status: 'Upcoming',
    inviteCode: 'KK2601',
    chatRoomId: 'chat-dep-kk-1',
  },
  {
    id: 'dep-kk-2',
    trailId: 'trail-kedarkantha',
    sourceExpeditionId: 'dep-kk-1',
    expeditionDate: '2027-01-02',
    meetTimeLabel: '07:00 IST · Morning tea & gear check',
    meetingPoint: 'Sankri Main Market Taxi Stand',
    weatherCutoffNote: 'Snowfall cutoff: 17:00 IST prior evening.',
    organizerUserId: 'org-maya',
    organizerName: 'Maya',
    maxCrewSize: 6,
    confirmedCrew: 6,
    status: 'Upcoming',
    inviteCode: 'KK0202',
    chatRoomId: 'chat-dep-kk-2',
  },
  {
    id: 'dep-kk-3',
    trailId: 'trail-kedarkantha',
    sourceExpeditionId: 'dep-kk-1',
    expeditionDate: '2027-01-09',
    meetTimeLabel: '06:00 IST · Early alpine departure',
    meetingPoint: 'Sankri Forest Checkpost',
    weatherCutoffNote: 'Rohan confirms 24h before trailhead meet.',
    organizerUserId: 'org-rohan',
    organizerName: 'Rohan',
    maxCrewSize: 6,
    confirmedCrew: 1,
    status: 'Upcoming',
    inviteCode: 'KK0903',
    chatRoomId: 'chat-dep-kk-3',
  },
  // Triund (2 upcoming)
  {
    id: 'dep-tr-1',
    trailId: 'trail-triund',
    expeditionDate: '2026-12-27',
    meetTimeLabel: '08:00 IST · Check-in at forest post',
    meetingPoint: 'Gallu Devi Temple Trailhead',
    weatherCutoffNote: 'Clear sky check by 19:00 Saturday.',
    organizerUserId: 'org-alex',
    organizerName: 'Alex',
    maxCrewSize: 6,
    confirmedCrew: 3,
    status: 'Upcoming',
    inviteCode: 'TR2701',
    chatRoomId: 'chat-dep-tr-1',
  },
  {
    id: 'dep-tr-2',
    trailId: 'trail-triund',
    sourceExpeditionId: 'dep-tr-1',
    expeditionDate: '2027-01-03',
    meetTimeLabel: '07:30 IST · Sunrise ridge group',
    meetingPoint: 'Dharamkot Upper Cafe Junction',
    weatherCutoffNote: 'Carry wind shell above 2,500 m.',
    organizerUserId: 'org-tess',
    organizerName: 'Tess',
    maxCrewSize: 6,
    confirmedCrew: 5,
    status: 'Upcoming',
    inviteCode: 'TR0302',
    chatRoomId: 'chat-dep-tr-2',
  },
  // Hampta Pass (1 upcoming, 1 planning)
  {
    id: 'dep-hp-1',
    trailId: 'trail-hampta',
    expeditionDate: '2027-01-16',
    meetTimeLabel: '07:00 IST · Load check',
    meetingPoint: 'Jobra Bridge · Near Manali',
    weatherCutoffNote: 'Pass decision at Balu ka Ghera camp.',
    organizerUserId: 'org-jonas',
    organizerName: 'Jonas',
    maxCrewSize: 6,
    confirmedCrew: 2,
    status: 'Upcoming',
    inviteCode: 'HP1601',
    chatRoomId: 'chat-dep-hp-1',
  },
  // Kashmir Great Lakes (1 upcoming)
  {
    id: 'dep-kgl-1',
    trailId: 'trail-kgl',
    expeditionDate: '2027-01-23',
    meetTimeLabel: '06:00 IST · Permit verification',
    meetingPoint: 'Shitkadi Checkpost · Sonamarg',
    weatherCutoffNote: 'Carry original govt ID & permits.',
    organizerUserId: 'org-maya',
    organizerName: 'Maya',
    maxCrewSize: 6,
    confirmedCrew: 4,
    status: 'Upcoming',
    inviteCode: 'KGL231',
    chatRoomId: 'chat-dep-kgl-1',
  },
];

export const getTrailBySlug = (slug?: string): TrailTemplate | undefined => {
  if (!slug) return undefined;
  const normalized = slug.toLowerCase();
  return TRAIL_TEMPLATES.find(
    (t) =>
      t.slug === normalized ||
      t.slug.startsWith(normalized) ||
      normalized.startsWith(t.slug.split('-')[0])
  );
};

export const getTrailDepartureSummary = (
  departures: ExpeditionDeparture[],
  trailId: string
): DepartureSummary => {
  const active = departures
    .filter((d) => d.trailId === trailId && d.status === 'Upcoming')
    .sort((a, b) => a.expeditionDate.localeCompare(b.expeditionDate));

  if (active.length === 0) {
    return { upcomingCount: 0, nextDateLabel: null, openSeatsTotal: 0 };
  }

  return {
    upcomingCount: active.length,
    nextDateLabel: dayjs(active[0].expeditionDate).format('DD MMM'),
    openSeatsTotal: active.reduce(
      (sum, d) => sum + Math.max(0, d.maxCrewSize - d.confirmedCrew),
      0
    ),
  };
};

interface ExpeditionsStoreState {
  departures: ExpeditionDeparture[];
  cloneExpedition: (
    input: CloneDepartureInput
  ) => { ok: boolean; departure?: ExpeditionDeparture; error?: string };
  adjustConfirmedCrew: (departureId: string, delta: 1 | -1) => void;
}

const randomCode = () => Math.random().toString(36).slice(2, 8).toUpperCase();

export const expeditionsStore = create<ExpeditionsStoreState>()((set, get) => ({
  departures: INITIAL_DEPARTURES,

  cloneExpedition: (input) => {
    // Enforce UNIQUE (trail_id, organizer_user_id, expedition_date)
    const duplicate = get().departures.find(
      (d) =>
        d.trailId === input.trailId &&
        d.organizerUserId === input.organizerUserId &&
        d.expeditionDate === input.expeditionDate &&
        d.status !== 'Cancelled'
    );

    if (duplicate) {
      return {
        ok: false,
        error: `You already have an expedition for this trail on ${dayjs(
          input.expeditionDate
        ).format('DD MMM YYYY')}. Pick a different date.`,
      };
    }

    const id = `dep-${Date.now()}`;
    const newDeparture: ExpeditionDeparture = {
      id,
      trailId: input.trailId,
      sourceExpeditionId: input.sourceExpeditionId,
      expeditionDate: input.expeditionDate,
      meetTimeLabel: input.meetTimeLabel.trim(),
      meetingPoint: input.meetingPoint.trim(),
      weatherCutoffNote: input.weatherCutoffNote.trim(),
      organizerUserId: input.organizerUserId,
      organizerName: input.organizerName,
      maxCrewSize: 6,
      confirmedCrew: 1,
      status: 'Upcoming',
      inviteCode: randomCode(),
      chatRoomId: `chat-${id}`,
    };

    set((state) => ({
      departures: [...state.departures, newDeparture].sort((a, b) =>
        a.expeditionDate.localeCompare(b.expeditionDate)
      ),
    }));

    return { ok: true, departure: newDeparture };
  },

  adjustConfirmedCrew: (departureId, delta) =>
    set((state) => ({
      departures: state.departures.map((d) => {
        if (d.id !== departureId) return d;
        const next = Math.max(0, Math.min(d.maxCrewSize, d.confirmedCrew + delta));
        return { ...d, confirmedCrew: next };
      }),
    })),
}));
