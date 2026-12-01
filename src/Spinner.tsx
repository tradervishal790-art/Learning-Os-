// Shared loading indicator — a ring of dots tracing an infinity loop: a bright,
// slightly larger head with a fading dotted tail. Icon only (no visible text);
// the accessible name comes from the existing loadingScreen translation.
import { useTranslation } from './i18n/LanguageContext';

const DOTS = 30;
const CYCLE = 1.8; // seconds for one lap
const VB_W = 56;
const VB_H = 24;
const A = 25; // half-width of the loop

// Lemniscate of Bernoulli, evenly sampled.
const DOT_LIST = Array.from({ length: DOTS }, (_, i) => {
  const t = (i / DOTS) * Math.PI * 2;
  const d = 1 + Math.sin(t) ** 2;
  return {
    i,
    x: +(VB_W / 2 + (A * Math.cos(t)) / d).toFixed(2),
    y: +(VB_H / 2 + (A * Math.sin(t) * Math.cos(t)) / d).toFixed(2),
    // Negative delay so the bright head travels in the direction of increasing i.
    delay: +(-((DOTS - i) / DOTS) * CYCLE).toFixed(3),
  };
});

const CSS = `
@keyframes ld-trail{0%{opacity:1;transform:scale(1.55)}35%{opacity:.5;transform:scale(1)}100%{opacity:.07;transform:scale(.6)}}
.ld-dot{transform-box:fill-box;transform-origin:center;animation:ld-trail ${CYCLE}s linear infinite}
@media (prefers-reduced-motion:reduce){.ld-dot{animation:none;opacity:.55}}
`;

interface SpinnerProps {
  /** Height in px (width follows the loop's 7:3 shape). */
  size?: number;
  /** 'brand' = indigo; 'current' = inherit the text colour (inside buttons / dark screens). */
  tone?: 'brand' | 'current';
  className?: string;
}

export function Spinner({ size = 28, tone = 'brand', className = '' }: SpinnerProps) {
  const t = useTranslation();
  const color = tone === 'brand' ? 'text-indigo-600 dark:text-indigo-400' : '';
  const h = Math.max(size, 22); // dots vanish below this
  return (
    <svg
      role="status"
      aria-label={t.loadingScreen.loading}
      width={Math.round((h * VB_W) / VB_H)}
      height={h}
      viewBox={`0 0 ${VB_W} ${VB_H}`}
      className={`inline-block shrink-0 ${color} ${className}`}
    >
      <style>{CSS}</style>
      {DOT_LIST.map((d) => (
        <circle
          key={d.i}
          className="ld-dot"
          cx={d.x}
          cy={d.y}
          r="1.25"
          fill="currentColor"
          style={{ animationDelay: `${d.delay}s` }}
        />
      ))}
    </svg>
  );
}

/** Centered spinner for a page / section that is still loading. */
export function PageSpinner({ fullScreen = false }: { fullScreen?: boolean }) {
  return (
    <div className={`flex w-full items-center justify-center ${fullScreen ? 'min-h-dvh' : 'py-24'}`}>
      <Spinner size={34} />
    </div>
  );
}
