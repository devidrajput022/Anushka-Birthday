import { useEffect, useState } from 'react';
import { Flame, RotateCcw, Sparkles } from 'lucide-react';
import { birthdayAudio } from '../utils/birthdayAudio';
import { launchCelebrationBurst } from '../utils/confetti';
import { RevealSection } from './RevealSection';

interface CakeSectionProps {
  resetKey: number;
}

const CANDLES = [
  { id: 0, x: 76, color: '#f3a4c7', stripe: '#fff0f6' },
  { id: 1, x: 113, color: '#c8a8f0', stripe: '#f4eeff' },
  { id: 2, x: 150, color: '#e8c56b', stripe: '#fff8e0' },
  { id: 3, x: 187, color: '#f3a4c7', stripe: '#fff0f6' },
  { id: 4, x: 224, color: '#c8a8f0', stripe: '#f4eeff' },
];

export function CakeSection({ resetKey }: CakeSectionProps) {
  const [litCandles, setLitCandles] = useState<boolean[]>(() => CANDLES.map(() => true));
  const [wishRevealed, setWishRevealed] = useState(false);

  const litCount = litCandles.filter(Boolean).length;
  const allBlownOut = litCount === 0;

  useEffect(() => {
    setLitCandles(CANDLES.map(() => true));
    setWishRevealed(false);
  }, [resetKey]);

  const celebrateWish = () => {
    if (!wishRevealed) {
      setWishRevealed(true);
      birthdayAudio.playSparkleChord();
      launchCelebrationBurst();
    }
  };

  const blowCandle = (index: number) => {
    if (!litCandles[index]) return;
    birthdayAudio.playBlowPuff();
    setLitCandles((prev) => {
      const next = [...prev];
      next[index] = false;
      if (next.every((c) => !c)) {
        window.setTimeout(() => celebrateWish(), 180);
      }
      return next;
    });
  };

  const blowAllCandles = () => {
    if (allBlownOut) return;
    birthdayAudio.playBlowPuff();
    setLitCandles(CANDLES.map(() => false));
    window.setTimeout(() => celebrateWish(), 220);
  };

  const relightCandles = () => {
    setLitCandles(CANDLES.map(() => true));
    setWishRevealed(false);
  };

  return (
    <section
      id="cake-section"
      aria-label="Birthday cake with interactive candles"
      className="relative z-10 px-5 sm:px-6 py-20 sm:py-24"
    >
      <RevealSection className="max-w-3xl mx-auto text-center">
        <p className="text-sm font-medium text-ink-500 mb-2">
          Time for the birthday ritual
        </p>
        <h2
          className="font-display text-3xl sm:text-4xl font-semibold text-ink-900"
          style={{ textWrap: 'balance' }}
        >
          Blow out the candles
        </h2>
        <p className="mt-3 text-sm sm:text-base text-ink-700 max-w-md mx-auto">
          {allBlownOut
            ? 'Every candle is out — close your eyes for a second and wish big!'
            : 'Tap each glowing flame to blow it out, one by one.'}
        </p>

        {/* Interactive Cake Card */}
        <div className="mt-10 relative mx-auto max-w-md rounded-3xl bg-white/78 backdrop-blur-sm border border-blush-200/75 shadow-[0_22px_50px_-24px_rgba(92,58,82,0.2)] px-4 pt-8 pb-8 sm:px-8">
          {/* Warm glow when candles are lit */}
          <div
            aria-hidden="true"
            className={`absolute left-1/2 top-12 -translate-x-1/2 w-56 h-24 rounded-full blur-2xl transition-opacity duration-700 pointer-events-none ${
              allBlownOut ? 'opacity-20 bg-gold-200' : 'opacity-65 bg-[#ffe8a3]'
            }`}
          />

          <div className="relative w-full max-w-[300px] mx-auto">
            {/* Accessible invisible tap buttons over each candle flame for reliable phone tapping */}
            <div className="absolute inset-x-0 top-0 h-[44%] z-20 flex items-center justify-around px-10">
              {CANDLES.map((candle, index) => (
                <button
                  key={candle.id}
                  type="button"
                  onClick={() => blowCandle(index)}
                  disabled={!litCandles[index]}
                  aria-label={
                    litCandles[index]
                      ? `Blow out candle ${index + 1}`
                      : `Candle ${index + 1} is already blown out`
                  }
                  className="w-11 h-24 rounded-full bg-transparent cursor-pointer disabled:cursor-default focus-visible:outline-2 focus-visible:outline-blush-500"
                />
              ))}
            </div>

            <svg
              viewBox="0 0 300 265"
              className="w-full h-auto overflow-visible"
              role="img"
              aria-label={`Birthday cake with ${litCount} of ${CANDLES.length} candles lit`}
            >
              <defs>
                <linearGradient id="topTierGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#f9d2e2" />
                  <stop offset="50%" stopColor="#ffeaf3" />
                  <stop offset="100%" stopColor="#e8d8fb" />
                </linearGradient>
                <linearGradient id="bottomTierGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#e1ccf8" />
                  <stop offset="50%" stopColor="#f7ebf9" />
                  <stop offset="100%" stopColor="#f7cfe1" />
                </linearGradient>
                <linearGradient id="frostingGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#fffefe" />
                  <stop offset="100%" stopColor="#ffe9f2" />
                </linearGradient>
                <linearGradient id="plateGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#e3c06c" />
                  <stop offset="50%" stopColor="#fff1c2" />
                  <stop offset="100%" stopColor="#d4aa48" />
                </linearGradient>
                <radialGradient id="flameOuter" cx="50%" cy="68%" r="55%">
                  <stop offset="0%" stopColor="#fff6b8" />
                  <stop offset="45%" stopColor="#ffbc42" />
                  <stop offset="100%" stopColor="#f26a4b" />
                </radialGradient>
              </defs>

              {/* Soft shadow beneath cake stand */}
              <ellipse cx="150" cy="248" rx="118" ry="11" fill="rgba(92,58,82,0.12)" />

              {/* Candles + flames / smoke */}
              {CANDLES.map((candle, index) => {
                const isLit = litCandles[index];
                return (
                  <g key={candle.id}>
                    {/* Candle body */}
                    <rect
                      x={candle.x - 5}
                      y="64"
                      width="10"
                      height="42"
                      rx="3"
                      fill={candle.color}
                    />
                    {/* Gentle diagonal stripe */}
                    <path
                      d={`M${candle.x - 5} 74 L${candle.x + 5} 68 M${candle.x - 5} 86 L${candle.x + 5} 80 M${candle.x - 5} 98 L${candle.x + 5} 92`}
                      stroke={candle.stripe}
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      opacity="0.7"
                    />
                    {/* Wick */}
                    <line
                      x1={candle.x}
                      y1="64"
                      x2={candle.x}
                      y2="56"
                      stroke="#5a3c4a"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />

                    {/* Lit Flame */}
                    {isLit ? (
                      <g
                        className="animate-flame"
                        style={{
                          transformOrigin: `${candle.x}px 56px`,
                          animationDelay: `${index * -0.25}s`,
                        }}
                      >
                        <circle
                          cx={candle.x}
                          cy="46"
                          r="13"
                          fill="rgba(255, 224, 130, 0.28)"
                        />
                        <path
                          d={`M${candle.x} 30 C${candle.x + 7.5} 40, ${candle.x + 7.5} 52, ${candle.x} 57 C${candle.x - 7.5} 52, ${candle.x - 7.5} 40, ${candle.x} 30 Z`}
                          fill="url(#flameOuter)"
                        />
                        <ellipse
                          cx={candle.x}
                          cy="49"
                          rx="3"
                          ry="5.5"
                          fill="#fffbe3"
                        />
                      </g>
                    ) : (
                      /* Soft rising smoke curl after blown out */
                      <g
                        className="animate-smoke"
                        style={{ transformOrigin: `${candle.x}px 54px` }}
                      >
                        <path
                          d={`M${candle.x} 54 C${candle.x - 6} 46, ${candle.x + 6} 38, ${candle.x} 28`}
                          stroke="#b8a8b5"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          fill="none"
                        />
                      </g>
                    )}
                  </g>
                );
              })}

              {/* Top Tier */}
              <rect x="64" y="102" width="172" height="58" rx="14" fill="url(#topTierGrad)" />
              {/* Top Tier Frosting Drips */}
              <path
                d="M64 112 Q64 102 78 102 L222 102 Q236 102 236 112 L236 122 C226 122, 224 134, 214 134 C204 134, 202 119, 192 119 C182 119, 180 138, 170 138 C160 138, 158 122, 148 122 C138 122, 136 135, 126 135 C116 135, 114 120, 104 120 C94 120, 92 132, 82 132 C72 132, 68 122, 64 122 Z"
                fill="url(#frostingGrad)"
              />
              {/* Little sugar sprinkles */}
              <circle cx="94" cy="112" r="2.2" fill="#e8c56b" />
              <circle cx="132" cy="109" r="2.2" fill="#e77fae" />
              <circle cx="170" cy="112" r="2.2" fill="#a882ea" />
              <circle cx="206" cy="110" r="2.2" fill="#e8c56b" />

              {/* Bottom Tier */}
              <rect x="40" y="156" width="220" height="72" rx="16" fill="url(#bottomTierGrad)" />
              {/* Bottom Tier Frosting Drips */}
              <path
                d="M40 166 Q40 156 56 156 L244 156 Q260 156 260 166 L260 176 C248 176, 245 190, 232 190 C220 190, 218 174, 205 174 C192 174, 190 194, 176 194 C162 194, 160 176, 148 176 C136 176, 132 192, 120 192 C108 192, 104 176, 92 176 C80 176, 76 189, 64 189 C52 189, 48 176, 40 176 Z"
                fill="url(#frostingGrad)"
              />

              {/* Gold pearl trim along bottom tier base */}
              {[58, 78, 98, 118, 138, 158, 178, 198, 218, 238].map((px) => (
                <circle
                  key={px}
                  cx={px}
                  cy="223"
                  r="4.2"
                  fill="#f3d67d"
                  stroke="#c99532"
                  strokeWidth="1"
                />
              ))}

              {/* Heart decoration centered on bottom tier */}
              <path
                d="M150 214 L144 208 C139 203, 143 196, 150 202 C157 196, 161 203, 156 208 Z"
                fill="#e77fae"
              />

              {/* Gold Cake Plate */}
              <rect x="24" y="227" width="252" height="12" rx="6" fill="url(#plateGrad)" />
              <path d="M126 239 L174 239 L166 248 L134 248 Z" fill="#d4aa48" />
            </svg>
          </div>

          {/* Wish Reveal */}
          {allBlownOut ? (
            <div className="mt-4 flex flex-col items-center">
              <div className="inline-flex items-center gap-2 text-gold-600 font-display text-2xl sm:text-3xl font-semibold">
                <Sparkles className="w-6 h-6 text-gold-400" strokeWidth={2} />
                <span>Make a wish ✨</span>
              </div>
              <p className="mt-2 text-sm text-ink-700 max-w-xs">
                May every single dream you hold close turn into reality this year.
              </p>
              <button
                type="button"
                onClick={relightCandles}
                className="mt-6 inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-blush-100 text-ink-900 text-sm font-semibold hover:bg-blush-200 active:scale-95 transition-all cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blush-500"
              >
                <RotateCcw className="w-4 h-4 text-blush-500" strokeWidth={2.2} />
                <span>Light candles again</span>
              </button>
            </div>
          ) : (
            <div className="mt-4 flex flex-col items-center gap-3">
              <p className="text-xs font-medium text-ink-500 tabular-nums">
                {litCount} of {CANDLES.length} candles still lit
              </p>
              <button
                type="button"
                onClick={blowAllCandles}
                className="inline-flex items-center gap-2 min-h-[48px] px-7 py-3 rounded-full bg-gradient-to-r from-blush-500 to-lavender-500 text-white text-sm font-semibold shadow-[0_12px_26px_-10px_rgba(217,79,138,0.48)] hover:opacity-95 active:scale-95 transition-all cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blush-500"
              >
                <Flame className="w-4 h-4" strokeWidth={2.2} />
                <span>Blow out all candles</span>
              </button>
            </div>
          )}
        </div>
      </RevealSection>
    </section>
  );
}
