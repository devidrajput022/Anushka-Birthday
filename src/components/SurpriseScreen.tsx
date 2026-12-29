import { useState } from 'react';
import { RECIPIENT_NAME, SENDER_NAME } from '../config/birthdayConfig';

interface SurpriseScreenProps {
  onTapStart: () => void;
  onOpen: () => void;
}

export function SurpriseScreen({ onTapStart, onOpen }: SurpriseScreenProps) {
  const [opening, setOpening] = useState(false);

  const handleTap = () => {
    if (opening) return;
    setOpening(true);
    onTapStart();
    window.setTimeout(() => {
      onOpen();
    }, 780);
  };

  return (
    <section
      aria-label="Birthday gift surprise"
      className={`fixed inset-0 z-40 flex flex-col items-center justify-center px-6 py-10 transition-opacity duration-700 ${
        opening ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      style={{
        background:
          'radial-gradient(ellipse 90% 70% at 20% 15%, rgba(235, 212, 249, 0.85) 0%, transparent 62%), radial-gradient(ellipse 80% 65% at 85% 22%, rgba(252, 216, 232, 0.88) 0%, transparent 62%), radial-gradient(ellipse 75% 60% at 50% 90%, rgba(251, 238, 200, 0.65) 0%, transparent 65%), linear-gradient(180deg, #fff8fb 0%, #f5edfc 55%, #fff6ef 100%)',
      }}
    >
      {/* Subtle corner sparkles */}
      <svg
        aria-hidden="true"
        className="animate-sparkle absolute top-14 left-10 w-5 h-5 text-gold-400"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M12 1L14.3 9.7L23 12L14.3 14.3L12 23L9.7 14.3L1 12L9.7 9.7L12 1Z" />
      </svg>
      <svg
        aria-hidden="true"
        className="animate-sparkle absolute top-24 right-10 w-4 h-4 text-blush-400"
        style={{ animationDelay: '-1.4s' } as React.CSSProperties}
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M12 1L14.3 9.7L23 12L14.3 14.3L12 23L9.7 14.3L1 12L9.7 9.7L12 1Z" />
      </svg>
      <svg
        aria-hidden="true"
        className="animate-sparkle absolute bottom-24 left-12 w-4 h-4 text-lavender-400"
        style={{ animationDelay: '-0.8s' } as React.CSSProperties}
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M12 1L14.3 9.7L23 12L14.3 14.3L12 23L9.7 14.3L1 12L9.7 9.7L12 1Z" />
      </svg>

      <div className="relative z-10 flex flex-col items-center text-center max-w-md w-full">
        <p className="text-sm font-medium tracking-wide text-ink-500 mb-3">
          For {RECIPIENT_NAME} · From {SENDER_NAME}
        </p>

        <h1
          className="font-display text-3xl sm:text-4xl font-semibold text-ink-900 leading-tight mb-10"
          style={{ textWrap: 'balance' }}
        >
          A little birthday surprise is waiting for you
        </h1>

        {/* Interactive Gift Box */}
        <button
          type="button"
          onClick={handleTap}
          aria-label="Tap to open your birthday gift"
          className={`group relative flex flex-col items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-blush-500 rounded-3xl cursor-pointer transition-transform duration-300 active:scale-95 ${
            opening ? 'scale-105' : 'hover:scale-[1.03]'
          }`}
        >
          {/* Warm golden glow behind box */}
          <div
            aria-hidden="true"
            className={`absolute w-56 h-56 rounded-full blur-2xl transition-all duration-700 ${
              opening ? 'opacity-95 scale-150 bg-gold-200/80' : 'opacity-55 scale-100 bg-blush-200/70'
            }`}
          />

          {/* Crafted SVG Gift Box */}
          <div className={`relative w-52 h-52 sm:w-56 sm:h-56 ${opening ? '' : 'animate-gift-wobble'}`}>
            <svg
              viewBox="0 0 220 220"
              className="w-full h-full overflow-visible drop-shadow-[0_22px_28px_rgba(92,58,82,0.18)]"
              role="img"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="boxBodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#f8c2da" />
                  <stop offset="55%" stopColor="#e6a6cb" />
                  <stop offset="100%" stopColor="#cfa8ec" />
                </linearGradient>
                <linearGradient id="boxLidGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#fde0ed" />
                  <stop offset="100%" stopColor="#e0c2f7" />
                </linearGradient>
                <linearGradient id="goldRibbon" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#c99535" />
                  <stop offset="45%" stopColor="#f4da8d" />
                  <stop offset="70%" stopColor="#e1b64f" />
                  <stop offset="100%" stopColor="#b88427" />
                </linearGradient>
                <linearGradient id="goldBow" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#f6df98" />
                  <stop offset="55%" stopColor="#d9aa43" />
                  <stop offset="100%" stopColor="#b37f24" />
                </linearGradient>
              </defs>

              {/* Soft shadow ellipse */}
              <ellipse cx="110" cy="196" rx="74" ry="12" fill="rgba(92,58,82,0.14)" />

              {/* Inner light bursting out when opened */}
              <ellipse
                cx="110"
                cy="98"
                rx="60"
                ry="16"
                fill="#fff6c7"
                style={{
                  opacity: opening ? 1 : 0,
                  transform: opening ? 'scale(1.25)' : 'scale(0.6)',
                  transformOrigin: '110px 98px',
                  transition: 'all 0.55s cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              />

              {/* Box Body */}
              <rect x="40" y="96" width="140" height="96" rx="12" fill="url(#boxBodyGrad)" />
              {/* Subtle side shade */}
              <rect x="40" y="96" width="140" height="14" fill="rgba(92,58,82,0.08)" />
              {/* Vertical gold ribbon on body */}
              <rect x="97" y="96" width="26" height="96" fill="url(#goldRibbon)" />
              {/* Horizontal subtle ribbon sheen */}
              <rect x="40" y="138" width="140" height="14" fill="url(#goldRibbon)" opacity="0.9" />
              {/* Ribbon knot center shine */}
              <rect x="97" y="138" width="26" height="14" fill="#f7e4a8" opacity="0.55" />

              {/* Animated Lid Group */}
              <g
                style={{
                  transform: opening
                    ? 'translate(22px, -68px) rotate(24deg)'
                    : 'translate(0px, 0px) rotate(0deg)',
                  transformOrigin: '186px 96px',
                  transition: 'transform 0.72s cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              >
                {/* Bow Left Loop */}
                <path
                  d="M110 72 C92 34, 48 34, 58 64 C64 78, 92 78, 110 72 Z"
                  fill="url(#goldBow)"
                />
                <path
                  d="M104 70 C90 48, 66 48, 70 64"
                  stroke="#fff4c4"
                  strokeWidth="3"
                  strokeLinecap="round"
                  fill="none"
                  opacity="0.65"
                />
                {/* Bow Right Loop */}
                <path
                  d="M110 72 C128 34, 172 34, 162 64 C156 78, 128 78, 110 72 Z"
                  fill="url(#goldBow)"
                />
                <path
                  d="M116 70 C130 48, 154 48, 150 64"
                  stroke="#fff4c4"
                  strokeWidth="3"
                  strokeLinecap="round"
                  fill="none"
                  opacity="0.65"
                />
                {/* Bow Knot */}
                <ellipse cx="110" cy="70" rx="14" ry="11" fill="#e6ba53" />
                <ellipse cx="107" cy="67" rx="6" ry="4" fill="#fff4c6" opacity="0.65" />

                {/* Box Lid */}
                <rect x="30" y="72" width="160" height="30" rx="8" fill="url(#boxLidGrad)" />
                {/* Lid highlight */}
                <rect x="34" y="74" width="152" height="5" rx="3" fill="rgba(255,255,255,0.55)" />
                {/* Vertical gold ribbon on lid */}
                <rect x="97" y="72" width="26" height="30" fill="url(#goldRibbon)" />
              </g>
            </svg>
          </div>

          {/* Primary Call To Action */}
          <span className="relative mt-8 inline-flex items-center justify-center min-h-[52px] px-8 py-3 rounded-full bg-gradient-to-r from-blush-500 to-lavender-500 text-white font-semibold text-base tracking-wide shadow-[0_14px_30px_-10px_rgba(217,79,138,0.55)] group-hover:shadow-[0_18px_34px_-10px_rgba(217,79,138,0.65)] transition-all duration-200 whitespace-nowrap overflow-hidden">
            <span
              aria-hidden="true"
              className="shimmer-bar absolute inset-y-0 w-16 bg-white/25 -skew-x-20 pointer-events-none"
            />
            <span className="relative">Tap to open 🎁</span>
          </span>
        </button>

        <p className="mt-5 text-xs text-ink-500">
          Turn your volume up a little for the full surprise
        </p>
      </div>
    </section>
  );
}
