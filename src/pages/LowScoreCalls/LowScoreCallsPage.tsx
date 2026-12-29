import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ClipboardCheck,
  Filter,
  MessageSquare,
  Search,
  Ticket as TicketIcon,
  X,
  Eye,
} from 'lucide-react';
import { useAppData } from '../../context/AppDataContext';
import { useToast } from '../../context/ToastContext';
import { getTicketByCallId } from '../../data/mockCalls';
import type { Call, CallCategory, LowScoreReviewStatus } from '../../types';
import { ReviewStatusBadge } from '../../components/common/StatusBadge';
import { EmptyState } from '../../components/common/EmptyState';
import { AudioPlayer } from '../../components/audio/AudioPlayer';
import { formatCallDate, formatDuration, getScoreBadgeClasses } from '../../utils/formatters';
import { useEscapeKey } from '../../hooks/useEscapeKey';

const CATEGORIES: CallCategory[] = [
  'Card Dispute',
  'Account Inquiry',
  'Loan Servicing',
  'Fraud Alert',
  'Wire Transfer',
  'Complaint Escalation',
  'Mobile Banking',
];

const REVIEW_STATUSES: LowScoreReviewStatus[] = ['Pending Review', 'Under Review', 'Reviewed'];

export const LowScoreCallsPage: React.FC = () => {
  const { calls, updateCallReviewStatus, updateCallReviewComment } = useAppData();
  const { addToast } = useToast();

  const [callIdQuery, setCallIdQuery] = useState('');
  const [employeeQuery, setEmployeeQuery] = useState('');
  const [ticketIdQuery, setTicketIdQuery] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [reviewStatusFilter, setReviewStatusFilter] = useState('all');
  const [selectedCallId, setSelectedCallId] = useState<string | null>(null);
  const closeReview = useCallback(() => setSelectedCallId(null), []);
  useEscapeKey(selectedCallId !== null, closeReview);
  const [commentDraft, setCommentDraft] = useState('');

  // Strictly score < 50 (score === 50 is explicitly excluded)
  const lowScoreCalls = useMemo(() => {
    return calls.filter(
      (c) => c.status === 'Completed' && c.score !== null && c.score < 50
    );
  }, [calls]);

  const overviewStats = useMemo(() => {
    const total = lowScoreCalls.length;
    const pendingReview = lowScoreCalls.filter(
      (c) => (c.reviewStatus ?? 'Pending Review') === 'Pending Review'
    ).length;
    const reviewed = lowScoreCalls.filter((c) => c.reviewStatus === 'Reviewed').length;
    const avgScore =
      total > 0
        ? Math.round((lowScoreCalls.reduce((s, c) => s + (c.score ?? 0), 0) / total) * 10) / 10
        : 0;

    return { total, pendingReview, reviewed, avgScore };
  }, [lowScoreCalls]);

  const filteredCalls = useMemo(() => {
    return lowScoreCalls.filter((c) => {
      const currentReviewStatus = c.reviewStatus ?? 'Pending Review';
      if (currentReviewStatus === 'Reviewed') {
        return false;
      }
      if (callIdQuery.trim() && !c.id.toLowerCase().includes(callIdQuery.trim().toLowerCase())) {
        return false;
      }
      if (employeeQuery.trim()) {
        const q = employeeQuery.trim().toLowerCase();
        if (!c.employeeName.toLowerCase().includes(q) && !c.employeeId.toLowerCase().includes(q)) {
          return false;
        }
      }
      if (
        ticketIdQuery.trim() &&
        !c.ticketId.toLowerCase().includes(ticketIdQuery.trim().toLowerCase())
      ) {
        return false;
      }
      if (dateFrom && c.date.slice(0, 10) < dateFrom) return false;
      if (dateTo && c.date.slice(0, 10) > dateTo) return false;
      if (categoryFilter !== 'all' && c.category !== categoryFilter) return false;
      if (
        reviewStatusFilter !== 'all' &&
        (c.reviewStatus ?? 'Pending Review') !== reviewStatusFilter
      ) {
        return false;
      }
      return true;
    });
  }, [
    lowScoreCalls,
    callIdQuery,
    employeeQuery,
    ticketIdQuery,
    dateFrom,
    dateTo,
    categoryFilter,
    reviewStatusFilter,
  ]);

  const hasFilters =
    callIdQuery ||
    employeeQuery ||
    ticketIdQuery ||
    dateFrom ||
    dateTo ||
    categoryFilter !== 'all' ||
    reviewStatusFilter !== 'all';

  const clearFilters = () => {
    setCallIdQuery('');
    setEmployeeQuery('');
    setTicketIdQuery('');
    setDateFrom('');
    setDateTo('');
    setCategoryFilter('all');
    setReviewStatusFilter('all');
  };

  const selectedCall: Call | null = useMemo(
    () => lowScoreCalls.find((c) => c.id === selectedCallId) ?? null,
    [lowScoreCalls, selectedCallId]
  );

  const selectedTicket = selectedCall ? getTicketByCallId(selectedCall.id) : undefined;

  useEffect(() => {
    setCommentDraft(selectedCall?.reviewComment ?? '');
  }, [selectedCall?.id, selectedCall?.reviewComment]);

  const handleSaveComment = () => {
    if (!selectedCall) return;
    updateCallReviewComment(selectedCall.id, commentDraft.trim());
    addToast({
      title: 'Comment Saved',
      description: `Reviewer notes saved for ${selectedCall.id}.`,
      type: 'success',
    });
  };

  const handleStatusChange = (callId: string, nextStatus: LowScoreReviewStatus) => {
    if (selectedCall && commentDraft.trim() !== (selectedCall.reviewComment ?? '')) {
      updateCallReviewComment(callId, commentDraft.trim());
    }
    updateCallReviewStatus(callId, nextStatus);
    if (nextStatus === 'Reviewed') {
      setSelectedCallId(null);
      addToast({
        title: 'Call Reviewed',
        description: `${callId} marked as "Reviewed" and removed from the QC queue.`,
        type: 'success',
      });
    } else {
      addToast({
        title: 'Review Status Updated',
        description: `${callId} marked as "${nextStatus}".`,
        type: 'success',
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* A. Overview KPIs */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div
          className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-4"
          style={{ boxShadow: 'var(--shadow-card)' }}
        >
          <div className="flex items-center justify-between text-xs font-medium text-[var(--text-600)]">
            <span>Total Low-Score Calls</span>
            <AlertTriangle className="h-4 w-4 text-rose-500" />
          </div>
          <p className="mt-2 text-2xl font-bold text-[var(--text-950)]">{overviewStats.total}</p>
          <p className="mt-1 text-[11px] text-[var(--text-500)]">Strictly below 50% threshold</p>
        </div>

        <div
          className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-4"
          style={{ boxShadow: 'var(--shadow-card)' }}
        >
          <div className="flex items-center justify-between text-xs font-medium text-[var(--text-600)]">
            <span>New Requiring Review</span>
            <ClipboardCheck className="h-4 w-4 text-amber-500" />
          </div>
          <p className="mt-2 text-2xl font-bold text-rose-600 dark:text-rose-400">
            {overviewStats.pendingReview}
          </p>
          <p className="mt-1 text-[11px] text-[var(--text-500)]">Pending Review status</p>
        </div>

        <div
          className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-4"
          style={{ boxShadow: 'var(--shadow-card)' }}
        >
          <div className="flex items-center justify-between text-xs font-medium text-[var(--text-600)]">
            <span>Reviewed Calls</span>
            <CheckCircle2 className="h-4 w-4 text-emerald-500" />
          </div>
          <p className="mt-2 text-2xl font-bold text-emerald-600 dark:text-emerald-400">
            {overviewStats.reviewed}
          </p>
          <p className="mt-1 text-[11px] text-[var(--text-500)]">QC audit completed</p>
        </div>

        <div
          className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-4"
          style={{ boxShadow: 'var(--shadow-card)' }}
        >
          <div className="flex items-center justify-between text-xs font-medium text-[var(--text-600)]">
            <span>Avg Low-Score Rating</span>
            <TicketIcon className="h-4 w-4 text-[var(--primary-500)]" />
          </div>
          <p className="mt-2 text-2xl font-bold text-[var(--text-950)]">
            {overviewStats.avgScore}%
          </p>
          <p className="mt-1 text-[11px] text-[var(--text-500)]">Across flagged calls</p>
        </div>
      </section>

      {/* D. Filters */}
      <section
        className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-5"
        style={{ boxShadow: 'var(--shadow-card)' }}
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-[var(--primary-500)]" />
            <h2 className="text-sm font-semibold text-[var(--text-950)]">
              Filter Low-Score Quality Control Queue
            </h2>
          </div>
          {hasFilters && (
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
              placeholder="Search Call ID..."
              className="w-full rounded-xl border border-[var(--border-default)] bg-[var(--surface-page)] py-2 pl-8 pr-3 text-xs text-[var(--text-900)] placeholder:text-[var(--text-400)] focus:border-[var(--primary-500)] focus:outline-none"
            />
          </div>

          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-400)]" />
            <input
              type="text"
              value={employeeQuery}
              onChange={(e) => setEmployeeQuery(e.target.value)}
              placeholder="Search Employee..."
              className="w-full rounded-xl border border-[var(--border-default)] bg-[var(--surface-page)] py-2 pl-8 pr-3 text-xs text-[var(--text-900)] placeholder:text-[var(--text-400)] focus:border-[var(--primary-500)] focus:outline-none"
            />
          </div>

          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-400)]" />
            <input
              type="text"
              value={ticketIdQuery}
              onChange={(e) => setTicketIdQuery(e.target.value)}
              placeholder="Search Ticket ID (e.g. TKT-9048)"
              className="w-full rounded-xl border border-[var(--border-default)] bg-[var(--surface-page)] py-2 pl-8 pr-3 text-xs text-[var(--text-900)] placeholder:text-[var(--text-400)] focus:border-[var(--primary-500)] focus:outline-none"
            />
          </div>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            aria-label="Filter by ticket category"
            className="w-full rounded-xl border border-[var(--border-default)] bg-[var(--surface-page)] px-3 py-2 text-xs text-[var(--text-900)] focus:border-[var(--primary-500)] focus:outline-none"
          >
            <option value="all">All Ticket Categories</option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <select
            value={reviewStatusFilter}
            onChange={(e) => setReviewStatusFilter(e.target.value)}
            aria-label="Filter by review status"
            className="w-full rounded-xl border border-[var(--border-default)] bg-[var(--surface-page)] px-3 py-2 text-xs text-[var(--text-900)] focus:border-[var(--primary-500)] focus:outline-none"
          >
            <option value="all">All Review Statuses</option>
            {REVIEW_STATUSES.filter((st) => st !== 'Reviewed').map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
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

      {/* B. Low Score Calls Table */}
      <section
        className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-5"
        style={{ boxShadow: 'var(--shadow-card)' }}
      >
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-base font-semibold text-[var(--text-950)]">
              Flagged Calls Below 50% ({filteredCalls.length})
            </h2>
            <p className="text-xs text-[var(--text-500)]">
              Calls scoring 50% or higher and reviewed calls are automatically excluded from this QC queue.
            </p>
          </div>
        </div>

        {filteredCalls.length === 0 ? (
          <EmptyState
            title="No low-score calls match your filters"
            description="Adjust your search or filter criteria to view flagged quality control records."
            actionLabel="Clear Filters"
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
                  <th className="pb-3 font-semibold text-right">Quality Score</th>
                  <th className="pb-3 font-semibold pl-4">Ticket ID</th>
                  <th className="pb-3 font-semibold">Ticket Category</th>
                  <th className="pb-3 font-semibold">Review Status</th>
                  <th className="pb-3 font-semibold text-right">Inspect</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)]">
                {filteredCalls.map((call) => (
                  <tr
                    key={call.id}
                    onClick={() => setSelectedCallId(call.id)}
                    className="cursor-pointer hover:bg-[var(--surface-muted)]/60"
                  >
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
                    <td className="py-3 text-right">
                      <span
                        className={`inline-block rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${getScoreBadgeClasses(
                          call.score
                        )}`}
                      >
                        {call.score}%
                      </span>
                    </td>
                    <td className="py-3 pl-4 font-mono font-medium text-[var(--primary-700)]">
                      {call.ticketId}
                    </td>
                    <td className="py-3 text-[var(--text-700)]">{call.category}</td>
                    <td className="py-3">
                      <ReviewStatusBadge status={call.reviewStatus ?? 'Pending Review'} />
                    </td>
                    <td className="py-3 text-right">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedCallId(call.id);
                        }}
                        className="inline-flex items-center gap-1 rounded-xl border border-[var(--primary-300)] bg-[var(--primary-50)] px-2.5 py-1 text-xs font-semibold text-[var(--primary-700)] hover:bg-[var(--primary-100)]"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        Review
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* C & E. Call and Ticket Information Modal + Review Status Control */}
      {selectedCall && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
          onClick={() => setSelectedCallId(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="qc-modal-title"
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[var(--border-default)] bg-[var(--surface-card)] p-6 shadow-xl"
            style={{ boxShadow: 'var(--shadow-elevated)' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
              <div>
                <div className="flex items-center gap-2.5">
                  <h2 id="qc-modal-title" className="text-lg font-bold text-[var(--text-950)]">
                    QC Record — {selectedCall.id}
                  </h2>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${getScoreBadgeClasses(
                      selectedCall.score
                    )}`}
                  >
                    Score: {selectedCall.score}%
                  </span>
                </div>
                <p className="mt-1 text-xs text-[var(--text-600)]">
                  Employee: <strong>{selectedCall.employeeName}</strong> ({selectedCall.employeeId})
                  • {formatCallDate(selectedCall.date)}
                </p>
              </div>
              <button
                onClick={() => setSelectedCallId(null)}
                className="rounded-lg p-1.5 text-[var(--text-500)] hover:bg-[var(--surface-muted)]"
                aria-label="Close QC modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 space-y-5">
              {/* Call Recording Playback */}
              <div>
                <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-[var(--text-500)]">
                  Call Recording Playback
                </h3>
                <AudioPlayer call={selectedCall} compact />
              </div>

              {/* Ticket Information */}
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-page)] p-4">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <TicketIcon className="h-4 w-4 text-[var(--primary-500)]" />
                    <h3 className="text-sm font-semibold text-[var(--text-950)]">
                      Associated Ticket: {selectedCall.ticketId}
                    </h3>
                  </div>
                  {selectedTicket && (
                    <span className="rounded-md bg-[var(--primary-100)] px-2 py-0.5 text-[11px] font-semibold text-[var(--primary-700)]">
                      Priority: {selectedTicket.priority}
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-3 text-xs sm:grid-cols-3">
                  <div>
                    <span className="block text-[var(--text-500)]">Ticket Category</span>
                    <span className="mt-0.5 block font-semibold text-[var(--text-900)]">
                      {selectedTicket?.category ?? selectedCall.category}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[var(--text-500)]">Customer Segment</span>
                    <span className="mt-0.5 block font-semibold text-[var(--text-900)]">
                      {selectedTicket?.customerSegment ?? 'Retail'}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[var(--text-500)]">Ticket Resolution</span>
                    <span className="mt-0.5 block font-semibold text-[var(--text-900)]">
                      {selectedTicket?.resolutionStatus ?? 'Open'}
                    </span>
                  </div>
                </div>

                {selectedTicket && (
                  <div className="mt-3 space-y-2 border-t border-[var(--border-subtle)] pt-3 text-xs">
                    <div>
                      <span className="font-semibold text-[var(--text-800)]">Subject: </span>
                      <span className="text-[var(--text-700)]">{selectedTicket.subject}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-[var(--text-800)]">Details: </span>
                      <span className="text-[var(--text-600)]">{selectedTicket.summary}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-[var(--text-800)]">SOP Reference: </span>
                      <code className="rounded bg-[var(--surface-muted)] px-1.5 py-0.5 text-[11px] text-[var(--primary-700)]">
                        {selectedTicket.sopReference}
                      </code>
                    </div>
                  </div>
                )}
              </div>

              {/* Reviewer Comments Box */}
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-page)] p-4">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <MessageSquare className="h-4 w-4 text-[var(--primary-500)]" />
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-600)]">
                      Reviewer Comments
                    </h3>
                  </div>
                  {selectedCall.reviewComment && (
                    <span className="text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                      Saved
                    </span>
                  )}
                </div>
                <textarea
                  rows={3}
                  value={commentDraft}
                  onChange={(e) => setCommentDraft(e.target.value)}
                  placeholder="Add quality control observations, coaching notes, or ticket discrepancy details..."
                  className="w-full rounded-xl border border-[var(--border-default)] bg-[var(--surface-card)] p-3 text-xs text-[var(--text-900)] placeholder:text-[var(--text-400)] focus:border-[var(--primary-500)] focus:outline-none focus:ring-2 focus:ring-[var(--primary-500)]/20"
                />
                <div className="mt-2.5 flex justify-end">
                  <button
                    type="button"
                    onClick={handleSaveComment}
                    className="rounded-xl border border-[var(--primary-300)] bg-[var(--primary-50)] px-3.5 py-1.5 text-xs font-semibold text-[var(--primary-700)] transition-colors hover:bg-[var(--primary-100)]"
                  >
                    Save Comment
                  </button>
                </div>
              </div>

              {/* E. Review Status Action */}
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-page)] p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-600)]">
                      Quality Control Review Status
                    </h3>
                    <p className="mt-0.5 text-xs text-[var(--text-500)]">
                      Update the local review status for this flagged call.
                    </p>
                  </div>
                  <ReviewStatusBadge status={selectedCall.reviewStatus ?? 'Pending Review'} />
                </div>

                <div className="mt-3 grid grid-cols-3 gap-2">
                  {REVIEW_STATUSES.map((status) => {
                    const isCurrent = (selectedCall.reviewStatus ?? 'Pending Review') === status;
                    return (
                      <button
                        key={status}
                        type="button"
                        onClick={() => handleStatusChange(selectedCall.id, status)}
                        className={`rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
                          isCurrent
                            ? 'border-[var(--primary-500)] bg-[var(--primary-500)] text-white'
                            : 'border-[var(--border-default)] bg-[var(--surface-card)] text-[var(--text-700)] hover:bg-[var(--surface-muted)]'
                        }`}
                      >
                        {status}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
