import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Spoiler } from '@mantine/core';
import { BadgeCheck, Calendar, Mountain, Star, ThumbsUp } from 'lucide-react';
import { TRAIL_REVIEWS } from '../../../data/demoData';
import styles from './userReviews.module.scss';

const UserReviews: React.FC = () => {
  const [helpfulIds, setHelpfulIds] = useState<string[]>([]);

  const toggleHelpful = (id: string) => {
    setHelpfulIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section className={styles.reviewWrapper}>
      {TRAIL_REVIEWS.map((item) => {
        const isHelpful = helpfulIds.includes(item.id);
        return (
          <article className={styles.cardWrapper} key={item.id}>
            <header className={styles.cardHeader}>
              <img className={styles.avatar} src={item.userAvatar} alt={item.userName} />
              <div className={styles.authorMeta}>
                <span className={styles.userName}>{item.userName}</span>
                {item.verifiedHiker && (
                  <BadgeCheck size={13} className={styles.verifiedIcon} aria-label="Verified hiker" />
                )}
              </div>
              <span className={styles.ratingPill}>
                <Star size={11} fill="currentColor" />
                {item.rating}
              </span>
            </header>
            <Spoiler
              maxHeight={46}
              showLabel="More"
              hideLabel="Less"
              className={styles.comment}
              transitionDuration={200}
            >
              {item.comment}
            </Spoiler>
            <footer className={styles.cardFooter}>
              <Link to={`/trails/${item.trailId}`} className={styles.trailLink}>
                <Mountain size={12} />
                <span>{item.trailName}</span>
              </Link>

              <div className={styles.footerRight}>
                <span className={styles.metaItem}>
                  <Calendar size={11} />
                  {item.seasonHiked.slice(0, 3)}
                </span>
                <button
                  type="button"
                  className={`${styles.helpfulBtn} ${isHelpful ? styles.helpfulActive : ''}`}
                  onClick={() => toggleHelpful(item.id)}
                  aria-label="Mark helpful"
                >
                  <ThumbsUp size={11} />
                  <span>{item.helpfulCount + (isHelpful ? 1 : 0)}</span>
                </button>
              </div>
            </footer>
          </article>
        );
      })}
    </section>
  );
};

export default UserReviews;
