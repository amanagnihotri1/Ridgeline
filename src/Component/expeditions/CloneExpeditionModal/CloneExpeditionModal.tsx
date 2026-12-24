import React, { useEffect, useState } from 'react';
import { DatePickerInput } from '@mantine/dates';
import { Calendar, Copy, X } from 'lucide-react';
import {
  ExpeditionDeparture,
  TrailTemplate,
  expeditionsStore,
} from '../../../store/expeditionsStore';
import { userStore } from '../../../store/userStore';
import styles from './CloneExpeditionModal.module.scss';

interface CloneExpeditionModalProps {
  isOpen: boolean;
  trail: TrailTemplate;
  sourceExpeditionId?: string;
  onClose: () => void;
  onCloned?: (departure: ExpeditionDeparture) => void;
}

export const CloneExpeditionModal: React.FC<CloneExpeditionModalProps> = ({
  isOpen,
  trail,
  sourceExpeditionId,
  onClose,
  onCloned,
}) => {
  const user = userStore((s) => s.user);
  const cloneExpedition = expeditionsStore((s) => s.cloneExpedition);

  const [expeditionDate, setExpeditionDate] = useState<string | null>(null);
  const [meetTimeLabel, setMeetTimeLabel] = useState(trail.defaultMeetTime);
  const [meetingPoint, setMeetingPoint] = useState(trail.defaultMeetingPoint);
  const [weatherCutoffNote, setWeatherCutoffNote] = useState(trail.defaultWeatherCutoff);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    setExpeditionDate(null);
    setMeetTimeLabel(trail.defaultMeetTime);
    setMeetingPoint(trail.defaultMeetingPoint);
    setWeatherCutoffNote(trail.defaultWeatherCutoff);
    setError('');
  }, [isOpen, trail]);

  if (!isOpen) return null;

  const organizerName = ((user?.name as string) || 'Alex').trim();
  const organizerUserId = (user?.email as string) || 'org-alex';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!expeditionDate) {
      setError('Please pick an expedition date.');
      return;
    }
    if (!meetingPoint.trim() || !meetTimeLabel.trim()) {
      setError('Meeting point and time label are required.');
      return;
    }

    const result = cloneExpedition({
      trailId: trail.id,
      sourceExpeditionId,
      expeditionDate,
      meetTimeLabel,
      meetingPoint,
      weatherCutoffNote,
      organizerUserId,
      organizerName,
    });

    if (!result.ok || !result.departure) {
      setError(result.error || 'Could not clone expedition.');
      return;
    }

    onCloned?.(result.departure);
    onClose();
  };

  return (
    <div
      className={styles.backdrop}
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className={styles.modalCard} onClick={(e) => e.stopPropagation()}>
        <div className={styles.topRow}>
          <div>
            <span className={styles.kicker}>
              <Copy size={11} style={{ verticalAlign: '-1px', marginRight: 4 }} />
              CLONE DEPARTURE
            </span>
            <h3 className={styles.title}>{trail.name}</h3>
            <p className={styles.subtitle}>
              Static route data inherits automatically. Set only this batch&apos;s details.
            </p>
          </div>
          <button type="button" className={styles.closeBtn} onClick={onClose} aria-label="Close">
            <X size={15} />
          </button>
        </div>

        <div className={styles.inheritedBox}>
          <span>INHERITED:</span>
          <strong>{trail.distance}</strong>
          <strong>{trail.elevation}</strong>
          <strong>{trail.difficulty}</strong>
          <strong>MAX 6 CREW</strong>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.field}>
            <DatePickerInput
              label="Expedition date"
              placeholder="Pick departure date"
              valueFormat="DD MMM YYYY"
              value={expeditionDate}
              onChange={(val) => {
                setExpeditionDate(val);
                setError('');
              }}
              leftSection={<Calendar size={14} color="#848c87" />}
              classNames={{ input: styles.dateInput }}
              popoverProps={{
                withinPortal: true,
                zIndex: 1200,
                classNames: { dropdown: styles.dateDropdown },
              }}
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="clone-time">Meet time label</label>
            <input
              id="clone-time"
              type="text"
              value={meetTimeLabel}
              onChange={(e) => setMeetTimeLabel(e.target.value)}
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="clone-point">Meeting point</label>
            <input
              id="clone-point"
              type="text"
              value={meetingPoint}
              onChange={(e) => setMeetingPoint(e.target.value)}
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="clone-cutoff">Weather cutoff note</label>
            <textarea
              id="clone-cutoff"
              rows={2}
              value={weatherCutoffNote}
              onChange={(e) => setWeatherCutoffNote(e.target.value)}
            />
          </div>

          {error && <p className={styles.error}>{error}</p>}

          <div className={styles.actions}>
            <button type="button" className={styles.cancelBtn} onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className={styles.submitBtn}>
              Create departure →
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
