import { RotateCcw } from 'lucide-react';
import { RECIPIENT_NAME, SENDER_NAME } from '../config/birthdayConfig';
import { RevealSection } from './RevealSection';

interface EndingSectionProps {
  onReplay: () => void;
}

export function EndingSection({ onReplay }: EndingSectionProps) {
  return (
    <section
      id="ending-section"
      aria-label="Ending message"
      className="relative z-10 px-5 sm:px-6 pt-16 pb-28 sm:pt-20 sm:pb-32 text-center"
    >
      <RevealSection className="max-w-2xl mx-auto">
        <div className="rounded-3xl bg-gradient-to-br from-[#fff5f9]/92 via-[#f7f0fd]/92 to-[#fff9eb]/92 backdrop-blur-sm border border-blush-200/80 shadow-[0_24px_55px_-26px_rgba(92,58,82,0.22)] px-6 py-12 sm:px-12 sm:py-16">
          <div className="flex items-center justify-center gap-2 mb-5" aria-hidden="true">
            <span className="w-10 h-[1px] bg-gold-300" />
            <svg viewBox="0 0 24 24" className="w-5 h-5 text-blush-400" fill="currentColor">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
            <span className="w-10 h-[1px] bg-gold-300" />
          </div>

          <p className="text-sm font-medium text-ink-500 mb-3">
            Happy Birthday once again, {RECIPIENT_NAME}
          </p>

          <h2
            className="font-display italic text-3xl sm:text-4xl font-semibold text-ink-900 leading-snug"
            style={{ textWrap: 'balance' }}
          >
            Lots of love from {SENDER_NAME}....
            <span role="img" aria-label="smiling face with sunglasses">
              😎
            </span>
          </h2>

          <p className="mt-4 text-sm sm:text-base text-ink-700 leading-relaxed max-w-md mx-auto">
            Keep laughing, keep shining, and never forget how special you are.
          </p>

          <button
            type="button"
            onClick={onReplay}
            className="mt-9 inline-flex items-center gap-2 min-h-[50px] px-8 py-3 rounded-full bg-gradient-to-r from-blush-500 to-lavender-500 text-white font-semibold text-sm sm:text-base shadow-[0_14px_30px_-10px_rgba(217,79,138,0.5)] hover:opacity-95 active:scale-95 transition-all duration-200 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blush-500"
          >
            <RotateCcw className="w-4 h-4" strokeWidth={2.4} />
            <span>Replay surprise</span>
          </button>
        </div>
      </RevealSection>
    </section>
  );
}
