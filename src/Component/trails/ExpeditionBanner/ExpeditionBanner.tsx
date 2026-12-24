import React from 'react';
import { Link } from 'react-router-dom';
import { Tent } from 'lucide-react';
import styles from './expeditionbanner.module.scss';

export const ExpeditionBanner: React.FC = () => {
  return (
    <div className={styles.banner}>
      <div className={styles.info}>
        <div className={styles.iconWrapper}>
          <Tent size={16} color="#d4f54c" />
        </div>
        <div>
          <span className={styles.kicker}>UPCOMING OPEN EXPEDITION</span>
          <h4 className={styles.title}>Kedarkantha summit crew, Sankri.</h4>
          <span className={styles.meta}>19 Dec 2026 · 4 of 6 spots filled · 2 days to go</span>
        </div>
      </div>
      <Link to="/trails/kedarkantha-summit/join" className={styles.linkBtn}>
        Open expedition →
      </Link>
    </div>
  );
};
