import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Snowflake } from 'lucide-react';
import { FeaturedHeroCard } from '../../Component/trails/FeatureHeroCard/FeatureHeroCard';
import { TrailCard } from '../../Component/trails/TrailCard/TrailCard';
import { ExpeditionBanner } from '../../Component/trails/ExpeditionBanner/ExpeditionBanner';
import UserReviews from '../../Component/trails/UserReviews/UserReviews';
import { Footer } from '../../Component/trails/Footer/Footer';
import {
  DISCOVERY_STATS,
  TRAIL_ALERTS,
  WINTER_SEASONAL_PICKS,
} from '../../data/indiaDiscoveryData';
import { TRAIL_TEMPLATES } from '../../store/expeditionsStore';
import styles from './discoveryhub.module.scss';

export const DiscoveryHub: React.FC = () => {
  return (
    <div className={styles.appShell}>
      <main className={styles.mainContainer}>
        <div className={styles.topNotice}>
          <span>RIDGELINE / GO PREPARED. TREAD LIGHTLY.</span>
          <span>A field guide, not a substitute for local advice. © 2026 Ridgeline</span>
        </div>

        <section className={styles.heroTextRow}>
          <div>
            <span className={styles.kicker}>YOUR NEXT CHAPTER, OUT THERE</span>
            <h1 className={styles.title}>Less scrolling. More summits.</h1>
            <p className={styles.subText}>
              Find an Indian trail worth waking up for. We'll help you go prepared.
            </p>
          </div>
          <div className={styles.weatherInfo}>
            <span>Sankri, Uttarakhand · 4°C</span>
            <small>DECEMBER FIELD EDITION</small>
          </div>
        </section>

        <FeaturedHeroCard />

        {/* Quick Stats Bar */}
        <section className={styles.statsBar} aria-label="Platform stats">
          {DISCOVERY_STATS.map((stat) => (
            <div key={stat.label} className={styles.statItem}>
              <strong className={styles.statValue}>{stat.value}</strong>
              <span className={styles.statLabel}>{stat.label}</span>
            </div>
          ))}
        </section>

        {/* Live Conditions & Trail Alerts */}
        <section className={styles.sectionBlock} aria-label="Trail alerts">
          <div className={styles.sectionHeaderRow}>
            <h2 className={styles.tilesText}>Trail conditions</h2>
            <span className={styles.monoMeta}>UPDATED DEC 2026</span>
          </div>
          <div className={styles.alertsGrid}>
            {TRAIL_ALERTS.map((alert) => (
              <div key={alert.id} className={styles.alertCard}>
                <div className={styles.alertTop}>
                  <span className={`${styles.alertBadge} ${styles[`status${alert.status}`]}`}>
                    {alert.status}
                  </span>
                  <span className={styles.alertTrail}>{alert.trail}</span>
                </div>
                <p className={styles.alertNote}>{alert.note}</p>
              </div>
            ))}
          </div>
        </section>

        <h2 className={styles.tilesText}>Trending trails</h2>
        <div className={styles.cardsGrid}>
          {TRAIL_TEMPLATES.map((trail) => (
            <TrailCard key={trail.id} trail={trail} />
          ))}
        </div>

        {/* Best Trails for Current Season */}
        <section className={styles.sectionBlock} aria-label="Winter snow treks">
          <div className={styles.sectionHeaderRow}>
            <h2 className={styles.tilesText}>Best for winter (Dec – Feb)</h2>
            <Link to="/trails/expeditions" className={styles.viewAllLink}>
              Filter expeditions →
            </Link>
          </div>
          <div className={styles.seasonalGrid}>
            {WINTER_SEASONAL_PICKS.map((pick) => (
              <Link key={pick.id} to={`/trails/${pick.slug}`} className={styles.seasonalCard}>
                <div className={styles.seasonalTop}>
                  <span className={styles.seasonalRegion}>{pick.region}</span>
                  <Snowflake size={14} className={styles.snowIcon} />
                </div>
                <h3 className={styles.seasonalName}>{pick.name}</h3>
                <p className={styles.seasonalTag}>{pick.tag}</p>
                <div className={styles.seasonalFooter}>
                  <span>{pick.elevation} · {pick.duration}</span>
                  <ArrowUpRight size={14} />
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Upcoming Open Expedition Banner */}
        <section className={styles.sectionBlock}>
          <ExpeditionBanner />
        </section>

        <h2 className={styles.userReviewHeading}>Reviews</h2>
        <UserReviews />
      </main>
      <Footer />
    </div>
  );
};
