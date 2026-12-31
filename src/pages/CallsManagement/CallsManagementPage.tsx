import React, { useMemo, useState } from 'react';
import { Headphones, Search, X, Filter } from 'lucide-react';
import { useAppData } from '../../context/AppDataContext';
import type { AnalysisStatus, Call, CallCategory } from '../../types';
import { AnalysisStatusBadge } from '../../components/common/StatusBadge';
import { EmptyState } from '../../components/common/EmptyState';
import { AudioPlayerModal } from '../../components/audio/AudioPlayerModal';
import { formatCallDate, formatDuration, getScoreBadgeClasses } from '../../utils/formatters';

const CATEGORIES: CallCategory[] = [
  'Card Dispute',
  'Account Inquiry',
  'Loan Servicing',
  'Fraud Alert',
  'Wire Transfer',
  'Complaint Escalation',
  'Mobile Banking',
];

const STATUSES: AnalysisStatus[] = ['Completed', 'Processing', 'Pending', 'Failed'];

type ScoreRangeFilter = 'all' | '90-100' | '70-89' | '50-69' | 'below-50';

export const CallsManagementPage: React.FC = () => {
  const { calls } = useAppData();

  const [callIdQuery, setCallIdQuery] = useState('');
  const [employeeQuery, setEmployeeQuery] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [scoreRange, setScoreRange] = useState<ScoreRangeFilter>('all');
  const [activeCall, setActiveCall] = useState<Call | null>(null);

  const filteredCalls = useMemo(() => {
    return calls.filter((c) => {
      if (callIdQuery.trim() && !c.id.toLowerCase().includes(callIdQuery.trim().toLowerCase())) {
        return false;
      }
      if (employeeQuery.trim()) {
        const q = employeeQuery.trim().toLowerCase();
        if (!c.employeeName.toLowerCase().includes(q) && !c.employeeId.toLowerCase().includes(q)) {
          return false;
        }
      }
      if (dateFrom) {
        const callDay = c.date.slice(0, 10);
        if (callDay < dateFrom) return false;
      }
      if (dateTo) {
        const callDay = c.date.slice(0, 10);
        if (callDay > dateTo) return false;
      }
      if (categoryFilter !== 'all' && c.category !== categoryFilter) {
        return false;
      }
      if (statusFilter !== 'all' && c.status !== statusFilter) {
        return false;
      }
      if (scoreRange !== 'all') {
        if (c.score === null) return false;
        if (scoreRange === '90-100' && c.score < 90) return false;
        if (scoreRange === '70-89' && (c.score < 70 || c.score > 89)) return false;
        if (scoreRange === '50-69' && (c.score < 50 || c.score > 69)) return false;
        if (scoreRange === 'below-50' && c.score >= 50) return false;
      }
      return true;
    });
  }, [calls, callIdQuery, employeeQuery, dateFrom, dateTo, categoryFilter, statusFilter, scoreRange]);

  const hasActiveFilters =
    callIdQuery ||
    employeeQuery ||
    dateFrom ||
    dateTo ||
    categoryFilter !== 'all' ||
    statusFilter !== 'all' ||
    scoreRange !== 'all';

  const clearFilters = () => {
    setCallIdQuery('');
    setEmployeeQuery('');
    setDateFrom('');
    setDateTo('');
    setCategoryFilter('all');
    setStatusFilter('all');
    setScoreRange('all');
  };

  return (
    <div className="space-y-5">
      {/* Search & Filters Card */}
      <section
        className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-5"
        style={{ boxShadow: 'var(--shadow-card)' }}
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-[var(--primary-500)]" />
            <h2 className="text-sm font-semibold text-[var(--text-950)]">
              Search & Filter Recorded Calls
            </h2>
          </div>
          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-default)] px-2.5 py-1 text-xs font-medium text-[var(--text-700)] hover:bg-[var(--surface-muted)]"
            >
              <X className="h-3.5 w-3.5" />
              Clear Filters
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-400)]" />
            <input
              type="text"
              value={callIdQuery}
              onChange={(e) => setCallIdQuery(e.target.value)}
              placeholder="Search Call ID (e.g. CALL-9040)"
              className="w-full rounded-xl border border-[var(--border-default)] bg-[var(--surface-page)] py-2 pl-8 pr-3 text-xs text-[var(--text-900)] placeholder:text-[var(--text-400)] focus:border-[var(--primary-500)] focus:outline-none"
            />
          </div>

          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-400)]" />
            <input
              type="text"
              value={employeeQuery}
              onChange={(e) => setEmployeeQuery(e.target.value)}
              placeholder="Employee Name or ID..."
              className="w-full rounded-xl border border-[var(--border-default)] bg-[var(--surface-page)] py-2 pl-8 pr-3 text-xs text-[var(--text-900)] placeholder:text-[var(--text-400)] focus:border-[var(--primary-500)] focus:outline-none"
            />
          </div>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            aria-label="Filter by call category"
            className="w-full rounded-xl border border-[var(--border-default)] bg-[var(--surface-page)] px-3 py-2 text-xs text-[var(--text-900)] focus:border-[var(--primary-500)] focus:outline-none"
          >
            <option value="all">All Categories</option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filter by analysis status"
            className="w-full rounded-xl border border-[var(--border-default)] bg-[var(--surface-page)] px-3 py-2 text-xs text-[var(--text-900)] focus:border-[var(--primary-500)] focus:outline-none"
          >
            <option value="all">All Analysis Statuses</option>
            {STATUSES.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>

          <select
            value={scoreRange}
            onChange={(e) => setScoreRange(e.target.value as ScoreRangeFilter)}
            aria-label="Filter by score range"
            className="w-full rounded-xl border border-[var(--border-default)] bg-[var(--surface-page)] px-3 py-2 text-xs text-[var(--text-900)] focus:border-[var(--primary-500)] focus:outline-none"
          >
            <option value="all">All Score Ranges</option>
            <option value="90-100">90% – 100% (Excellent)</option>
            <option value="70-89">70% – 89% (Good)</option>
            <option value="50-69">50% – 69% (Needs Attention)</option>
            <option value="below-50">Below 50% (Low Score)</option>
          </select>

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:col-span-2 lg:col-span-3">
            <div className="flex min-w-0 flex-1 items-center gap-2">
              <span className="text-[11px] font-medium text-[var(--text-500)] shrink-0">From</span>
              <input
                type="date"
                value={dateFrom}
                onChange={(e) => setDateFrom(e.target.value)}
                aria-label="Date from"
                className="w-full rounded-xl border border-[var(--border-default)] bg-[var(--surface-page)] px-3 py-2 text-xs text-[var(--text-900)] focus:border-[var(--primary-500)] focus:outline-none"
              />
            </div>
            <div className="flex min-w-0 flex-1 items-center gap-2">
              <span className="text-[11px] font-medium text-[var(--text-500)] shrink-0">To</span>
              <input
                type="date"
                value={dateTo}
                onChange={(e) => setDateTo(e.target.value)}
                aria-label="Date to"
                className="w-full rounded-xl border border-[var(--border-default)] bg-[var(--surface-page)] px-3 py-2 text-xs text-[var(--text-900)] focus:border-[var(--primary-500)] focus:outline-none"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Calls Table */}
      <section
        className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-5"
        style={{ boxShadow: 'var(--shadow-card)' }}
      >
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-base font-semibold text-[var(--text-950)]">
              Recorded Calls ({filteredCalls.length})
            </h2>
            <p className="text-xs text-[var(--text-500)]">
              Click Listen to open the audio playback console for any call recording.
            </p>
          </div>
        </div>

        {filteredCalls.length === 0 ? (
          <EmptyState
            title="No matching calls found"
            description="Try adjusting your Call ID, employee search, date range, or score filter."
            actionLabel="Clear All Filters"
            onAction={clearFilters}
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[var(--border-subtle)] text-[var(--text-500)]">
                  <th className="pb-3 font-semibold">Call ID</th>
                  <th className="pb-3 font-semibold">Employee Name</th>
                  <th className="pb-3 font-semibold">Employee ID</th>
                  <th className="pb-3 font-semibold">Call Date</th>
                  <th className="pb-3 font-semibold">Duration</th>
                  <th className="pb-3 font-semibold">Call Category</th>
                  <th className="pb-3 font-semibold text-right">Score</th>
                  <th className="pb-3 font-semibold">Analysis Status</th>
                  <th className="pb-3 font-semibold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)]">
                {filteredCalls.map((call) => (
                  <tr key={call.id} className="hover:bg-[var(--surface-muted)]/50">
                    <td className="py-3 font-mono font-semibold text-[var(--text-950)]">
                      {call.id}
                    </td>
                    <td className="py-3 font-medium text-[var(--text-900)]">{call.employeeName}</td>
                    <td className="py-3 font-mono text-[var(--text-600)]">{call.employeeId}</td>
                    <td className="py-3 text-[var(--text-600)] whitespace-nowrap">
                      {formatCallDate(call.date)}
                    </td>
                    <td className="py-3 font-mono text-[var(--text-700)]">
                      {formatDuration(call.durationSeconds)}
                    </td>
                    <td className="py-3 text-[var(--text-700)]">{call.category}</td>
                    <td className="py-3 text-right">
                      {call.score !== null ? (
                        <span
                          className={`inline-block rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${getScoreBadgeClasses(
                            call.score
                          )}`}
                        >
                          {call.score}%
                        </span>
                      ) : (
                        <span className="text-[var(--text-400)]">—</span>
                      )}
                    </td>
                    <td className="py-3">
                      <AnalysisStatusBadge status={call.status} />
                    </td>
                    <td className="py-3 text-right">
                      <button
                        onClick={() => setActiveCall(call)}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--primary-500)] px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[var(--primary-hover)]"
                      >
                        <Headphones className="h-3.5 w-3.5" />
                        Listen
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <AudioPlayerModal call={activeCall} onClose={() => setActiveCall(null)} />
    </div>
  );
};
