import React from 'react';
import { Link } from 'react-router-dom';
import styles from './footer.module.scss';

export const Footer: React.FC = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        {/* Top Row: Editorial Brand Message + Link Columns */}
        <div className={styles.topGrid}>
          <div className={styles.brandCol}>
            <span className={styles.kicker}>TAKE THE LONG WAY HOME</span>
            <h2 className={styles.headline}>Good trails. Better stories.</h2>
            <p className={styles.subtext}>
              Go prepared. Tread lightly. Leave the mountains as you found them.
            </p>
          </div>

          <div className={styles.columnsGrid}>
            <div className={styles.linkCol}>
              <span className={styles.colHeading}>EXPLORE</span>
              <ul className={styles.linkList}>
                <li>
                  <Link to="/">Trail collection</Link>
                </li>
                <li>
                  <Link to="/guides">Field guides</Link>
                </li>
                <li>
                  <Link to="/expeditions">Expeditions</Link>
                </li>
              </ul>
            </div>

            <div className={styles.linkCol}>
              <span className={styles.colHeading}>RESOURCES</span>
              <ul className={styles.linkList}>
                <li>
                  <Link to="/safety">Trail safety</Link>
                </li>
                <li>
                  <Link to="/leave-no-trace">Leave no trace</Link>
                </li>
                <li>
                  <Link to="/support">Help &amp; support</Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <hr className={styles.divider} />

        {/* Middle Row: Copyright + Legal Links */}
        <div className={styles.legalRow}>
          <span className={styles.copyright}>© 2026 · Made for the way out.</span>

          <div className={styles.legalLinks}>
            <Link to="/privacy">Privacy</Link>
            <Link to="/terms">Terms</Link>
            <Link to="/cookies">Cookies</Link>
          </div>
        </div>
      </div>

      {/* Bottom Strip: Tagline + Field Disclaimer */}
      <div className={styles.bottomBar}>
        <div className={styles.bottomInner}>
          <span>RIDGELINE / GO PREPARED. TREAD LIGHTLY.</span>
          <span>A field guide, not a substitute for local advice. © 2026 Ridgeline</span>
        </div>
      </div>
    </footer>
  );
};