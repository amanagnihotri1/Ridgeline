import React from 'react';
import { Cloud, CloudSnow, CloudSun, Droplets, Eye, Sun, Sunrise, Wind } from 'lucide-react';
import styles from './TrailWeather.module.scss';

interface ForecastDay {
  day: string;
  condition: 'sun' | 'partly' | 'cloud' | 'snow';
  high: string;
  low: string;
  precip: string;
}

const FORECAST: ForecastDay[] = [
  { day: 'TODAY', condition: 'partly', high: '6°', low: '-2°', precip: '10%' },
  { day: 'THU', condition: 'sun', high: '7°', low: '-1°', precip: '5%' },
  { day: 'FRI', condition: 'cloud', high: '4°', low: '-4°', precip: '25%' },
  { day: 'SAT', condition: 'snow', high: '1°', low: '-6°', precip: '65%' },
];

const renderIcon = (condition: ForecastDay['condition'], size = 18) => {
  if (condition === 'sun') return <Sun size={size} />;
  if (condition === 'cloud') return <Cloud size={size} />;
  if (condition === 'snow') return <CloudSnow size={size} />;
  return <CloudSun size={size} />;
};

export const TrailWeather: React.FC<{ trailName: string }> = ({ trailName }) => {
  return (
    <section className={styles.weatherSection} aria-label="Trail weather forecast">
      <div className={styles.headerRow}>
        <h2 className={styles.heading}>Weather on the ridge</h2>
        <span className={styles.metaTag}>SUMMIT WINDOW · LIVE</span>
      </div>

      <div className={styles.card}>
        <div className={styles.currentRow}>
          <div className={styles.tempBlock}>
            <div className={styles.iconCircle}>
              <CloudSun size={24} />
            </div>
            <div>
              <div className={styles.tempValue}>4°C</div>
              <div className={styles.conditionText}>
                Feels like -2°C · Partly cloudy at {trailName}
              </div>
            </div>
          </div>

          <div className={styles.metricsGrid}>
            <div className={styles.metricItem}>
              <span className={styles.metricLabel}><Wind size={11} /> WIND</span>
              <span className={styles.metricVal}>18 km/h</span>
            </div>
            <div className={styles.metricItem}>
              <span className={styles.metricLabel}><Eye size={11} /> VISIBILITY</span>
              <span className={styles.metricVal}>12 km</span>
            </div>
            <div className={styles.metricItem}>
              <span className={styles.metricLabel}><Droplets size={11} /> SNOW LINE</span>
              <span className={styles.metricVal}>3,000 m</span>
            </div>
            <div className={styles.metricItem}>
              <span className={styles.metricLabel}><Sunrise size={11} /> SUNLIGHT</span>
              <span className={styles.metricVal}>07:08–17:22</span>
            </div>
          </div>
        </div>

        <div className={styles.forecastGrid}>
          {FORECAST.map((item) => (
            <div key={item.day} className={styles.dayCard}>
              <span className={styles.dayLabel}>{item.day}</span>
              <span className={styles.dayIcon}>{renderIcon(item.condition)}</span>
              <div className={styles.dayTemp}>
                {item.high} <span>/ {item.low}</span>
              </div>
              <span className={styles.dayRain}>{item.precip} precip</span>
            </div>
          ))}
        </div>

        <span className={styles.footerNote}>
          DEMO FORECAST · ALWAYS VERIFY LOCAL MOUNTAIN REPORTS BEFORE SUMMIT PUSH
        </span>
      </div>
    </section>
  );
};
