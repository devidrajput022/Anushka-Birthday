import { useEffect, useMemo, useRef, useState } from 'react';
import { FastForward, MailOpen, RotateCcw } from 'lucide-react';
import { BIRTHDAY_MESSAGE, RECIPIENT_NAME, SENDER_NAME } from '../config/birthdayConfig';
import { RevealSection } from './RevealSection';

interface LetterSectionProps {
  resetKey: number;
}

// Split into Unicode grapheme clusters so emojis (including ZWJ/variation selectors) never split mid-type
function splitGraphemes(text: string): string[] {
  if (typeof Intl !== 'undefined' && 'Segmenter' in Intl) {
    const segmenter = new Intl.Segmenter('en', { granularity: 'grapheme' });
    return Array.from(segmenter.segment(text), (seg) => seg.segment);
  }
  return Array.from(text);
}

export function LetterSection({ resetKey }: LetterSectionProps) {
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [showLetter, setShowLetter] = useState(false);
  const [typedCount, setTypedCount] = useState(0);
  const timerRef = useRef<number | null>(null);

  const graphemes = useMemo(() => splitGraphemes(BIRTHDAY_MESSAGE), []);
  const isFinished = typedCount >= graphemes.length;

  // Reset when "Replay surprise" is clicked
  useEffect(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setEnvelopeOpen(false);
    setShowLetter(false);
    setTypedCount(0);
  }, [resetKey]);

  // Gentle typewriter effect once the letter slides open
  useEffect(() => {
    if (!showLetter || isFinished) return;

    const currentChar = graphemes[typedCount] ?? '';
    let delay = 22;
    if (currentChar === '\n') delay = 140;
    else if (currentChar === '.' || currentChar === '!' || currentChar === '?') delay = 115;
    else if (currentChar === ',') delay = 70;

    timerRef.current = window.setTimeout(() => {
      setTypedCount((prev) => Math.min(prev + 1, graphemes.length));
    }, delay);

    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [showLetter, typedCount, isFinished, graphemes]);

  const handleOpenEnvelope = () => {
    if (envelopeOpen) return;
    setEnvelopeOpen(true);
    window.setTimeout(() => {
      setShowLetter(true);
    }, 550);
  };

  const handleSkip = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setTypedCount(graphemes.length);
  };

  const handleReplayTyping = () => {
    setTypedCount(0);
  };

  const displayedText = graphemes.slice(0, typedCount).join('');

  return (
    <section
      id="letter-section"
      aria-label="Birthday letter from Devid"
      className="relative z-10 px-5 sm:px-6 py-20 sm:py-24"
    >
      <RevealSection className="max-w-3xl mx-auto">
        <div className="text-center mb-10 sm:mb-12">
          <p className="text-sm font-medium text-ink-500 mb-2">
            A note from the heart
          </p>
          <h2
            className="font-display text-3xl sm:text-4xl font-semibold text-ink-900"
            style={{ textWrap: 'balance' }}
          >
            Just for you, {RECIPIENT_NAME}
          </h2>
        </div>

        {/* Closed / Opening Envelope View */}
        {!showLetter ? (
          <div className="flex flex-col items-center">
            <button
              type="button"
              onClick={handleOpenEnvelope}
              aria-label="Tap to open the envelope and read Devid's birthday letter"
              className="group relative w-full max-w-[420px] aspect-[16/11] envelope-perspective cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-6 focus-visible:outline-blush-500 rounded-2xl active:scale-[0.98] transition-transform duration-200"
            >
              {/* Envelope back body */}
              <div className="relative w-full h-full rounded-2xl bg-gradient-to-br from-[#f8e6ee] via-[#f6e0ec] to-[#ece1f7] shadow-[0_22px_45px_-20px_rgba(92,58,82,0.28)] overflow-hidden border border-white/70">
                {/* Inner peeking letter */}
                <div
                  className="absolute inset-x-5 top-4 bottom-4 rounded-xl letter-paper border border-blush-100 shadow-sm flex items-start justify-center pt-6 transition-transform duration-700"
                  style={{
                    transform: envelopeOpen ? 'translateY(-42%)' : 'translateY(8%)',
                  }}
                >
                  <span className="font-display italic text-lg text-ink-700">
                    Happy Birthday, Queen...
                  </span>
                </div>

                {/* Envelope left & right folds */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 400 275"
                  preserveAspectRatio="none"
                  className="absolute inset-0 w-full h-full pointer-events-none"
                >
                  <polygon points="0,0 200,148 0,275" fill="#f2d6e4" opacity="0.92" />
                  <polygon points="400,0 200,148 400,275" fill="#e9d2ef" opacity="0.92" />
                  <polygon points="0,275 200,132 400,275" fill="#f9eaf1" />
                  <polyline
                    points="0,275 200,132 400,275"
                    fill="none"
                    stroke="rgba(255,255,255,0.78)"
                    strokeWidth="2"
                  />
                </svg>

                {/* Animated Top Flap */}
                <div
                  className={`envelope-flap absolute inset-x-0 top-0 h-[56%] z-20 ${
                    envelopeOpen ? 'is-open' : ''
                  }`}
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 400 155"
                    preserveAspectRatio="none"
                    className="w-full h-full drop-shadow-[0_6px_12px_rgba(92,58,82,0.12)]"
                  >
                    <polygon points="0,0 400,0 200,152" fill="#fcecf4" />
                    <polyline
                      points="0,0 200,152 400,0"
                      fill="none"
                      stroke="rgba(255,255,255,0.85)"
                      strokeWidth="2"
                    />
                  </svg>
                </div>

                {/* Glossy Gold Wax Seal */}
                <div
                  className={`absolute left-1/2 top-[53%] -translate-x-1/2 -translate-y-1/2 z-30 flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-[#f3d786] via-[#d7a43c] to-[#ab771f] shadow-[0_8px_18px_rgba(143,100,27,0.38)] border-2 border-[#faebb8]/80 transition-all duration-500 ${
                    envelopeOpen ? 'opacity-0 scale-50' : 'opacity-100 scale-100 group-hover:scale-105'
                  }`}
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="w-6 h-6 text-[#fff7db]"
                    fill="currentColor"
                  >
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                  </svg>
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={handleOpenEnvelope}
              className="mt-7 inline-flex items-center gap-2 min-h-[48px] px-7 py-3 rounded-full bg-gradient-to-r from-blush-500 to-lavender-500 text-white font-semibold text-sm shadow-[0_12px_26px_-10px_rgba(217,79,138,0.48)] hover:opacity-95 active:scale-95 transition-all duration-200 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blush-500"
            >
              <MailOpen className="w-4 h-4" strokeWidth={2.2} />
              <span>Tap to open envelope</span>
            </button>
          </div>
        ) : (
          /* Opened Stationery Letter Card */
          <div className="letter-paper relative rounded-3xl px-6 py-8 sm:px-11 sm:py-12 shadow-[0_24px_60px_-24px_rgba(92,58,82,0.22)] border border-blush-200/80 transition-all duration-500">
            {/* Header line + Skip button */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 border-b border-blush-100">
              <div>
                <p className="font-display italic text-lg text-ink-900">
                  Dear {RECIPIENT_NAME},
                </p>
                <p className="text-xs text-ink-500 mt-0.5">
                  From {SENDER_NAME} · With lots of love
                </p>
              </div>

              {!isFinished ? (
                <button
                  type="button"
                  onClick={handleSkip}
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-full bg-lavender-100 text-ink-900 text-xs font-semibold hover:bg-lavender-200 active:scale-95 transition-all cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lavender-500"
                >
                  <FastForward className="w-3.5 h-3.5 text-lavender-500" strokeWidth={2.4} />
                  <span>Skip animation</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleReplayTyping}
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-full bg-blush-100 text-ink-900 text-xs font-semibold hover:bg-blush-200 active:scale-95 transition-all cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blush-500"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-blush-500" strokeWidth={2.4} />
                  <span>Replay typing</span>
                </button>
              )}
            </div>

            {/* Exact Verbatim Message with gentle typewriter reveal */}
            <div
              className="text-[15.5px] sm:text-[17px] leading-[1.82] text-ink-900 whitespace-pre-wrap break-words min-h-[260px]"
              aria-live="polite"
            >
              {displayedText}
              {!isFinished && (
                <span
                  aria-hidden="true"
                  className="animate-caret inline-block w-[2px] h-[1.1em] ml-0.5 align-middle bg-blush-500"
                />
              )}
            </div>

            {/* Bottom wax stamp flourish once finished */}
            {isFinished && (
              <div className="mt-8 pt-6 border-t border-blush-100 flex items-center justify-between gap-4">
                <p className="font-display italic text-base text-ink-700">
                  Always cheering for you.
                </p>
                <div
                  aria-hidden="true"
                  className="w-10 h-10 rounded-full bg-gradient-to-br from-[#f3d786] to-[#c9922c] flex items-center justify-center shadow-sm shrink-0"
                >
                  <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#fff8df]" fill="currentColor">
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                  </svg>
                </div>
              </div>
            )}
          </div>
        )}
      </RevealSection>
    </section>
  );
}
