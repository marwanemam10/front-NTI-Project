import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Pause, Play, Volume2, VolumeX, Radio } from 'lucide-react';
import type { Call } from '../../types';
import { formatCallDate, formatDuration } from '../../utils/formatters';
import { getDemoCallAudioUrl } from '../../utils/demoAudio';

interface AudioPlayerProps {
  call: Call;
  compact?: boolean;
}

const PLAYBACK_SPEEDS = [1, 1.25, 1.5, 2] as const;

export const AudioPlayer: React.FC<AudioPlayerProps> = ({ call, compact = false }) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(Math.min(Math.max(call.durationSeconds, 12), 60));
  const [volume, setVolume] = useState(0.8);
  const [isMuted, setIsMuted] = useState(false);
  const [playbackRate, setPlaybackRate] = useState<number>(1);

  const audioUrl = useMemo(
    () => getDemoCallAudioUrl(call.id, call.durationSeconds),
    [call.id, call.durationSeconds]
  );

  useEffect(() => {
    setIsPlaying(false);
    setCurrentTime(0);
    setPlaybackRate(1);
    const el = audioRef.current;
    if (el) {
      el.pause();
      el.currentTime = 0;
      el.playbackRate = 1;
    }
  }, [call.id]);

  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;
    el.volume = isMuted ? 0 : volume;
  }, [volume, isMuted]);

  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;
    el.playbackRate = playbackRate;
  }, [playbackRate]);

  const togglePlay = async () => {
    const el = audioRef.current;
    if (!el) return;
    if (isPlaying) {
      el.pause();
      setIsPlaying(false);
    } else {
      try {
        await el.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextTime = Number(e.target.value);
    setCurrentTime(nextTime);
    if (audioRef.current) {
      audioRef.current.currentTime = nextTime;
    }
  };

  const progressPercent = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <div className="rounded-xl border border-[var(--border-default)] bg-[var(--surface-muted)] p-4">
      <audio
        ref={audioRef}
        src={audioUrl}
        onLoadedMetadata={(e) => {
          const d = e.currentTarget.duration;
          if (Number.isFinite(d) && d > 0) setDuration(d);
        }}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onEnded={() => setIsPlaying(false)}
      />

      {/* Call metadata header */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-[var(--text-900)]">{call.id}</span>
            <span className="rounded-md bg-[var(--primary-100)] px-2 py-0.5 text-[11px] font-medium text-[var(--primary-700)]">
              {call.category}
            </span>
          </div>
          {!compact && (
            <p className="mt-0.5 text-xs text-[var(--text-600)]">
              {call.employeeName} ({call.employeeId}) • {formatCallDate(call.date)} • Recorded:{' '}
              {formatDuration(call.durationSeconds)}
            </p>
          )}
        </div>
        <span className="inline-flex items-center gap-1 rounded-full border border-[var(--border-default)] bg-[var(--surface-card)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--text-600)]">
          <Radio className="h-3 w-3 text-[var(--primary-500)]" />
          Simulated Demo Audio Asset
        </span>
      </div>

      {/* Timeline & Seek */}
      <div className="mb-3">
        <div className="relative flex items-center">
          <input
            type="range"
            min={0}
            max={duration || 1}
            step={0.1}
            value={currentTime}
            onChange={handleSeek}
            aria-label="Seek audio timeline"
            className="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-[var(--border-default)] accent-[var(--primary-500)]"
            style={{
              background: `linear-gradient(to right, var(--primary-500) ${progressPercent}%, var(--border-default) ${progressPercent}%)`,
            }}
          />
        </div>
        <div className="mt-1.5 flex items-center justify-between text-xs font-medium tabular-nums text-[var(--text-600)]">
          <span>{formatDuration(currentTime)}</span>
          <span>{formatDuration(duration)}</span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={togglePlay}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--primary-500)] text-white shadow-sm transition-colors hover:bg-[var(--primary-600)]"
            aria-label={isPlaying ? 'Pause call recording' : 'Play call recording'}
          >
            {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="ml-0.5 h-4 w-4" />}
          </button>

          {/* Volume */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsMuted((m) => !m)}
              className="rounded-lg p-1.5 text-[var(--text-600)] hover:bg-[var(--surface-card)] hover:text-[var(--text-900)]"
              aria-label={isMuted ? 'Unmute' : 'Mute'}
            >
              {isMuted || volume === 0 ? (
                <VolumeX className="h-4 w-4" />
              ) : (
                <Volume2 className="h-4 w-4" />
              )}
            </button>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={isMuted ? 0 : volume}
              onChange={(e) => {
                setIsMuted(false);
                setVolume(Number(e.target.value));
              }}
              aria-label="Volume"
              className="h-1.5 w-20 cursor-pointer appearance-none rounded-lg bg-[var(--border-default)] accent-[var(--primary-500)]"
            />
          </div>
        </div>

        {/* Playback speed */}
        <div className="flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-card)] p-0.5">
          {PLAYBACK_SPEEDS.map((speed) => (
            <button
              key={speed}
              type="button"
              onClick={() => setPlaybackRate(speed)}
              className={`rounded-md px-2 py-1 text-xs font-medium transition-colors ${
                playbackRate === speed
                  ? 'bg-[var(--primary-500)] text-white'
                  : 'text-[var(--text-600)] hover:text-[var(--text-900)]'
              }`}
            >
              {speed}x
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
