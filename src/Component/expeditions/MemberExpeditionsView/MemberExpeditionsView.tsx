import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Compass,
  Mountain,
  Users,
} from 'lucide-react';
import { INDIA_EXPEDITIONS, IndiaExpedition } from '../../../data/indiaExpeditions';
import styles from './MemberExpeditionsView.module.scss';

type TabKey = 'All' | 'Upcoming' | 'Planning' | 'Past' | 'Cancelled';
type RoleFilter = 'All roles' | 'Organizer' | 'Crew member';

const PAGE_SIZE = 3;

interface MemberExpeditionsViewProps {
  userName: string;
}

interface ExpeditionListSectionProps {
  title: string;
  badgeText: string;
  items: IndiaExpedition[];
  isPast?: boolean;
  pageSize?: number;
}

/** Vertically scrollable expedition list with automatic pagination when items exceed pageSize. */
const ExpeditionListSection: React.FC<ExpeditionListSectionProps> = ({
  title,
  badgeText,
  items,
  isPast = false,
  pageSize = PAGE_SIZE,
}) => {
  const [page, setPage] = useState(1);
  const listRef = useRef<HTMLDivElement>(null);

  const totalPages = Math.max(1, Math.ceil(items.length / pageSize));

  useEffect(() => {
    if (page > totalPages) setPage(1);
  }, [page, totalPages]);

  const startIdx = (page - 1) * pageSize;
  const visibleItems = items.slice(startIdx, startIdx + pageSize);

  const goToPage = (nextPage: number) => {
    const clamped = Math.max(1, Math.min(nextPage, totalPages));
    setPage(clamped);
    listRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className={styles.groupSection}>
      <div className={styles.groupHeader}>
        <h2>{title}</h2>
        <span>{badgeText}</span>
      </div>

      {items.length === 0 ? (
        <div className={styles.emptyBox}>No expeditions in this category yet.</div>
      ) : (
        <div className={styles.listCard}>
          <div ref={listRef} className={styles.scrollableList}>
            {visibleItems.map((exp) => (
              <article
                key={exp.id}
                className={`${styles.listRow} ${isPast ? styles.pastRow : ''}`}
              >
                <div className={styles.rowThumb}>
                  <img src={exp.image} alt={exp.trailName} />
                </div>

                <div className={styles.rowContent}>
                  <div className={styles.rowTopLine}>
                    <span className={styles.rowLocation}>{exp.locationLabel}</span>
                    <span className={`${styles.statusPill} ${styles[`status${exp.status}`]}`}>
                      {exp.status}
                    </span>
                    <span className={styles.rolePill}>{exp.role}</span>
                  </div>

                  <h3 className={styles.rowTitle}>{exp.title}</h3>

                  <div className={styles.rowMeta}>
                    <span>{exp.dateLabel}</span>
                    <span>{exp.distanceLabel}</span>
                    <span>{exp.durationLabel}</span>
                    <span>{exp.elevationLabel}</span>
                    <span>{exp.difficulty}</span>
                  </div>
                </div>

                <div className={styles.rowActions}>
                  <span className={styles.crewMeta}>
                    {exp.confirmedCrew}/{exp.maxCrew} CREW
                  </span>
                  <Link to={`/trails/${exp.slug}/join`} className={styles.tripLink}>
                    {isPast ? 'View log' : 'Open crew'}
                    <ArrowUpRight size={13} />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {totalPages > 1 && (
            <div className={styles.paginationBar}>
              <span className={styles.pageInfo}>
                Showing {startIdx + 1}–{Math.min(startIdx + pageSize, items.length)} of{' '}
                {items.length}
              </span>

              <div className={styles.pageControls}>
                <button
                  type="button"
                  className={styles.pageBtn}
                  onClick={() => goToPage(page - 1)}
                  disabled={page === 1}
                  aria-label="Previous page"
                >
                  <ChevronLeft size={14} />
                </button>

                {Array.from({ length: totalPages }).map((_, idx) => {
                  const pageNum = idx + 1;
                  return (
                    <button
                      key={pageNum}
                      type="button"
                      className={`${styles.pageBtn} ${
                        page === pageNum ? styles.activePage : ''
                      }`}
                      onClick={() => goToPage(pageNum)}
                      aria-current={page === pageNum ? 'page' : undefined}
                    >
                      {pageNum}
                    </button>
                  );
                })}

                <button
                  type="button"
                  className={styles.pageBtn}
                  onClick={() => goToPage(page + 1)}
                  disabled={page === totalPages}
                  aria-label="Next page"
                >
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
};

export const MemberExpeditionsView: React.FC<MemberExpeditionsViewProps> = ({
  userName,
}) => {
  const [activeTab, setActiveTab] = useState<TabKey>('All');
  const [roleFilter, setRoleFilter] = useState<RoleFilter>('All roles');

  const roleScoped = useMemo(
    () =>
      roleFilter === 'All roles'
        ? INDIA_EXPEDITIONS
        : INDIA_EXPEDITIONS.filter((e) => e.role === roleFilter),
    [roleFilter]
  );

  const upcoming = useMemo(
    () => roleScoped.filter((e) => e.status === 'Upcoming'),
    [roleScoped]
  );
  const planning = useMemo(
    () => roleScoped.filter((e) => e.status === 'Planning'),
    [roleScoped]
  );
  const past = useMemo(
    () => roleScoped.filter((e) => e.status === 'Completed'),
    [roleScoped]
  );
  const cancelled = useMemo(
    () => roleScoped.filter((e) => e.status === 'Cancelled'),
    [roleScoped]
  );

  const rolePills: { key: RoleFilter; count: number }[] = [
    { key: 'All roles', count: INDIA_EXPEDITIONS.length },
    { key: 'Organizer', count: INDIA_EXPEDITIONS.filter((e) => e.role === 'Organizer').length },
    { key: 'Crew member', count: INDIA_EXPEDITIONS.filter((e) => e.role === 'Crew member').length },
  ];

  const nextTrip = upcoming[0];

  const stats = [
    { value: String(upcoming.length).padStart(2, '0'), label: 'UPCOMING TRIPS' },
    { value: String(planning.length).padStart(2, '0'), label: 'IN PLANNING' },
    { value: String(past.length).padStart(2, '0'), label: 'COMPLETED TREKS' },
    { value: '81 km', label: 'LOGGED DISTANCE' },
  ];

  const tabs: { key: TabKey; count: number }[] = [
    { key: 'All', count: roleScoped.length },
    { key: 'Upcoming', count: upcoming.length },
    { key: 'Planning', count: planning.length },
    { key: 'Past', count: past.length },
    { key: 'Cancelled', count: cancelled.length },
  ];

  const singleSectionConfig: Record<Exclude<TabKey, 'All'>, { title: string; badge: string; items: IndiaExpedition[]; isPast?: boolean }> = {
    Upcoming: { title: 'Upcoming expeditions', badge: `${upcoming.length} SCHEDULED`, items: upcoming },
    Planning: { title: 'In planning', badge: `${planning.length} DRAFT`, items: planning },
    Past: { title: 'Past expeditions', badge: `${past.length} COMPLETED`, items: past, isPast: true },
    Cancelled: { title: 'Cancelled expeditions', badge: `${cancelled.length} CANCELLED`, items: cancelled, isPast: true },
  };

  return (
    <div className={styles.dashboard}>
      {/* Personal Header */}
      <header className={styles.headerRow}>
        <div>
          <span className={styles.kicker}>MY EXPEDITIONS / PERSONAL LOG</span>
          <h1 className={styles.title}>{userName}&apos;s expeditions</h1>
          <p className={styles.subtitle}>
            Every Indian trek you&apos;ve completed, planned, or joined with your crew.
          </p>
        </div>

        <div className={styles.headerActions}>
          <Link to="/trails" className={styles.secondaryBtn}>
            <Compass size={14} />
            Explore routes
          </Link>
        </div>
      </header>

      {/* Personal Stats */}
      <section className={styles.statsGrid} aria-label="Expedition summary">
        {stats.map((item) => (
          <div key={item.label} className={styles.statCard}>
            <strong className={styles.statValue}>{item.value}</strong>
            <span className={styles.statLabel}>{item.label}</span>
          </div>
        ))}
      </section>

      {/* Featured Next Departure */}
      {nextTrip && (
        <section className={styles.nextCard} aria-label="Next expedition">
          <div className={styles.nextImage}>
            <img src={nextTrip.image} alt={nextTrip.trailName} />
            <span className={styles.nextBadge}>NEXT UP · {nextTrip.role.toUpperCase()}</span>
          </div>
          <div className={styles.nextBody}>
            <div>
              <span className={styles.nextMeta}>{nextTrip.locationLabel}</span>
              <h2 className={styles.nextTitle}>{nextTrip.title}</h2>
              <div className={styles.nextInfoRow}>
                <span><Calendar size={14} /> {nextTrip.dateLabel}</span>
                <span><Mountain size={14} /> {nextTrip.elevationLabel} · {nextTrip.distanceLabel}</span>
                <span><Users size={14} /> {nextTrip.durationLabel} · {nextTrip.difficulty}</span>
              </div>
            </div>

            <div className={styles.nextFooter}>
              <div className={styles.crewProgressWrap}>
                <span className={styles.crewProgressText}>
                  <strong>{String(nextTrip.confirmedCrew).padStart(2, '0')}</strong> /{' '}
                  {String(nextTrip.maxCrew).padStart(2, '0')} crew confirmed
                </span>
                <div className={styles.progressTrack}>
                  {Array.from({ length: nextTrip.maxCrew }).map((_, idx) => (
                    <span
                      key={idx}
                      className={`${styles.progressSeg} ${idx < nextTrip.confirmedCrew ? styles.filled : ''}`}
                    />
                  ))}
                </div>
              </div>

              <Link to={`/trails/${nextTrip.slug}/join`} className={styles.primaryCta}>
                Open crew & chat →
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Filter Tabs & Role Pills */}
      <div className={styles.filtersBar}>
        <nav className={styles.tabsRow} aria-label="Expedition status tabs">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              className={`${styles.tabBtn} ${activeTab === tab.key ? styles.activeTab : ''}`}
              onClick={() => setActiveTab(tab.key)}
            >
              <span>{tab.key}</span>
              <span className={styles.tabCount}>{tab.count}</span>
            </button>
          ))}
        </nav>

        <nav className={styles.roleTabsRow} aria-label="Filter by role">
          {rolePills.map((pill) => (
            <button
              key={pill.key}
              type="button"
              className={`${styles.roleFilterBtn} ${
                roleFilter === pill.key ? styles.activeRoleBtn : ''
              }`}
              onClick={() => setRoleFilter(pill.key)}
            >
              <span>{pill.key}</span>
              <span className={styles.tabCount}>{pill.count}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Scrollable + Paginated Lists */}
      {activeTab === 'All' ? (
        <>
          <ExpeditionListSection
            title="Upcoming & planning"
            badgeText={`${upcoming.length + planning.length} ACTIVE`}
            items={[...upcoming, ...planning]}
          />
          <ExpeditionListSection
            title="Past expeditions"
            badgeText={`${past.length} COMPLETED`}
            items={past}
            isPast
          />
          <ExpeditionListSection
            title="Cancelled"
            badgeText={`${cancelled.length} ${cancelled.length === 1 ? 'TRIP' : 'TRIPS'}`}
            items={cancelled}
            isPast
          />
        </>
      ) : (
        <ExpeditionListSection
          title={singleSectionConfig[activeTab].title}
          badgeText={singleSectionConfig[activeTab].badge}
          items={singleSectionConfig[activeTab].items}
          isPast={singleSectionConfig[activeTab].isPast}
        />
      )}
    </div>
  );
};
