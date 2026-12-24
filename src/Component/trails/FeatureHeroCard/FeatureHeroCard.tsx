import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import React from 'react';
import Slider, { Settings } from 'react-slick';
import styles from './featureherocard.module.scss';
import { Link } from 'react-router-dom';
interface FeaturedSlide {
  id: string;
  badge: string;
  coords: string;
  region: string;
  country:string;
  title: string;
  description: string;
  heroImage: string;
  ctaText: string;
  atAGlance: {
    onTheTrail: string;
    highPoint: string;
    bestWindow: string;
  };
}

const FEATURED_SLIDES: FeaturedSlide[] = [
  {
    id: '1',
    badge: 'DECEMBER WINTER PICK',
    coords: "31°01'N 78°10'E",
    region: 'UTTARAKHAND',
    country: 'India',
    title: 'Summit the ridge of\nKedarkantha.',
    description: 'Snow-laden pine forests, frozen alpine camps, and 360° Garhwal sunrise views.',
    heroImage: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1600&q=80',
    ctaText: 'Kedarkantha Ridge',
    atAGlance: { onTheTrail: '5 days', highPoint: '3,810 m', bestWindow: 'Dec – Apr' }
  },
  {
    id: '2',
    badge: 'CROSSOVER PASS',
    coords: "32°14'N 77°22'E",
    region: 'HIMACHAL PRADESH',
    country: 'India',
    title: 'Cross the dramatic\nHampta Pass.',
    description: 'Lush Kullu valleys dropping suddenly into the stark, windswept desert of Spiti.',
    heroImage: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1600&q=80',
    ctaText: 'Hampta Pass',
    atAGlance: { onTheTrail: '5 days', highPoint: '4,270 m', bestWindow: 'Jun – Sep' }
  },
  {
    id: '3',
    badge: 'HIGH ALPINE CIRCUIT',
    coords: "34°24'N 75°06'E",
    country: 'India',
    region: 'KASHMIR & LADAKH',
    title: 'Walk the shores of\nGreat Lakes.',
    description: 'Seven glacial lakes linked across high meadows and jagged Himalayan passes.',
    heroImage: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1600&q=80',
    ctaText: 'Kashmir Great Lakes',
    atAGlance: { onTheTrail: '7 days', highPoint: '4,190 m', bestWindow: 'Jul – Sep' }
  }
];

export const FeaturedHeroCard: React.FC = () => {
  const settings: Settings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    arrows: false,
    fade: true,
    appendDots: (dots: React.ReactNode) => (
      <div className={styles.customDotsContainer}>
        <ul> {dots} </ul>
      </div>
    ),
    customPaging: () => <button className={styles.customDotBtn} />
  };

  return (
    <div className={styles.carouselWrapper}>
      <Slider {...settings}>
        {FEATURED_SLIDES.map((item) => (
          <div key={item.id}>
            <div 
              className={styles.heroCard}
              style={{ backgroundImage: `linear-gradient(180deg, rgba(0,0,0,0.2) 0%, rgba(14,17,16,0.95) 100%), url(${item.heroImage})` }}
            >
              <div className={styles.content}>
                <div className={styles.tags}>
                  <span className={styles.badge}>{item.badge}</span>
                  <span className={styles.coords}>{item.coords}</span>
                </div>

                <span className={styles.region}>{item.region}</span>
                <h2 className={styles.title}>
                  {item.title.split('\n').map((line, i) => (
                    <React.Fragment key={i}>
                      {line}
                      <br />
                    </React.Fragment>
                  ))}
                </h2>
                <p className={styles.description}>{item.description}</p>

                <Link to={`/trails/${item.ctaText.toLowerCase().replace(/\s+/g, '-')}`} className={styles.cta}>Explore {item.ctaText} →</Link>
              </div>
              <div className={styles.glanceBox}>
                <span className={styles.glanceTitle}>AT A GLANCE</span>
                <div className={styles.glanceRow}><span>On the trail</span><span>{item.atAGlance.onTheTrail}</span></div>
                <div className={styles.glanceRow}><span>High point</span><span>{item.atAGlance.highPoint}</span></div>
                <div className={styles.glanceRow}><span>Best window</span><span>{item.atAGlance.bestWindow}</span></div>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};