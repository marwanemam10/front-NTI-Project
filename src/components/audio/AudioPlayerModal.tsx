import React from 'react';
import { X, Headphones } from 'lucide-react';
import type { Call } from '../../types';
import { AudioPlayer } from './AudioPlayer';
import { formatCallDate, formatDuration } from '../../utils/formatters';
import { AnalysisStatusBadge } from '../common/StatusBadge';
import { useEscapeKey } from '../../hooks/useEscapeKey';

interface AudioPlayerModalProps {
  call: Call | null;
  onClose: () => void;
}

export const AudioPlayerModal: React.FC<AudioPlayerModalProps> = ({ call, onClose }) => {
  useEscapeKey(call !== null, onClose);

  if (!call) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="audio-modal-title"
    >
      <div
        className="w-full max-w-xl rounded-2xl border border-[var(--border-default)] bg-[var(--surface-card)] p-6 shadow-xl"
        style={{ boxShadow: 'var(--shadow-elevated)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--primary-100)] text-[var(--primary-600)]">
              <Headphones className="h-5 w-5" />
            </div>
            <div>
              <h2 id="audio-modal-title" className="text-base font-semibold text-[var(--text-900)]">
                Call Recording Playback
              </h2>
              <p className="text-xs text-[var(--text-600)]">
                {call.id} • {call.employeeName} ({call.employeeId})
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-[var(--text-500)] hover:bg-[var(--surface-muted)] hover:text-[var(--text-900)]"
            aria-label="Close audio player"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mb-4 grid grid-cols-2 gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-page)] p-3.5 text-xs sm:grid-cols-4">
          <div>
            <span className="block text-[var(--text-500)]">Call Date</span>
            <span className="mt-0.5 block font-medium text-[var(--text-900)]">
              {formatCallDate(call.date)}
            </span>
          </div>
          <div>
            <span className="block text-[var(--text-500)]">Duration</span>
            <span className="mt-0.5 block font-medium text-[var(--text-900)]">
              {formatDuration(call.durationSeconds)}
            </span>
          </div>
          <div>
            <span className="block text-[var(--text-500)]">Category</span>
            <span className="mt-0.5 block font-medium text-[var(--text-900)]">{call.category}</span>
          </div>
          <div>
            <span className="block text-[var(--text-500)]">Status</span>
            <div className="mt-0.5">
              <AnalysisStatusBadge status={call.status} />
            </div>
          </div>
        </div>

        <AudioPlayer call={call} compact />
      </div>
    </div>
  );
};
