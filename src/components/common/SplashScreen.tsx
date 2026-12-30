import React, { useEffect, useState } from 'react';
import { Logo } from './Logo';
import { markSplashActive, markSplashDone } from '../../utils/splashSignal';

const SPLASH_SESSION_KEY = 'raqeeb_splash_shown';

interface SplashScreenProps {
  onComplete?: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onComplete }) => {
  const [shouldRender, setShouldRender] = useState<boolean>(() => {
    const show = sessionStorage.getItem(SPLASH_SESSION_KEY) !== 'true';
    if (show) markSplashActive();
    return show;
  });
  const [isFadingOut, setIsFadingOut] = useState(false);

  useEffect(() => {
    if (!shouldRender) return;

    sessionStorage.setItem(SPLASH_SESSION_KEY, 'true');

    const fadeTimer = setTimeout(() => {
      setIsFadingOut(true);
      markSplashDone();
    }, 2000);

    const removeTimer = setTimeout(() => {
      setShouldRender(false);
      onComplete?.();
    }, 2480);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, [shouldRender, onComplete]);

  if (!shouldRender) return null;

  return (
    <div
      aria-label="Loading RAQEEB Platform"
      className={`fixed inset-0 z-[100] flex h-screen w-screen flex-col items-center justify-center overflow-hidden transition-opacity duration-500 ease-out ${
        isFadingOut ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
      style={{
        background:
          'radial-gradient(circle at 25% 20%, rgba(52, 10, 14, 0.55) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(129, 129, 93, 0.16) 0%, transparent 45%), linear-gradient(155deg, #020c45 0%, #05114d 58%, #340A0E 100%)',
      }}
    >
      {/* Subtle ambient ring */}
      <div className="splash-enter relative flex flex-col items-center px-6 text-center">
        <div className="relative flex w-80 items-center justify-center sm:w-[420px]">
          <Logo variant="light" alt="RAQEEB (رقيب) Logo" className="h-auto w-full" />
        </div>

        <h1 className="mt-6 text-2xl font-bold tracking-tight text-[#f2f2f2] sm:text-3xl">
          RAQEEB <span className="font-semibold text-[#b2b293]">(رقيب)</span>
        </h1>
        <p className="mt-1.5 text-xs font-medium tracking-wide text-[#f2f2f2]/75 sm:text-sm">
          AI Call Quality Monitoring &amp; Analysis Platform
        </p>

        {/* Minimal sleek progress bar */}
        <div className="mt-8 w-52 overflow-hidden rounded-full bg-white/12 p-0.5 sm:w-64">
          <div
            className="splash-progress h-1.5 rounded-full"
            style={{
              background: 'linear-gradient(90deg, #81815D 0%, #f2f2f2 100%)',
            }}
          />
        </div>
      </div>
    </div>
  );
};
