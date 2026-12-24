import React, { useEffect, useMemo, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { DatePickerInput } from '@mantine/dates';
import { Calendar } from 'lucide-react';
import dayjs from 'dayjs';
import styles from './MyExpeditions.module.scss';
import { ExpeditionShowcasePane } from '../../Component/expeditions/ExpeditionShowcasePane/ExpeditionShowcasePane';
import { FilterOptionGroup } from '../../Component/expeditions/FilterOptionGroup/FilterOptionGroup';
import { ExpeditionResultsGrid } from '../../Component/expeditions/ExpeditionResultsGrid/ExpeditionResultsGrid';
import { MemberExpeditionsView } from '../../Component/expeditions/MemberExpeditionsView/MemberExpeditionsView';
import { userStore } from '../../store/userStore';
import {
  DEFAULT_EXPEDITION_FILTERS,
  EXPEDITION_FILTER_SECTIONS,
  ExpeditionFilterState,
  INDIA_EXPEDITIONS,
} from '../../data/indiaExpeditions';

interface MyExpeditionsProps {
  mode?: 'filter' | 'member';
}

export const MyExpeditions: React.FC<MyExpeditionsProps> = ({ mode = 'filter' }) => {
  const isAuthenticated = userStore((s) => s.isAuthenticated);
  const user = userStore((s) => s.user);
  const [filters, setFilters] = useState<ExpeditionFilterState>(DEFAULT_EXPEDITION_FILTERS);
  const [showResults, setShowResults] = useState(false);

  const isMemberMode = mode === 'member';

  useEffect(() => {
    const prevTitle = document.title;
    if (isMemberMode) {
      document.title = 'My expeditions · Ridgeline';
    } else {
      document.title = showResults ? 'Expeditions · Ridgeline' : 'Filter expeditions · Ridgeline';
    }
    return () => {
      document.title = prevTitle;
    };
  }, [isMemberMode, showResults]);

  const updateFilter = <K extends keyof ExpeditionFilterState>(key: K, value: ExpeditionFilterState[K]) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const resetFilters = () => setFilters(DEFAULT_EXPEDITION_FILTERS);

  const filteredExpeditions = useMemo(() => {
    const [rangeStart, rangeEnd] = filters.dateRange;

    const matching = INDIA_EXPEDITIONS.filter((exp) => {
      if (exp.status !== filters.status) return false;
      if (filters.departure === 'Next 7 days' && exp.departureBucket !== 'Next 7 days') return false;
      if (filters.departure === 'Next 30 days' && exp.departureBucket === 'Later') return false;
      if (filters.departure === 'Pick dates' && rangeStart) {
        const expDate = dayjs(exp.dateLabel);
        const start = dayjs(rangeStart);
        const end = rangeEnd ? dayjs(rangeEnd) : start;
        if (expDate.isBefore(start, 'day') || expDate.isAfter(end, 'day')) return false;
      }
      if (filters.region !== 'All India' && exp.region !== filters.region) return false;
      if (filters.difficulty !== 'Any difficulty' && exp.difficulty !== filters.difficulty) return false;
      if (filters.duration !== 'Any duration' && exp.durationCategory !== filters.duration) return false;
      if (filters.role !== 'Any role' && exp.role !== filters.role) return false;
      return true;
    });

    const seen = new Set<string>();
    return matching.filter((exp) => {
      if (seen.has(exp.trailName)) return false;
      seen.add(exp.trailName);
      return true;
    });
  }, [filters]);

  if (isMemberMode) {
    if (!isAuthenticated) {
      return <Navigate to="/login" replace />;
    }

    const rawName = (user?.name || user?.email?.split('@')[0] || 'Hiker') as string;
    const displayName = rawName.charAt(0).toUpperCase() + rawName.slice(1);

    return (
      <div className={styles.pageShell}>
        <div className={styles.container}>
          <MemberExpeditionsView userName={displayName} />
        </div>
      </div>
    );
  }

  const [startDate, endDate] = filters.dateRange;
  const departureLabel =
    filters.departure === 'Pick dates' && startDate
      ? endDate && endDate !== startDate
        ? `${dayjs(startDate).format('DD MMM YYYY')} – ${dayjs(endDate).format('DD MMM YYYY')}`
        : dayjs(startDate).format('DD MMM YYYY')
      : filters.departure;

  const primarySummary = `${filters.status} · ${departureLabel} · ${filters.region}`;
  const secondarySummary = `${filters.difficulty} · ${filters.duration} · ${filters.role}`;

  return (
    <div className={styles.pageShell}>
      <div className={styles.container}>
        <div className={styles.layoutGrid}>
          <ExpeditionShowcasePane />

          {showResults ? (
            <ExpeditionResultsGrid
              expeditions={filteredExpeditions}
              summaryText={`${primarySummary} · ${secondarySummary}`}
              onEditFilters={() => setShowResults(false)}
              onResetFilters={() => {
                resetFilters();
                setShowResults(false);
              }}
            />
          ) : (
            <section className={styles.filterCard} aria-label="Filter expeditions">
              <div className={styles.cardTopBar}>
                <Link to="/trails" className={styles.backLink}>← Explore trails</Link>
                <button type="button" className={styles.resetBtn} onClick={resetFilters}>Reset all</button>
              </div>

              <h2 className={styles.cardTitle}>Filter expeditions</h2>
              <p className={styles.cardSubtitle}>Narrow down your plans. Keep the adventure.</p>

              <div className={styles.groupsGrid}>
                {EXPEDITION_FILTER_SECTIONS.map((section) => (
                  <FilterOptionGroup
                    key={section.key}
                    code={section.code}
                    label={section.label}
                    options={section.options}
                    value={filters[section.key]}
                    spanLastOption={section.spanLastOption}
                    onChange={(val) => updateFilter(section.key, val as ExpeditionFilterState[typeof section.key])}
                  />
                ))}
              </div>

              {filters.departure === 'Pick dates' && (
                <div className={styles.customDateRow}>
                  <DatePickerInput
                    type="range"
                    allowSingleDateInRange
                    clearable
                    label="TARGET DEPARTURE DATES"
                    placeholder="Select start – end date"
                    valueFormat="DD MMM YYYY"
                    value={filters.dateRange}
                    onChange={(range) => updateFilter('dateRange', range)}
                    leftSection={<Calendar size={14} color="#848c87" />}
                    classNames={{
                      label: styles.datePickerLabel,
                      input: styles.mantineDateInput,
                      placeholder: styles.mantineDatePlaceholder,
                    }}
                    popoverProps={{
                      withinPortal: true,
                      classNames: { dropdown: styles.mantineCalendarDropdown },
                    }}
                  />
                </div>
              )}

              <div className={styles.selectionFooter}>
                <span className={styles.selectionKicker}>CURRENT SELECTION</span>
                <p className={styles.selectionPrimary}>{primarySummary}</p>
                <p className={styles.selectionSecondary}>{secondarySummary}</p>

                <div className={styles.actionsRow}>
                  <button type="button" className={styles.clearFiltersBtn} onClick={resetFilters}>
                    Clear filters
                  </button>
                  <button type="button" className={styles.applyFiltersBtn} onClick={() => setShowResults(true)}>
                    Apply filters ({filteredExpeditions.length}) →
                  </button>
                </div>
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
};
