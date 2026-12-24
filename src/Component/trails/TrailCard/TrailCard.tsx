import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowUpRight, Bookmark } from 'lucide-react';
import { Trail } from '../../../data/trek';
import { userStore } from '../../../store/userStore';
import styles from './TrailCard.module.scss';

const toSlug = (name: string) =>
  name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');

export const TrailCard: React.FC<{ trail: Trail }> = ({ trail }) => {
  const navigate = useNavigate();
  const isAuthenticated = userStore((s) => s.isAuthenticated);
  const isSaved = userStore((s) => s.savedTrailIds.includes(trail.id));
  const toggleSavedTrail = userStore((s) => s.toggleSavedTrail);

  const handleBookmark = () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    toggleSavedTrail(trail.id);
  };

  return (
    <article className={styles.card}>
      <div className={styles.imageWrapper}>
        <img src={trail.image} alt={trail.name} />
        <span className={styles.difficulty}>{trail.difficulty}</span>
        <button
          type="button"
          className={`${styles.bookmark} ${isSaved ? styles.saved : ''}`}
          aria-label={isSaved ? 'Remove saved trail' : 'Save trail'}
          aria-pressed={isSaved}
          onClick={handleBookmark}
        >
          <Bookmark size={14} fill={isSaved ? 'currentColor' : 'none'} />
        </button>
      </div>

      <div className={styles.body}>
        <span className={styles.location}>{trail.location}</span>
        <h3 className={styles.name}>{trail.name}</h3>
        <p className={styles.tagline}>{trail.tagline}</p>

        <div className={styles.metrics}>
          <span>📏 {trail.distance}</span>
          <span>⏱️ {trail.duration}</span>
          <span>⛰️ {trail.elevation}</span>
        </div>

        <div className={styles.footer}>
          <Link className={styles.linkText} to={`/trails/${toSlug(trail.name)}`}>
            Open field guide
          </Link>
          <ArrowUpRight size={13} />
        </div>
      </div>
    </article>
  );
};
