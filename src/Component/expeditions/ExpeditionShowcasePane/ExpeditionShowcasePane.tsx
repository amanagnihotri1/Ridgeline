import React from 'react';
import styles from './ExpeditionShowcasePane.module.scss';
import himalayaHero from '../../../assets/garhwal-expedition-hero.jpg';

/** Left editorial showcase column for the India expeditions filter view. */
export const ExpeditionShowcasePane: React.FC = () => {
  return (
    <aside className={styles.showcasePane}>
      <span className={styles.topKicker}>MY EXPEDITIONS / FILTERS</span>

      <h1 className={styles.mainTitle}>
        Less searching.
        <br />
        More out there.
      </h1>

      <p className={styles.leadText}>
        Find the plan you're looking for, from the next Himalayan ridge walk to
        the treks you've already made.
      </p>

      <div className={styles.photoCard}>
        <img
          src={himalayaHero}
          alt="Garhwal Himalayas alpine ridge trail at dusk"
        />
      </div>

      <span className={styles.regionKicker}>GARHWAL HIMALAYAS / INDIA</span>
      <h2 className={styles.subHeading}>Good plans. Great company.</h2>
      <p className={styles.subCopy}>
        Your routes, your crew, your kind of adventure.
      </p>

      <hr className={styles.divider} />

      <div className={styles.bottomTag}>
        RIDGELINE / GO PREPARED. TREAD LIGHTLY.
      </div>
    </aside>
  );
};
