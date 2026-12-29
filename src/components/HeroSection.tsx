import { ChevronDown } from 'lucide-react';
import { RECIPIENT_NAME, SENDER_NAME } from '../config/birthdayConfig';

export function HeroSection() {
  const scrollToLetter = () => {
    const el = document.getElementById('letter-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="hero-section"
      aria-label="Happy Birthday Queen"
      className="relative z-10 min-h-[92dvh] flex flex-col items-center justify-center px-6 py-20 text-center"
    >
      <div className="max-w-3xl mx-auto flex flex-col items-center">
        {/* Animated Golden Crown */}
        <div className="animate-crown-float relative mb-6">
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-full bg-gold-200/55 blur-2xl scale-125"
          />
          <svg
            viewBox="0 0 160 110"
            className="relative w-28 h-20 sm:w-36 sm:h-24 drop-shadow-[0_10px_22px_rgba(184,135,42,0.34)]"
            role="img"
            aria-label="Animated golden crown"
          >
            <defs>
              <linearGradient id="crownGold" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#f8e3a1" />
                <stop offset="40%" stopColor="#e2b44b" />
                <stop offset="78%" stopColor="#c7922d" />
                <stop offset="100%" stopColor="#f3d67d" />
              </linearGradient>
              <linearGradient id="crownBand" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#b88427" />
                <stop offset="50%" stopColor="#f7e2a0" />
                <stop offset="100%" stopColor="#b88427" />
              </linearGradient>
            </defs>

            {/* Crown body */}
            <path
              d="M20 82 L14 34 L48 56 L80 18 L112 56 L146 34 L140 82 Z"
              fill="url(#crownGold)"
              stroke="#b88427"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            {/* Crown inner soft highlight */}
            <path
              d="M28 74 L24 44 L50 61 L80 28 L110 61 L136 44 L132 74 Z"
              fill="rgba(255,250,224,0.22)"
            />
            {/* Top pearl orbs */}
            <circle cx="14" cy="31" r="6" fill="#fff8e3" stroke="#d4a644" strokeWidth="1.5" />
            <circle cx="80" cy="15" r="7.5" fill="#fff8e3" stroke="#d4a644" strokeWidth="1.5" />
            <circle cx="146" cy="31" r="6" fill="#fff8e3" stroke="#d4a644" strokeWidth="1.5" />

            {/* Crown jewels */}
            <circle cx="80" cy="56" r="6.5" fill="#e7659e" stroke="#fff2f7" strokeWidth="1.5" />
            <circle cx="48" cy="67" r="4.5" fill="#a882ea" stroke="#f7f2ff" strokeWidth="1.2" />
            <circle cx="112" cy="67" r="4.5" fill="#a882ea" stroke="#f7f2ff" strokeWidth="1.2" />

            {/* Crown base band */}
            <rect
              x="20"
              y="76"
              width="120"
              height="16"
              rx="6"
              fill="url(#crownBand)"
              stroke="#a87620"
              strokeWidth="1.8"
            />
            {/* Small band pearls */}
            <circle cx="42" cy="84" r="2.2" fill="#fff8e3" />
            <circle cx="61" cy="84" r="2.2" fill="#fff8e3" />
            <circle cx="80" cy="84" r="2.6" fill="#e7659e" />
            <circle cx="99" cy="84" r="2.2" fill="#fff8e3" />
            <circle cx="118" cy="84" r="2.2" fill="#fff8e3" />
          </svg>
        </div>

        <p className="text-sm font-medium tracking-wide text-ink-500 mb-3">
          Celebrating {RECIPIENT_NAME} today
        </p>

        <h1
          className="font-display font-semibold text-ink-900 leading-[1.08] tracking-tight"
          style={{
            fontSize: 'clamp(2.5rem, 6.2vw, 4.5rem)',
            textWrap: 'balance',
          }}
        >
          Happy Birthday, Queen!{' '}
          <span role="img" aria-label="crown">
            👑
          </span>
        </h1>

        <p className="mt-5 text-base sm:text-lg text-ink-700 leading-relaxed max-w-xl">
          Made just for you, <span className="font-semibold text-ink-900">{RECIPIENT_NAME}</span> — a little corner full of our memories, smiles, and one very honest note from {SENDER_NAME}.
        </p>

        {/* Quick gentle scroll indicator */}
        <button
          type="button"
          onClick={scrollToLetter}
          className="mt-10 inline-flex items-center gap-2 min-h-[48px] px-7 py-3 rounded-full bg-white/85 backdrop-blur-sm text-ink-900 border border-blush-200 shadow-[0_10px_26px_-12px_rgba(92,58,82,0.22)] hover:bg-white hover:border-blush-300 active:scale-95 transition-all duration-200 cursor-pointer font-medium text-sm whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blush-500"
        >
          <span>Open your letter</span>
          <ChevronDown className="w-4 h-4 text-blush-500" strokeWidth={2.4} />
        </button>
      </div>
    </section>
  );
}
