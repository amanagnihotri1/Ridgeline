import React from 'react';
import { LogOut, Plus, User } from 'lucide-react';
import { CrewMember } from '../../../data/trek';
import styles from './UserCard.module.scss';

interface UserCardProps {
  member?: CrewMember;
  canLeave?: boolean;
  onEmptyClick?: () => void;
  onLeaveClick?: () => void;
}

const UserCard: React.FC<UserCardProps> = ({
  member,
  canLeave = false,
  onEmptyClick,
  onLeaveClick,
}) => {
  if (!member) {
    return (
      <button
        type="button"
        className={`${styles.crewCard} ${styles.emptySeat}`}
        onClick={onEmptyClick}
        aria-label="Open seat — join expedition"
      >
        <Plus size={18} />
        <span className={styles.emptyTitle}>Open seat</span>
        <span className={styles.emptySub}>Join expedition →</span>
      </button>
    );
  }

  return (
    <section className={`${styles.crewCard} ${canLeave ? styles.currentMember : ''}`}>
      <div className={styles.crewTop}>
        <div className={styles.crewAvatar}>{member.initials}</div>
        {canLeave ? (
          <button
            type="button"
            className={styles.leaveBtn}
            onClick={onLeaveClick}
            aria-label="Leave expedition"
          >
            <LogOut size={12} />
            Leave
          </button>
        ) : (
          <div className={styles.crewRoleIcon}>
            <User size={14} />
          </div>
        )}
      </div>
      <div>
        <h4 className={styles.crewName}>
          {member.name}
          {canLeave && <span className={styles.youBadge}>YOU</span>}
        </h4>
        <div className={styles.crewTitleRole}>{member.title}</div>
        <div className={styles.crewPacked}>{member.packedStatus}</div>
      </div>
    </section>
  );
};

export default UserCard;
