import React, { useEffect } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { Bookmark, Compass } from 'lucide-react';
import { TrailCard } from '../../Component/trails/TrailCard/TrailCard';
import { TRAIL_TEMPLATES } from '../../store/expeditionsStore';
import { userStore } from '../../store/userStore';
import styles from './SavedTrails.module.scss';

export const SavedTrails: React.FC = () => {
  const isAuthenticated = userStore((s) => s.isAuthenticated);
  const savedTrailIds = userStore((s) => s.savedTrailIds);

  useEffect(() => {
    const prev = document.title;
    document.title = 'Saved trails · Ridgeline';
    return () => {
      document.title = prev;
    };
  }, []);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  const savedTrails = TRAIL_TEMPLATES.filter((trail) =>
    savedTrailIds.includes(trail.id)
  );

  return (
    <div className={styles.pageShell}>
      <main className={styles.container}>
        <header className={styles.headerRow}>
          <div>
            <span className={styles.kicker}>BOOKMARKS / SHORTLIST</span>
            <h1 className={styles.title}>Saved trails</h1>
            <p className={styles.subtitle}>
              Trails you bookmarked for your next Indian trek.
            </p>
          </div>
          <span className={styles.countBadge}>
            {savedTrails.length} {savedTrails.length === 1 ? 'TRAIL' : 'TRAILS'}
          </span>
        </header>

        {savedTrails.length === 0 ? (
          <div className={styles.emptyState}>
            <div className={styles.iconCircle}>
              <Bookmark size={18} />
            </div>
            <h2>No saved trails yet</h2>
            <p>
              Tap the bookmark icon on any trail card in Explore to save it here for quick access.
            </p>
            <Link to="/trails" className={styles.exploreBtn}>
              <Compass size={14} />
              Explore trails →
            </Link>
          </div>
        ) : (
          <div className={styles.cardsGrid}>
            {savedTrails.map((trail) => (
              <TrailCard key={trail.id} trail={trail} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
};
