import React from 'react';
import { Check } from 'lucide-react';
import styles from './FilterOptionGroup.module.scss';

interface FilterOptionGroupProps<T extends string> {
  code: string;
  label: string;
  options: readonly T[];
  value: T;
  onChange: (value: T) => void;
  spanLastOption?: boolean;
}

/** Reusable numbered filter group with single-select pill buttons. */
export function FilterOptionGroup<T extends string>({
  code,
  label,
  options,
  value,
  onChange,
  spanLastOption = false,
}: FilterOptionGroupProps<T>) {
  return (
    <div className={styles.group}>
      <span className={styles.groupLabel}>{code} / {label}</span>
      <div className={styles.optionsGrid}>
        {options.map((option, index) => {
          const isSelected = value === option;
          const isLastSpan = spanLastOption && index === options.length - 1;

          return (
            <button
              key={option}
              type="button"
              aria-pressed={isSelected}
              className={`${styles.optionBtn} ${isSelected ? styles.active : ''} ${isLastSpan ? styles.fullSpan : ''}`}
              onClick={() => onChange(option)}
            >
              {isSelected && <Check size={12} className={styles.checkIcon} />}
              <span>{option}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
