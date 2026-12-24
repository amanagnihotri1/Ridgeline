import React, { useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import styles from './imageViewer.module.scss';

export interface ViewerImage {
  url: string;
  caption?: string;
}

interface ImageViewerProps {
  isOpen: boolean;
  images: ViewerImage[];
  currentIndex: number;
  onChangeIndex: (index: number) => void;
  onClose: () => void;
}

const ImageViewer: React.FC<ImageViewerProps> = ({
  isOpen,
  images,
  currentIndex,
  onChangeIndex,
  onClose,
}) => {
  const total = images.length;

  const handlePrev = useCallback(() => {
    if (total > 1) onChangeIndex((currentIndex - 1 + total) % total);
  }, [currentIndex, total, onChangeIndex]);

  const handleNext = useCallback(() => {
    if (total > 1) onChangeIndex((currentIndex + 1) % total);
  }, [currentIndex, total, onChangeIndex]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose, handlePrev, handleNext]);

  if (!isOpen || total === 0) return null;

  const safeIndex = Math.max(0, Math.min(currentIndex, total - 1));
  const activeImage = images[safeIndex];

  return (
    <section
      className={styles.imageViewer}
      role="dialog"
      aria-modal="true"
      aria-label="Trail photo viewer"
      onClick={onClose}
    >
      <div className={styles.topBar} onClick={(e) => e.stopPropagation()}>
        <div className={styles.metaBlock}>
          <span className={styles.counter}>
            {String(safeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
          {activeImage.caption && <h3 className={styles.caption}>{activeImage.caption}</h3>}
        </div>
        <button type="button" className={styles.closeBtn} onClick={onClose} aria-label="Close image viewer">
          <X size={16} />
        </button>
      </div>

      <div className={styles.stage} onClick={onClose}>
        {total > 1 && (
          <button
            type="button"
            className={`${styles.navBtn} ${styles.prevBtn}`}
            onClick={(e) => {
              e.stopPropagation();
              handlePrev();
            }}
            aria-label="Previous photo"
          >
            <ChevronLeft size={18} />
          </button>
        )}

        <div className={styles.imageFrame} onClick={(e) => e.stopPropagation()}>
          <img src={activeImage.url} alt={activeImage.caption || `Trail photo ${safeIndex + 1}`} />
        </div>

        {total > 1 && (
          <button
            type="button"
            className={`${styles.navBtn} ${styles.nextBtn}`}
            onClick={(e) => {
              e.stopPropagation();
              handleNext();
            }}
            aria-label="Next photo"
          >
            <ChevronRight size={18} />
          </button>
        )}
      </div>

      {total > 1 && (
        <div className={styles.thumbStrip} onClick={(e) => e.stopPropagation()}>
          {images.map((img, idx) => (
            <button
              key={`${img.url}-${idx}`}
              type="button"
              className={`${styles.thumbBtn} ${idx === safeIndex ? styles.activeThumb : ''}`}
              onClick={() => onChangeIndex(idx)}
              aria-label={`View photo ${idx + 1}`}
            >
              <img src={img.url} alt={img.caption || `Thumbnail ${idx + 1}`} />
            </button>
          ))}
        </div>
      )}
    </section>
  );
};

export default ImageViewer;
