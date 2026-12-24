import React from 'react';
import { Link } from 'react-router-dom';
import styles from './AuthBlurGate.module.scss';

interface AuthBlurGateProps {
  isAuthenticated: boolean;
  kicker?: string;
  title: string;
  description: string;
  ctaLabel?: string;
  children: React.ReactNode;
}

/** Blurs gated content and prompts unauthenticated users to sign in. */
export const AuthBlurGate: React.FC<AuthBlurGateProps> = ({
  isAuthenticated,
  kicker = 'MEMBERS ONLY',
  title,
  description,
  ctaLabel = 'Sign in to unlock →',
  children,
}) => {
  if (isAuthenticated) {
    return <>{children}</>;
  }

  return (
    <div className={styles.gateWrapper}>
      <div className={styles.blurredContent} aria-hidden="true">
        {children}
      </div>

      <div className={styles.overlayBackdrop}>
        <div className={styles.promptCard}>
          <div className={styles.lockBadge} aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
          </div>
          <span className={styles.kicker}>{kicker}</span>
          <h3 className={styles.title}>{title}</h3>
          <p className={styles.description}>{description}</p>
          <Link to="/login" className={styles.ctaBtn}>
            {ctaLabel}
          </Link>
        </div>
      </div>
    </div>
  );
};
