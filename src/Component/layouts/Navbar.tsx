import React from 'react';
import styles from './navbar.module.scss';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { userStore } from '../../store/userStore';

const getInitials = (user: Record<string, any> | null): string => {
  const source = (user?.name || user?.email || 'AL') as string;
  const parts = source.trim().split(/\s+/);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return source.slice(0, 2).toUpperCase();
};

export const Navbar: React.FC = () => {
  const { pathname } = useLocation();
  const isAuthenticated = userStore((state) => state.isAuthenticated);
  const user = userStore((state) => state.user);
  const logout = userStore((state) => state.logout);

  const isFilterRoute = pathname.startsWith('/trails/expeditions');
  const isMyExpeditionsRoute = pathname.startsWith('/trails/my-expeditions');
  const isSavedRoute = pathname.startsWith('/trails/saved');
  const isExploreRoute = !isFilterRoute && !isMyExpeditionsRoute && !isSavedRoute;

  return (
    <>
      <header className={styles.header}>
        <div className={styles.leftNav}>
          <Link to="/trails" className={styles.logo} style={{ textDecoration: 'none' }}>
            <svg width="20" height="18" viewBox="0 0 24 20" fill="none" stroke="#d4f54c" strokeWidth="2">
              <path d="M2 18L10 4L15 12L18 8L22 18H2Z" strokeLinejoin="round" />
            </svg>
            <span>RIDGELINE</span>
          </Link>
          <nav className={styles.navLinks}>
            <Link to="/trails" className={isExploreRoute ? styles.active : ''}>
              Explore
            </Link>
            <Link to="/trails/expeditions" className={isFilterRoute ? styles.active : ''}>
              Filter expeditions
            </Link>
            <Link
              to={isAuthenticated ? '/trails/saved' : '/login'}
              className={isSavedRoute ? styles.active : ''}
            >
              Saved trails
            </Link>
            {isAuthenticated && (
              <Link
                to="/trails/my-expeditions"
                className={isMyExpeditionsRoute ? styles.active : ''}
              >
                My expeditions
              </Link>
            )}
          </nav>
        </div>

        <div className={styles.rightNav}>
          {isAuthenticated ? (
            <>
              <button className={styles.iconBtn} aria-label="Notifications">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                  <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                </svg>
              </button>
              <div
                className={styles.avatar}
                title={`${user?.email || 'Account'} (${user?.role === 'organizer' ? 'Organizer' : 'Hiker'})`}
              >
                {getInitials(user)}
              </div>
              <button type="button" className={styles.signOutBtn} onClick={logout}>
                Sign out
              </button>
            </>
          ) : (
            <Link to="/login" className={styles.signInBtn}>
              Sign in →
            </Link>
          )}
        </div>
      </header>
      <main>
        <Outlet />
      </main>
    </>
  );
};
