// Shared loading indicator — a ring of fine ticks with a fading tail that steps
// around (the classic "buffer" loader). Icon only (no visible text); the
// accessible name comes from the existing loadingScreen translation.
import { useTranslation } from './i18n/LanguageContext';

const TICKS = 24;
// Bright tick at 12 o'clock, tail fading counter-clockwise behind it.
const TICK_LIST = Array.from({ length: TICKS }, (_, i) => ({
  angle: (i * 360) / TICKS,
  opacity: 1 - (((TICKS - i) % TICKS) / TICKS) * 0.88,
}));

interface SpinnerProps {
  size?: number;
  /** 'brand' = indigo; 'current' = inherit the text colour (inside buttons / dark screens). */
  tone?: 'brand' | 'current';
  className?: string;
}

export function Spinner({ size = 28, tone = 'brand', className = '' }: SpinnerProps) {
  const t = useTranslation();
  const color = tone === 'brand' ? 'text-indigo-600 dark:text-indigo-400' : '';
  return (
    <svg
      role="status"
      aria-label={t.loadingScreen.loading}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={`inline-block shrink-0 animate-spin motion-reduce:animate-pulse ${color} ${className}`}
      style={{ animationTimingFunction: `steps(${TICKS}, end)` }}
    >
      {TICK_LIST.map((tick) => (
        <line
          key={tick.angle}
          x1="12"
          y1="2.2"
          x2="12"
          y2="6.4"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity={tick.opacity}
          transform={`rotate(${tick.angle} 12 12)`}
        />
      ))}
    </svg>
  );
}

/** Centered spinner for a page / section that is still loading. */
export function PageSpinner({ fullScreen = false }: { fullScreen?: boolean }) {
  return (
    <div className={`flex w-full items-center justify-center ${fullScreen ? 'min-h-dvh' : 'py-24'}`}>
      <Spinner size={36} />
    </div>
  );
}
