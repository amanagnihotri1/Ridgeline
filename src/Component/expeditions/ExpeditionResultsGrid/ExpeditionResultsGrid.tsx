import React from 'react';
import { Link } from 'react-router-dom';
import { IndiaExpedition } from '../../../data/indiaExpeditions';
import styles from './ExpeditionResultsGrid.module.scss';

interface ExpeditionResultsGridProps {
  expeditions: IndiaExpedition[];
  summaryText: string;
  onEditFilters: () => void;
  onResetFilters: () => void;
}

/** Displays matching Indian trekking expeditions for the active filters. */
export const ExpeditionResultsGrid: React.FC<ExpeditionResultsGridProps> = ({
  expeditions,
  summaryText,
  onEditFilters,
  onResetFilters,
}) => {
  return (
    <section className={styles.resultsPanel}>
      <div className={styles.resultsTop}>
        <button type="button" className={styles.backBtn} onClick={onEditFilters}>
          ← Back to filters
        </button>
        <button type="button" className={styles.resetLink} onClick={onResetFilters}>
          Reset all
        </button>
      </div>

      <div className={styles.resultsHeader}>
        <div>
          <h2 className={styles.resultsTitle}>Your Indian expeditions</h2>
          <p className={styles.resultsSub}>{summaryText}</p>
        </div>
        <span className={styles.countBadge}>
          {expeditions.length} {expeditions.length === 1 ? 'TRIP' : 'TRIPS'}
        </span>
      </div>

      {expeditions.length === 0 ? (
        <div className={styles.emptyState}>
          <h3>No treks match those filters</h3>
          <p>Try widening the Himalayan region, difficulty, or departure window.</p>
          <button type="button" className={styles.clearBtn} onClick={onResetFilters}>
            Reset filters
          </button>
        </div>
      ) : (
        <div className={styles.cardsGrid}>
          {expeditions.map((exp) => (
            <article key={exp.id} className={styles.expeditionCard}>
              <div className={styles.cardMedia}>
                <img src={exp.image} alt={exp.trailName} />
                <span className={styles.statusTag}>{exp.status}</span>
                <span className={styles.roleTag}>{exp.role}</span>
              </div>

              <div className={styles.cardBody}>
                <span className={styles.location}>{exp.locationLabel}</span>
                <h3 className={styles.cardTitle}>{exp.title}</h3>
                <div className={styles.dateMeta}>
                  {exp.dateLabel} · {exp.confirmedCrew}/{exp.maxCrew} crew
                </div>

                <div className={styles.metricsRow}>
                  <span>📏 {exp.distanceLabel}</span>
                  <span>⏱️ {exp.durationLabel}</span>
                  <span>⛰️ {exp.elevationLabel}</span>
                  <span>{exp.difficulty}</span>
                </div>

                <div className={styles.cardFooter}>
                  <span>{exp.trailName}</span>
                  <Link to={`/trails/${exp.slug}/join`} className={styles.openLink}>
                    Open crew →
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};
