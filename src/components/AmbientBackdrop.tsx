import type { CSSProperties } from 'react';

interface FloatingItem {
  id: string;
  left: string;
  size: number;
  duration: string;
  delay: string;
  drift: string;
  opacity: number;
  color: string;
  kind: 'heart' | 'balloon';
}

const FLOATING_ITEMS: FloatingItem[] = [
  { id: 'f1', left: '6%', size: 22, duration: '19s', delay: '-2s', drift: '16px', opacity: 0.42, color: '#f3a4c7', kind: 'heart' },
  { id: 'f2', left: '16%', size: 38, duration: '24s', delay: '-9s', drift: '-14px', opacity: 0.34, color: '#d7bef7', kind: 'balloon' },
  { id: 'f3', left: '28%', size: 18, duration: '17s', delay: '-14s', drift: '20px', opacity: 0.36, color: '#e8c56b', kind: 'heart' },
  { id: 'f4', left: '42%', size: 32, duration: '26s', delay: '-6s', drift: '12px', opacity: 0.26, color: '#f7bdd5', kind: 'balloon' },
  { id: 'f5', left: '58%', size: 20, duration: '20s', delay: '-12s', drift: '-18px', opacity: 0.38, color: '#c8a8f0', kind: 'heart' },
  { id: 'f6', left: '72%', size: 42, duration: '25s', delay: '-3s', drift: '15px', opacity: 0.3, color: '#f4d98d', kind: 'balloon' },
  { id: 'f7', left: '84%', size: 22, duration: '18s', delay: '-7s', drift: '-12px', opacity: 0.42, color: '#ee8cb8', kind: 'heart' },
  { id: 'f8', left: '93%', size: 36, duration: '23s', delay: '-16s', drift: '-16px', opacity: 0.32, color: '#d9c2f8', kind: 'balloon' },
];

const SPARKLES = [
  { id: 's1', top: '10%', left: '12%', size: 14, delay: '0s', duration: '3.2s' },
  { id: 's2', top: '18%', left: '86%', size: 16, delay: '-1.1s', duration: '3.8s' },
  { id: 's3', top: '38%', left: '8%', size: 12, delay: '-2.2s', duration: '3.5s' },
  { id: 's4', top: '52%', left: '92%', size: 15, delay: '-0.7s', duration: '4.1s' },
  { id: 's5', top: '70%', left: '14%', size: 13, delay: '-1.8s', duration: '3.3s' },
  { id: 's6', top: '82%', left: '84%', size: 14, delay: '-2.6s', duration: '3.9s' },
];

export function AmbientBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden z-0"
    >
      {/* Floating hearts and pastel balloons */}
      {FLOATING_ITEMS.map((item) => {
        const style = {
          left: item.left,
          bottom: '-64px',
          '--float-duration': item.duration,
          '--float-delay': item.delay,
          '--drift-x': item.drift,
          '--float-opacity': String(item.opacity),
        } as CSSProperties;

        return (
          <div
            key={item.id}
            className="animate-float-up absolute"
            style={style}
          >
            {item.kind === 'heart' ? (
              <svg
                width={item.size}
                height={item.size}
                viewBox="0 0 24 24"
                fill={item.color}
              >
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            ) : (
              <svg
                width={item.size}
                height={item.size * 1.45}
                viewBox="0 0 40 58"
                fill="none"
              >
                <ellipse cx="20" cy="20" rx="16" ry="19" fill={item.color} />
                <ellipse cx="14" cy="13" rx="4.5" ry="7" fill="rgba(255,255,255,0.42)" transform="rotate(-18 14 13)" />
                <path d="M17.5 38.5L22.5 38.5L20 42Z" fill={item.color} />
                <path
                  d="M20 42C19 47 22 50 19.5 56"
                  stroke={item.color}
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  opacity="0.7"
                />
              </svg>
            )}
          </div>
        );
      })}

      {/* Gentle twinkling gold sparkles */}
      {SPARKLES.map((s) => {
        const style = {
          top: s.top,
          left: s.left,
          '--sparkle-delay': s.delay,
          '--sparkle-duration': s.duration,
        } as CSSProperties;

        return (
          <svg
            key={s.id}
            width={s.size}
            height={s.size}
            viewBox="0 0 24 24"
            fill="#d8ad4c"
            className="animate-sparkle absolute"
            style={style}
          >
            <path d="M12 1L14.3 9.7L23 12L14.3 14.3L12 23L9.7 14.3L1 12L9.7 9.7L12 1Z" />
          </svg>
        );
      })}
    </div>
  );
}
