import React from 'react';
import type { AnalysisStatus, LowScoreReviewStatus } from '../../types';

export const AnalysisStatusBadge: React.FC<{ status: AnalysisStatus }> = ({ status }) => {
  const styles: Record<AnalysisStatus, string> = {
    Completed: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/25',
    Processing:
      'bg-[var(--primary-500)]/12 text-[var(--primary-700)] dark:text-[var(--primary-800)] border-[var(--primary-500)]/30',
    Pending: 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/25',
    Failed: 'bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-500/25',
  };

  const dotColors: Record<AnalysisStatus, string> = {
    Completed: 'bg-emerald-500',
    Processing: 'bg-[var(--primary-500)] animate-pulse',
    Pending: 'bg-amber-500',
    Failed: 'bg-rose-500',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${styles[status]}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${dotColors[status]}`} />
      {status}
    </span>
  );
};

export const ReviewStatusBadge: React.FC<{ status: LowScoreReviewStatus }> = ({ status }) => {
  const styles: Record<LowScoreReviewStatus, string> = {
    'Pending Review': 'bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-500/25',
    'Under Review': 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/25',
    Reviewed: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/25',
  };

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${styles[status]}`}
    >
      {status}
    </span>
  );
};
