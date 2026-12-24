import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { CrewMember } from '../../../data/trek';
import styles from './JoinExpeditionModal.module.scss';

interface JoinExpeditionModalProps {
  isOpen: boolean;
  expeditionName: string;
  openSeats: number;
  defaultName?: string;
  onClose: () => void;
  onJoin: (member: CrewMember) => void;
}

const ROLE_OPTIONS = ['Crew member', 'Photographer', 'First-aid lead', 'Navigator'] as const;

const toInitials = (name: string) =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('') || 'HK';

export const JoinExpeditionModal: React.FC<JoinExpeditionModalProps> = ({
  isOpen,
  expeditionName,
  openSeats,
  defaultName = '',
  onClose,
  onJoin,
}) => {
  const [name, setName] = useState(defaultName);
  const [role, setRole] = useState<string>(ROLE_OPTIONS[0]);
  const [inviteCode, setInviteCode] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    setName(defaultName);
    setError('');
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, defaultName, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name to claim a seat.');
      return;
    }

    onJoin({
      id: `member-${Date.now()}`,
      name: name.trim(),
      initials: toInitials(name),
      role,
      title: role,
      packedStatus: '0/9 packed',
    });
    setInviteCode('');
    onClose();
  };

  return (
    <div className={styles.backdrop} role="dialog" aria-modal="true" aria-label="Join expedition" onClick={onClose}>
      <div className={styles.modalCard} onClick={(e) => e.stopPropagation()}>
        <div className={styles.topRow}>
          <div>
            <span className={styles.kicker}>OPEN SEAT · {openSeats} LEFT</span>
            <h3 className={styles.title}>Join {expeditionName}</h3>
            <p className={styles.subtitle}>Reserve this crew spot and unlock the trip checklist.</p>
          </div>
          <button type="button" className={styles.closeBtn} onClick={onClose} aria-label="Close popup">
            <X size={15} />
          </button>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.field}>
            <label htmlFor="join-name">Full name</label>
            <input
              id="join-name"
              type="text"
              placeholder="e.g. Rohan Sharma"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setError('');
              }}
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="join-role">Crew role</label>
            <select id="join-role" value={role} onChange={(e) => setRole(e.target.value)}>
              {ROLE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>

          <div className={styles.field}>
            <label htmlFor="join-code">Invite code (optional)</label>
            <input
              id="join-code"
              type="text"
              placeholder="RDG926"
              value={inviteCode}
              onChange={(e) => setInviteCode(e.target.value.toUpperCase())}
            />
          </div>

          {error && <p className={styles.error}>{error}</p>}

          <div className={styles.actions}>
            <button type="button" className={styles.cancelBtn} onClick={onClose}>Cancel</button>
            <button type="submit" className={styles.submitBtn}>Join expedition →</button>
          </div>
        </form>
      </div>
    </div>
  );
};
