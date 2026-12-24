import React, { useEffect, useState } from 'react';
import { Button } from '@mantine/core';
import styles from './ExpeditionDetails.module.scss';
import { useParams, Link, useSearchParams, useNavigate } from 'react-router-dom';
import dayjs from 'dayjs';
import { Copy } from 'lucide-react';
import UserCard from '../../Component/trails/UserCard/UserCard';
import ChatSection from '../../Component/trails/ChatSection/ChatSection';
import { CREW_MEMBERS } from '../../data/demoData';
import { Footer } from '../../Component/trails/Footer/Footer';
import { userStore } from '../../store/userStore';
import { AuthBlurGate } from '../../Component/layouts/AuthBlurGate/AuthBlurGate';
import { JoinExpeditionModal } from '../../Component/expeditions/JoinExpeditionModal/JoinExpeditionModal';
import { CloneExpeditionModal } from '../../Component/expeditions/CloneExpeditionModal/CloneExpeditionModal';
import {
  ExpeditionDeparture,
  TRAIL_TEMPLATES,
  expeditionsStore,
  getTrailBySlug,
} from '../../store/expeditionsStore';
import { CrewMember } from '../../data/trek';

const toInitials = (name: string) =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || '')
    .join('') || 'HK';

const buildCrewForDeparture = (dep?: ExpeditionDeparture): CrewMember[] => {
  if (!dep) return CREW_MEMBERS;
  const host: CrewMember = {
    id: `host-${dep.id}`,
    name: dep.organizerName,
    initials: toInitials(dep.organizerName),
    role: 'Organizer',
    title: 'Organizer',
    packedStatus: '7/9 packed',
    isHost: true,
  };
  const extras = CREW_MEMBERS.filter(
    (m) => m.name.toLowerCase() !== dep.organizerName.toLowerCase()
  ).slice(0, Math.max(0, dep.confirmedCrew - 1));

  // If confirmedCrew exceeds demo roster size, fill remaining with crew slots
  while (1 + extras.length < dep.confirmedCrew && 1 + extras.length < dep.maxCrewSize) {
    const idx = extras.length + 1;
    extras.push({
      id: `slot-${dep.id}-${idx}`,
      name: `Hiker ${idx}`,
      initials: `H${idx}`,
      role: 'Crew member',
      title: 'Crew member',
      packedStatus: '4/9 packed',
    });
  }
  return [host, ...extras].slice(0, dep.maxCrewSize);
};

export const ExpeditionDetail: React.FC = () => {
  const { trekName } = useParams<{ trekName: string }>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const departureId = searchParams.get('departure');
  const isAuthenticated = userStore((state) => state.isAuthenticated);
  const user = userStore((state) => state.user);
  const isOrganizer = isAuthenticated && user?.role === 'organizer';
  const departures = expeditionsStore((s) => s.departures);
  const adjustConfirmedCrew = expeditionsStore((s) => s.adjustConfirmedCrew);

  const trailTemplate = getTrailBySlug(trekName) || TRAIL_TEMPLATES[0];
  const activeDeparture =
    departures.find((d) => d.id === departureId) ||
    departures.find((d) => d.trailId === trailTemplate.id) ||
    departures[0];

  const maxCrewSize = activeDeparture?.maxCrewSize || 6;
  const displayName = trailTemplate.name;

  const [copied, setCopied] = useState(false);
  const [crew, setCrew] = useState<CrewMember[]>(() => buildCrewForDeparture(activeDeparture));
  const [joinModalOpen, setJoinModalOpen] = useState(false);
  const [cloneModalOpen, setCloneModalOpen] = useState(false);
  const [joinedMemberId, setJoinedMemberId] = useState<string | null>(null);
  const [leaveConfirmOpen, setLeaveConfirmOpen] = useState(false);
  const [leaveNotice, setLeaveNotice] = useState('');

  useEffect(() => {
    setCrew(buildCrewForDeparture(activeDeparture));
    setJoinedMemberId(null);
    setLeaveNotice('');
    // Reset only when switching departures
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeDeparture?.id]);

  const openSeats = Math.max(0, maxCrewSize - crew.length);
  const packedReadyCount = crew.filter((m) => m.packedStatus.startsWith('9/')).length;

  const handleJoinCrew = (member: CrewMember) => {
    setCrew((prev) => (prev.length < maxCrewSize ? [...prev, member] : prev));
    setJoinedMemberId(member.id);
    setLeaveNotice('');
    if (activeDeparture) adjustConfirmedCrew(activeDeparture.id, 1);
  };

  const handleConfirmLeave = () => {
    if (!joinedMemberId) return;
    setCrew((prev) => prev.filter((m) => m.id !== joinedMemberId));
    setJoinedMemberId(null);
    setLeaveConfirmOpen(false);
    setLeaveNotice(`You left ${displayName}. Your seat is open again for another hiker.`);
    if (activeDeparture) adjustConfirmedCrew(activeDeparture.id, -1);
  };

  const expiresLabel = activeDeparture
    ? dayjs(activeDeparture.expeditionDate).subtract(1, 'day').format('DD MMM, 20:00').toUpperCase()
    : '18 DEC, 20:00';

  const handleCopyCode = () => {
    navigator.clipboard.writeText(activeDeparture?.inviteCode || 'RDG926');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={{ backgroundColor: '#0e1110', minHeight: '100vh', color: '#f3f4f3' }}>
      <main className={styles.container}>
        <div className={styles.topNotice}>
          <span>RIDGELINE / GO PREPARED. TREAD LIGHTLY.</span>
          <span>A field guide, not a substitute for local advice. © 2026 Ridgeline</span>
        </div>

        <div className={styles.breadcrumbs}>
          <Link
            to={isAuthenticated ? '/trails/my-expeditions' : '/trails/expeditions'}
            style={{ color: 'inherit', textDecoration: 'none' }}
          >
            ← {isAuthenticated ? 'My expeditions' : 'Filter expeditions'}
          </Link>
          {' '}<span>/</span>{' '}
          <Link to={`/trails/${trailTemplate.slug}`} style={{ color: 'inherit', textDecoration: 'none' }}>
            {displayName}
          </Link>
        </div>
        <div className={styles.headerSection}>
          <span className={styles.privateTag}>
            PRIVATE EXPEDITION /{' '}
            {activeDeparture
              ? dayjs(activeDeparture.expeditionDate).format('DD MMM YYYY').toUpperCase()
              : '19 SEP 2026'}{' '}
            · ORG: {activeDeparture?.organizerName.toUpperCase() || 'ALEX'}
          </span>
          <h1 className={styles.pageTitle}>{displayName} crew</h1>
          <p className={styles.pageSub}>
            Good plans. Good people. Separate crew chat room ({activeDeparture?.chatRoomId || 'default'}).
          </p>

          <div className={styles.tabsRow} style={{ justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', gap: '1.5rem' }}>
              <button className={styles.activeTab}>Overview</button>
              <Link
                to={`/trails/${trailTemplate.slug}`}
                style={{ color: '#8e9590', fontSize: '0.85rem', textDecoration: 'none' }}
              >
                Preparation hub ↗
              </Link>
            </div>
            {isOrganizer && (
              <button
                type="button"
                onClick={() => setCloneModalOpen(true)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  color: '#d4f54c',
                  fontSize: '0.76rem',
                  fontWeight: 600,
                }}
              >
                <Copy size={13} />
                Clone expedition
              </button>
            )}
          </div>
        </div>
        <div className={`${styles.mainLayout} ${!isAuthenticated ? styles.mainLayoutSingle : ''}`}>
          <div className={styles.leftColumn}>
            <div className={styles.trailPreviewCard}>
              <div className={styles.trailImgWrapper}>
                <img src={trailTemplate.image} alt={displayName} />
                <span className={styles.trailBadgeOverlay}>{trailTemplate.location}</span>
              </div>
              <div className={styles.trailInfo}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h3 className={styles.trailTitle}>{displayName}</h3>
                  <Link to={`/trails/${trailTemplate.slug}`} aria-label={`Open ${displayName} field guide`} style={{ color: '#8e9590' }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                      <polyline points="15 3 21 3 21 9"></polyline>
                      <line x1="10" y1="14" x2="21" y2="3"></line>
                    </svg>
                  </Link>
                </div>
                <div className={styles.trailStats}>
                  {trailTemplate.distance.toUpperCase()} · {trailTemplate.elevation.toUpperCase()} ·{' '}
                  {trailTemplate.difficulty.toUpperCase()}
                </div>
              </div>
            </div>

            <AuthBlurGate
              isAuthenticated={isAuthenticated}
              kicker="PRIVATE EXPEDITION"
              title="Sign in to view crew & plan details"
              description="The crew roster, private invite code, pinned meetup plan, and live crew chat are only visible to signed-in hikers."
              ctaLabel="Sign in to unlock →"
            >
              <div className={styles.gatedColumnGroup}>
                {/* Crew Members Section */}
                <section>
                  <div className={styles.crewHeaderRow}>
                    <h2>The crew</h2>
                    <div className={styles.crewHeaderRight}>
                      {joinedMemberId && (
                        <button
                          type="button"
                          className={styles.leaveHeaderBtn}
                          onClick={() => setLeaveConfirmOpen(true)}
                        >
                          Leave expedition
                        </button>
                      )}
                      <div className={styles.confirmedCount}>
                        <strong>{String(crew.length).padStart(2, '0')}</strong> /{' '}
                        {String(maxCrewSize).padStart(2, '0')} confirmed
                      </div>
                    </div>
                  </div>

                  {leaveNotice && (
                    <div className={styles.leaveNotice}>
                      <span>{leaveNotice}</span>
                      <button type="button" onClick={() => setLeaveNotice('')}>Dismiss</button>
                    </div>
                  )}

                  {/* Status Segmented Bar */}
                  <div className={styles.statusBarLine}>
                    {Array.from({ length: maxCrewSize }).map((_, idx) => (
                      <div
                        key={idx}
                        className={`${styles.statusSegment} ${idx < crew.length ? styles.filled : ''}`}
                      />
                    ))}
                  </div>

                  <div className={styles.crewGrid}>
                    {crew.map((member) => (
                      <UserCard
                        key={member.id}
                        member={member}
                        canLeave={member.id === joinedMemberId}
                        onLeaveClick={() => setLeaveConfirmOpen(true)}
                      />
                    ))}

                    {Array.from({ length: openSeats }).map((_, idx) => (
                      <UserCard
                        key={`empty-${idx}`}
                        onEmptyClick={() => setJoinModalOpen(true)}
                      />
                    ))}
                  </div>
                </section>

                {/* Checklist Notice Banner */}
                <div className={styles.checklistNotice}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#d4f54c" strokeWidth="2" style={{ flexShrink: 0 }}>
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                    <polyline points="22 4 12 14.01 9 11.01"></polyline>
                  </svg>
                  <div>
                    <strong>{packedReadyCount} of {crew.length} members packed.</strong> Finish your checklist in the preparation hub before departure.
                  </div>
                </div>

                {/* Bottom 2 Grid Cards (Invite & Plan) */}
                <div className={styles.bottomGrid}>
                  <div className={styles.infoCardBox}>
                    <div>
                      <div className={styles.cardTopHeader}>
                        <h3>By invitation only</h3>
                        <span className={styles.cardBadge}>PRIVATE</span>
                      </div>
                      <p>Share this secure 6-character code with your crew. New members require organizer approval; the group stays capped at 6.</p>

                      <div className={styles.codeBox}>
                        <span className={styles.codeText}>{activeDeparture?.inviteCode || 'RDG926'}</span>
                        <button 
                          onClick={handleCopyCode} 
                          style={{ background: 'none', border: 'none', color: '#8e9590', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
                          title="Copy code"
                        >
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                          </svg>
                        </button>
                      </div>

                      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                        <Button variant="default" color="gray" size="xs" radius="md" onClick={handleCopyCode}>
                          {copied ? 'Copied code!' : 'Copy invite link'}
                        </Button>
                        <button style={{ background: 'none', border: 'none', color: '#8e9590', fontSize: '0.75rem', cursor: 'pointer' }}>
                          Regenerate
                        </button>
                      </div>
                    </div>

                    <div className={styles.inviteFooterMeta}>
                      EXPIRES {expiresLabel} IST · SHARE PRIVATELY.<br />
                      No pending requests. {openSeats} invitation{openSeats === 1 ? '' : 's'} can still be accepted.
                    </div>
                  </div>

                  {/* Plan Pinned Card */}
                  <div className={styles.infoCardBox}>
                    <div>
                      <div className={styles.cardTopHeader}>
                        <h3>The plan, pinned</h3>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#d4f54c" strokeWidth="2">
                          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path>
                        </svg>
                      </div>

                      <div className={styles.planList}>
                        <div className={styles.planItem}>
                          <span style={{ fontSize: '1rem' }}>📅</span>
                          <div>
                            <strong>
                              {activeDeparture
                                ? dayjs(activeDeparture.expeditionDate).format('dddd, DD MMMM YYYY')
                                : 'Saturday, 19 September'}
                            </strong>
                            {activeDeparture?.meetTimeLabel || '06:30 IST · Meet before departure'}
                          </div>
                        </div>
                        <div className={styles.planItem}>
                          <span style={{ fontSize: '1rem' }}>📍</span>
                          <div>
                            <strong>{activeDeparture?.meetingPoint || trailTemplate.defaultMeetingPoint}</strong>
                            {trailTemplate.location}
                          </div>
                        </div>
                        <div className={styles.planItem}>
                          <span style={{ fontSize: '1rem' }}>⏱️</span>
                          <div>
                            <strong>{trailTemplate.duration} trek · {trailTemplate.distance}</strong>
                            {trailTemplate.difficulty} · Max altitude {trailTemplate.elevation}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className={styles.inviteFooterMeta} style={{ marginTop: '1.2rem' }}>
                      {activeDeparture?.weatherCutoffNote || trailTemplate.defaultWeatherCutoff}
                    </div>
                  </div>
                </div>
              </div>
            </AuthBlurGate>
          </div>
          {isAuthenticated && (
            <ChatSection
              chatRoomId={activeDeparture?.chatRoomId}
              organizerName={activeDeparture?.organizerName}
              meetingPoint={activeDeparture?.meetingPoint || trailTemplate.defaultMeetingPoint}
              dateLabel={
                activeDeparture
                  ? dayjs(activeDeparture.expeditionDate).format('ddd DD MMM · HH:mm')
                  : 'Upcoming'
              }
              crewCount={crew.length}
            />
          )}
        </div>
      </main>
      <JoinExpeditionModal
        isOpen={joinModalOpen}
        expeditionName={displayName}
        openSeats={openSeats}
        defaultName={(user?.name as string) || ''}
        onClose={() => setJoinModalOpen(false)}
        onJoin={handleJoinCrew}
      />

      {isOrganizer && (
        <CloneExpeditionModal
          isOpen={cloneModalOpen}
          trail={trailTemplate}
          sourceExpeditionId={activeDeparture?.id}
          onClose={() => setCloneModalOpen(false)}
          onCloned={(dep) =>
            navigate(`/trails/${trailTemplate.slug}/join?departure=${dep.id}`)
          }
        />
      )}

      {leaveConfirmOpen && (
        <div
          className={styles.modalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-label="Leave expedition confirmation"
          onClick={() => setLeaveConfirmOpen(false)}
        >
          <div className={styles.confirmModal} onClick={(e) => e.stopPropagation()}>
            <span className={styles.confirmKicker}>LEAVE EXPEDITION</span>
            <h3>Give up your seat on {displayName}?</h3>
            <p>
              Your spot will reopen for another hiker and the confirmed crew count will
              update to {String(crew.length - 1).padStart(2, '0')} /{' '}
              {String(maxCrewSize).padStart(2, '0')}.
            </p>
            <div className={styles.confirmActions}>
              <button
                type="button"
                className={styles.cancelConfirmBtn}
                onClick={() => setLeaveConfirmOpen(false)}
              >
                Keep seat
              </button>
              <button
                type="button"
                className={styles.dangerConfirmBtn}
                onClick={handleConfirmLeave}
              >
                Leave expedition
              </button>
            </div>
          </div>
        </div>
      )}
      <Footer/>
    </div>
  );
};
