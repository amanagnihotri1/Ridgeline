import React, { useState } from 'react';
import { 
  Button, 
  Badge, 
  Tabs, 
  Checkbox, 
  Progress 
} from '@mantine/core';
import { PackingItem, PhotoSpot, WaterSource} from '../../data/trek';
import styles from './FieldGuide.module.scss';
import { useNavigate, useParams, Link } from 'react-router-dom';
import dayjs from 'dayjs';
import { Copy, Camera, Compass, Backpack, Clock, Aperture, Droplets } from 'lucide-react';
import { TrailWeather } from '../../Component/trails/TrailWeather/TrailWeather';
import { userStore } from '../../store/userStore';
import { AuthBlurGate } from '../../Component/layouts/AuthBlurGate/AuthBlurGate';
import { Footer } from '../../Component/trails/Footer/Footer';
import ImageViewer, { ViewerImage } from '../../Component/trails/ImageViewer/ImageViewer';
import { CloneExpeditionModal } from '../../Component/expeditions/CloneExpeditionModal/CloneExpeditionModal';
import {
  TRAIL_TEMPLATES,
  expeditionsStore,
  getTrailBySlug,
} from '../../store/expeditionsStore';
const INITIAL_CHECKLIST: PackingItem[] = [
  { id: '1', name: 'Trail boots', note: 'Grip for loose limestone', packed: true },
  { id: '2', name: 'Waterproof shell', note: 'Wind + sudden showers', packed: true },
  { id: '3', name: '2 L water + treatment', note: 'Filter at Seceda/Pala', packed: true },
  { id: '4', name: 'Offline map + power bank', note: 'Downloaded map file loaded', packed: true },
  { id: '5', name: 'First aid kit + sun protection', note: 'Sun screen 50+, medication', packed: true },
  { id: '6', name: 'Insulated jacket', note: 'Cold ridges above 2,000 m', packed: false, tag: 'HIGH' },
  { id: '7', name: 'Warm gloves + beanie', note: 'Summit ridge wind chill', packed: false, tag: 'HIGH' },
  { id: '8', name: 'Headlamp', note: 'Start or September twilight', packed: false, tag: 'HIGH' },
  { id: '9', name: 'Emergency bivy', note: 'High altitude safety category', packed: false, tag: 'HIGH' },
];

const PHOTO_SPOTS: PhotoSpot[] = [
  {
    id: '1',
    title: 'The Odle ridgeline',
    subtitle: 'Face east · 24-35 mm',
    bestTime: '06:30-08:30 · September',
    focalLength: '24-35 mm',
    description: 'Shoot from the marked ridge path for layered spires. Keep well back from the drop; no shot is worth the edge.',
    imageUrl: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: '2',
    title: 'Pieralongia meadows',
    subtitle: 'Face northeast · 35-50 mm',
    bestTime: '15:00-16:30 · September',
    focalLength: '35-50 mm',
    description: 'Frame the twin rock towers through the meadow. Use the trail as a leading line; leave fenced pasture undisturbed.',
    imageUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: '3',
    title: 'Col Raiser upper bend',
    subtitle: 'Face north · 16-24 mm',
    bestTime: '07:15-09:00 · September',
    focalLength: '16-24 mm',
    description: 'Wide alpine bowl view right after stepping off the first switchback; great for leading trail lines and low morning mist.',
    imageUrl: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: '4',
    title: 'Rifugio Firenze terrace',
    subtitle: 'Face northwest · 50-85 mm',
    bestTime: '16:45-18:00 · September',
    focalLength: '50-85 mm',
    description: 'Compressed golden-hour glow hitting the vertical limestone walls during the descent loop back toward camp.',
    imageUrl: 'https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&w=800&q=80'
  }
];

const WATER_SOURCES: WaterSource[] = [
  {
    id: '1',
    name: 'Rifugio Firenze',
    km: '6.8',
    type: 'STAFF CONFIRMATION',
    note: 'Tested hut tap or purchased water when open. Ask staff whether the tap is currently potable; treat if uncertain. Verify opening hours.'
  },
  {
    id: '2',
    name: 'Pasture stream',
    km: '6.4',
    type: 'UNTREATED · SEASONAL',
    note: 'Flow may be low or dry in September. Livestock graze upstream. Never drink untreated; filter and disinfect following device instructions.'
  }
];

const GALLERY_PHOTOS: ViewerImage[] = [
  {
    url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1600&q=80',
    caption: 'Seceda ridgeline · Morning light over the valley',
  },
  {
    url: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1600&q=80',
    caption: 'Alpine lake approach along the lower trail',
  },
  {
    url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1600&q=80',
    caption: 'The Odle limestone spires above 2,400 m',
  },
  {
    url: 'https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&w=1600&q=80',
    caption: 'High ridge traverse in early autumn',
  },
  {
    url: 'https://images.unsplash.com/photo-1464278533981-50106e6176b1?auto=format&fit=crop&w=1600&q=80',
    caption: 'Pasture ascent toward Rifugio Firenze',
  },
];

export const FieldGuide: React.FC = () => {
  const { trekName } = useParams<{ trekName: string }>();
  const isAuthenticated = userStore((state) => state.isAuthenticated);
  const user = userStore((state) => state.user);
  const isOrganizer = isAuthenticated && user?.role === 'organizer';
  const [checklist, setChecklist] = useState<PackingItem[]>(INITIAL_CHECKLIST);
  const [season, setSeason] = useState<string | null>('');
  const [peakHeight, setPeakHeight] = useState<string | null>('');
  const [viewerOpen, setViewerOpen] = useState(false);
  const [viewerIndex, setViewerIndex] = useState(0);
  const [cloneModalOpen, setCloneModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<string | null>('overview');
  const navigate = useNavigate();

  const trailTemplate = getTrailBySlug(trekName) || TRAIL_TEMPLATES[0];
  const allDepartures = expeditionsStore((s) => s.departures);
  const trailDepartures = allDepartures
    .filter((d) => d.trailId === trailTemplate.id && d.status === 'Upcoming')
    .sort((a, b) => a.expeditionDate.localeCompare(b.expeditionDate));

  const toggleCheck = (id: string) => {
    setChecklist(prev => prev.map(item => item.id === id ? { ...item, packed: !item.packed } : item));
  };

  const packedCount = checklist.filter(i => i.packed).length;

  const handleImageViewer = (index = 0) => {
    setViewerIndex(index);
    setViewerOpen(true);
  };
  const handleClick = () => {
    navigate('join');
  };
  const displayName = trekName
    ? trekName.replace(/-/g, ' ').replace(/^./, c => c.toUpperCase())
    : 'Trail';

  return (
    <div style={{ backgroundColor: '#0e1110', minHeight: '100vh', color: '#f3f4f3' }}>
      <main className={styles.container}>
        <div className={styles.topNotice}>
          <span>RIDGELINE / GO PREPARED. TREAD LIGHTLY.</span>
          <span>A field guide, not a substitute for local advice. © 2026 Ridgeline</span>
        </div>
        <div className={styles.breadcrumbs}>
          ← Explore <span>/</span> Dolomites <span>/</span> {displayName}
        </div>
        <div className={styles.headerRow}>
          <div>
            <span className={styles.fieldCode}>FIELD GUIDE 001 / VAL GARDENA, ITALY</span>
            <h1 className={styles.pageTitle}>{displayName}</h1>
            <div className={styles.pillsRow}>
              <Badge color="#d4f54c" variant="outline" size="sm" radius="xs">MODERATE</Badge>
              <Badge color="gray" variant="outline" size="sm" radius="xs">JUN-OCT</Badge>
              <Badge color="gray" variant="outline" size="sm" radius="xs">LOOP TRAIL</Badge>
            </div>
          </div>

          <div className={styles.headerActions}>
            <Button 
              variant="default" 
              leftSection={
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
                </svg>
              } 
              color="gray" 
              radius="md" 
              size="xs"
              onClick={() => {
                if (!isAuthenticated) navigate('/login');
              }}
            >
              Save trail
            </Button>
            <Button color="#d4f54c" radius="md" size="xs" style={{ color: '#0e1110', fontWeight: 600 }} onClick={handleClick}>
              Open expedition →
            </Button>
          </div>
        </div>

        {/* Photo Gallery Grid */}
        <section className={styles.galleryGrid}>
          <div
            className={styles.mainPhoto}
            style={{ cursor: 'pointer' }}
            onClick={() => handleImageViewer(0)}
          >
            <img src={GALLERY_PHOTOS[0].url} alt="Seceda Ridge Main" />
            <Button
              className={styles.photoCountOverlay}
              onClick={(e) => {
                e.stopPropagation();
                handleImageViewer(0);
              }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
                <circle cx="12" cy="13" r="4"></circle>
              </svg>
              <span className={styles.photoText}>View {GALLERY_PHOTOS.length} photos</span>
            </Button>
          </div>
          <div className={styles.subPhotosGrid}>
            <div
              className={styles.subPhoto}
              style={{ cursor: 'pointer' }}
              onClick={() => handleImageViewer(1)}
            >
              <img src={GALLERY_PHOTOS[1].url} alt="Seceda sub 1" />
            </div>
            <div
              className={styles.subPhoto}
              style={{ position: 'relative', cursor: 'pointer' }}
              onClick={() => handleImageViewer(2)}
            >
              <img src={GALLERY_PHOTOS[2].url} alt="Seceda sub 2" />
              <span className={styles.photoCounterRight}>
                01 / {String(GALLERY_PHOTOS.length).padStart(2, '0')}
              </span>
            </div>
          </div>
        </section>

        <ImageViewer
          isOpen={viewerOpen}
          images={GALLERY_PHOTOS}
          currentIndex={viewerIndex}
          onChangeIndex={setViewerIndex}
          onClose={() => setViewerOpen(false)}
        />
        {isOrganizer && (
          <CloneExpeditionModal
            isOpen={cloneModalOpen}
            trail={trailTemplate}
            onClose={() => setCloneModalOpen(false)}
            onCloned={(dep) =>
              navigate(`/trails/${trailTemplate.slug}/join?departure=${dep.id}`)
            }
          />
        )}
        <section className={styles.metricsBar}>
          <div className={styles.metricTile}>
            <div className={styles.metricIcon}>📏</div>
            <div>
              <div className={styles.metricVal}>12.5 km</div>
              <div className={styles.metricLabel}>LOOP DISTANCE</div>
            </div>
          </div>
          <div className={styles.metricTile}>
            <div className={styles.metricIcon}>⏱️</div>
            <div>
              <div className={styles.metricVal}>5–6 hr</div>
              <div className={styles.metricLabel}>ON THE TRAIL</div>
            </div>
          </div>
          <div className={styles.metricTile}>
            <div className={styles.metricIcon}>📈</div>
            <div>
              <div className={styles.metricVal}>+650 m</div>
              <div className={styles.metricLabel}>TOTAL ASCENT</div>
            </div>
          </div>
          <div className={styles.metricTile}>
            <div className={styles.metricIcon}>⛰️</div>
            <div>
              <div className={styles.metricVal}>2,519 m</div>
              <div className={styles.metricLabel}>HIGHEST POINT</div>
            </div>
          </div>
        </section>

        <section className={styles.departuresSection} aria-label="Upcoming departures">
          <div className={styles.departuresHeader}>
            <div>
              <h2 style={{ display: 'inline' }}>Upcoming departures</h2>
              <span>{trailDepartures.length} BATCHES</span>
            </div>
            {isOrganizer && (
              <button
                type="button"
                className={styles.cloneBtn}
                onClick={() => setCloneModalOpen(true)}
              >
                <Copy size={13} />
                Clone departure
              </button>
            )}
          </div>

          <div className={styles.departuresList}>
            {trailDepartures.length === 0 ? (
              <div className={styles.departureRow}>
                <span className={styles.departureInfo}>
                  No upcoming departures yet. Clone this trail to create the first batch.
                </span>
              </div>
            ) : (
              trailDepartures.map((dep) => {
                const isFull = dep.confirmedCrew >= dep.maxCrewSize;
                return (
                  <div key={dep.id} className={styles.departureRow}>
                    <div className={styles.departureInfo}>
                      <strong>{dayjs(dep.expeditionDate).format('DD MMM')}</strong>
                      <span>· Org: {dep.organizerName}</span>
                      <span>
                        · {dep.confirmedCrew}/{dep.maxCrewSize} {isFull ? 'full' : 'joined'}
                      </span>
                    </div>
                    {isFull ? (
                      <span className={styles.fullPill}>Full</span>
                    ) : (
                      <Link
                        to={`/trails/${trailTemplate.slug}/join?departure=${dep.id}`}
                        className={styles.joinRowBtn}
                      >
                        Join →
                      </Link>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </section>

        <div className={styles.contentLayout}>
          <div className={styles.leftColumn}>
            <div className={styles.tabsBar}>
              <Tabs
                value={activeTab}
                onChange={setActiveTab}
                color="#d4f54c"
                variant="pills"
                classNames={{
                  list: styles.tabsList,
                  tab: styles.guideTab,
                }}
              >
                <Tabs.List>
                  <Tabs.Tab value="overview" leftSection={<Compass size={14} />}>
                    Overview
                  </Tabs.Tab>
                  <Tabs.Tab value="photo-spots" leftSection={<Camera size={14} />}>
                    Photo spots <span className={styles.tabBadge}>{PHOTO_SPOTS.length}</span>
                  </Tabs.Tab>
                  <Tabs.Tab value="gear" leftSection={<Backpack size={14} />}>
                    Gears <span className={styles.tabBadge}>{checklist.length}</span>
                  </Tabs.Tab>
                  <Tabs.Tab value="water" leftSection={<Droplets size={14} />}>
                    Water <span className={styles.tabBadge}>{WATER_SOURCES.length}</span>
                  </Tabs.Tab>
                </Tabs.List>
              </Tabs>
              <span className={styles.lastUpdated}>UPDATED 12 SEP 2026</span>
            </div>

            {activeTab === 'overview' && (
              <>
                <section>
                  <h2 className={styles.sectionHeading}>A little closer to the sky.</h2>
                  <p className={styles.bodyText}>
                    Follow the Odle peaks from Col Raiser through open alpine pasture to Seceda's unmistakable ridge. A rewarding loop with steep, exposed sections near the summit, then a gentler return via Pieralongia and Rifugio Firenze.
                  </p>
                  <div className={styles.topoGraphBox}>
                    <svg className={styles.topoSvgCanvas} viewBox="0 0 500 150">
                      <path
                        d="M 10 130 Q 120 120 200 70 T 320 20 T 420 90 T 490 130"
                        fill="none"
                        stroke="#d4f54c"
                        strokeWidth="2"
                      />
                      <circle cx="320" cy="20" r="4" fill="#d4f54c" />
                      <text x="325" y="18" fill="#f3f4f3" fontSize="10">SECEDA 2,519 m ★</text>
                      <circle cx="60" cy="125" r="3" fill="#8e9590" />
                      <text x="65" y="125" fill="#8e9590" fontSize="9">Col Raiser</text>
                    </svg>
                    <div className={styles.waypointList}>
                      COL RAISER → SECEDA → PIERALONGIA → FIRENZE
                    </div>
                  </div>
                  <div className={styles.warningBox}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ flexShrink: 0 }}>
                      <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
                      <line x1="12" y1="9" x2="12" y2="13"></line>
                      <line x1="12" y1="17" x2="12.01" y2="17"></line>
                    </svg>
                    <div>
                      <strong>Exposed ridge, no guardrails.</strong> Stay on marked paths and turn back for thunder, ice, or poor visibility. Check local trail and lift status before setting out.
                    </div>
                  </div>
                </section>

                <TrailWeather trailName={displayName} />
              </>
            )}

            {activeTab === 'photo-spots' && (
              <section>
                <div className={styles.sectionTitleRow}>
                  <div>
                    <h2 className={styles.sectionHeading}>Worth the pause</h2>
                    <p className={styles.bodyText} style={{ marginBottom: 0 }}>
                      {PHOTO_SPOTS.length} photo waypoints along this route — click any thumbnail to expand.
                    </p>
                  </div>
                </div>

                <div className={styles.photoSpotList}>
                  {PHOTO_SPOTS.map((spot, idx) => (
                    <article key={spot.id} className={styles.spotListRow}>
                      <button
                        type="button"
                        className={styles.spotThumbBtn}
                        onClick={() => handleImageViewer(idx % GALLERY_PHOTOS.length)}
                        aria-label={`View ${spot.title}`}
                      >
                        <img src={spot.imageUrl} alt={spot.title} />
                        <span className={styles.spotIndex}>
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                      </button>

                      <div className={styles.spotListBody}>
                        <h3 className={styles.spotTitle}>{spot.title}</h3>
                        <div className={styles.spotMetaRow}>
                          <span><Clock size={12} /> {spot.bestTime}</span>
                          <span><Aperture size={12} /> {spot.focalLength}</span>
                        </div>
                        <p className={styles.spotDesc}>{spot.description}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            )}

            {activeTab === 'gear' && (
              <section>
                <h2 className={styles.sectionHeading}>Recommended gear</h2>
                <p className={styles.bodyText}>
                  Condition-adjusted items for this route ({packedCount} of {checklist.length} packed). Toggle items directly in the checklist panel.
                </p>
                <div className={styles.gearList}>
                  {checklist.map((item, idx) => (
                    <div key={item.id} className={styles.gearRow}>
                      <span className={styles.gearIndex}>{String(idx + 1).padStart(2, '0')}</span>
                      <div className={styles.gearMeta}>
                        <div className={styles.gearName}>
                          {item.name}
                          {item.tag && <span className={styles.gearTag}>{item.tag}</span>}
                        </div>
                        <div className={styles.gearNote}>{item.note}</div>
                      </div>
                      <span className={`${styles.gearStatus} ${item.packed ? styles.gearPacked : ''}`}>
                        {item.packed ? 'PACKED' : 'NEEDED'}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {activeTab === 'water' && (
              <section>
                <h2 className={styles.sectionHeading}>Water, without guesswork</h2>
                <p className={styles.bodyText}>
                  Start with 2 L per person; carry more in heat. Refills are conditional, not guaranteed. Last guide review: 12 Sep 2026.
                </p>

                <div className={styles.waterList}>
                  {WATER_SOURCES.map(source => (
                    <div key={source.id} className={styles.waterCard}>
                      <div className={styles.waterTitle}>{source.name} · km {source.km}</div>
                      <span className={styles.waterBadge}>{source.type}</span>
                      <p className={styles.waterDesc}>{source.note}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
          <aside>
            <AuthBlurGate
              isAuthenticated={isAuthenticated}
              kicker="PACKING CHECKLIST"
              title="Sign in to track your gear"
              description="Customize your trail checklist, track packed items, and download offline packing lists."
              ctaLabel="Sign in →"
            >
              <div className={styles.sidebarCard}>
                <h3 className={styles.sidebarTitle}>Pack for the conditions</h3>
                <p className={styles.sidebarSub}>Your checklist adapts to the season and the highest point on your route.</p>

                <div className={styles.conditionsPill}>
                  <strong>⚠️ 4 items added for your conditions</strong>
                  Shoulder season + above 2,000 m: Plan for cold wind, fast weather changes, and less daylight.
                </div>

                <div className={styles.packProgressRow}>
                  <span>{packedCount} of {checklist.length} packed</span>
                  <span>{Math.round((packedCount / checklist.length) * 100)}%</span>
                </div>
                <Progress value={(packedCount / checklist.length) * 100} color="#d4f54c" size="xs" radius="xl" style={{ marginBottom: '1.2rem' }} />

                <div className={styles.checklist}>
                  {checklist.map(item => (
                    <div key={item.id} className={styles.checkItem}>
                      <Checkbox 
                        checked={item.packed} 
                        onChange={() => toggleCheck(item.id)}
                        color="#d4f54c"
                        size="xs"
                      />
                      <div>
                        <div className={styles.itemLabel} style={{ textDecoration: item.packed ? 'line-through' : 'none', opacity: item.packed ? 0.6 : 1 }}>
                          {item.name}
                        </div>
                        <div className={styles.itemSub}>{item.note}</div>
                      </div>
                    </div>
                  ))}
                </div>

                <Button 
                  variant="outline" 
                  color="gray" 
                  fullWidth 
                  leftSection={
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                      <polyline points="7 10 12 15 17 10"></polyline>
                      <line x1="12" y1="15" x2="12" y2="3"></line>
                    </svg>
                  } 
                  size="xs"
                  radius="md"
                >
                  Download packing list ↓
                </Button>
              </div>
            </AuthBlurGate>
            <div className={styles.bottomTipsCard}>
              <h4>BEFORE YOU GO</h4>
              
              <div className={styles.tipItem}>
                <strong>⏱️ Start at Col Raiser</strong>
                Upper cable car station; Seceda Express. Check operator's current timetables.
              </div>
              <div className={styles.tipItem}>
                <strong>⏱️ Build in a return buffer</strong>
                Aim back by 15:00 to confirm the last descent/car. Do not assume lifts run in bad weather.
              </div>
              <div className={styles.tipItem}>
                <strong>🚨 Emergency: 112</strong>
                Save your route offline and share your plan. Mountain rescue may have limited reception.
              </div>
            </div>

          </aside>
        </div>
      </main>
      <Footer/>
    </div>
  );
};
