import { format, parseISO } from 'date-fns';

export function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function formatCallDate(isoDate: string): string {
  try {
    return format(parseISO(isoDate), 'MMM dd, yyyy HH:mm');
  } catch {
    return isoDate;
  }
}

export function formatShortDate(isoDate: string): string {
  try {
    return format(parseISO(isoDate), 'MMM dd, yyyy');
  } catch {
    return isoDate;
  }
}

export function getScoreColorClass(score: number | null): string {
  if (score === null) return 'text-[var(--text-500)]';
  if (score >= 90) return 'text-emerald-600 dark:text-emerald-400';
  if (score >= 80) return 'text-[var(--primary-600)] dark:text-[var(--primary-700)]';
  if (score >= 70) return 'text-amber-600 dark:text-amber-400';
  if (score >= 50) return 'text-orange-600 dark:text-orange-400';
  return 'text-rose-600 dark:text-rose-400';
}

export function getScoreBadgeClasses(score: number | null): string {
  if (score === null) {
    return 'bg-[var(--surface-muted)] text-[var(--text-600)] border-[var(--border-subtle)]';
  }
  if (score >= 90) {
    return 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/25';
  }
  if (score >= 80) {
    return 'bg-[var(--primary-500)]/12 text-[var(--primary-700)] dark:text-[var(--primary-800)] border-[var(--primary-500)]/25';
  }
  if (score >= 70) {
    return 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/25';
  }
  if (score >= 50) {
    return 'bg-orange-500/10 text-orange-700 dark:text-orange-300 border-orange-500/25';
  }
  return 'bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-500/25';
}
