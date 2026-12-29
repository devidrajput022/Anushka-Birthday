import { useEffect, useState } from 'react';
import { Cloud, Crown, Flower2, Heart, Sparkles, Star } from 'lucide-react';
import { NICKNAME_CARDS, type NicknameCard } from '../config/birthdayConfig';
import { RevealSection } from './RevealSection';

interface NicknamesSectionProps {
  resetKey: number;
}

function CardIcon({ icon, className }: { icon: NicknameCard['icon']; className?: string }) {
  switch (icon) {
    case 'heart':
      return <Heart className={className} strokeWidth={2} />;
    case 'sparkle':
      return <Sparkles className={className} strokeWidth={2} />;
    case 'cloud':
      return <Cloud className={className} strokeWidth={2} />;
    case 'star':
      return <Star className={className} strokeWidth={2} />;
    case 'flower':
      return <Flower2 className={className} strokeWidth={2} />;
    case 'crown':
      return <Crown className={className} strokeWidth={2} />;
  }
}

const TONE_STYLES: Record<
  NicknameCard['tone'],
  { frontBg: string; backBg: string; iconWrap: string; iconColor: string; border: string }
> = {
  pink: {
    frontBg: 'bg-gradient-to-br from-[#fff5f9] via-[#fdeaf2] to-[#fae1ed]',
    backBg: 'bg-gradient-to-br from-[#d94f8a] to-[#b8376f]',
    iconWrap: 'bg-white/80',
    iconColor: 'text-blush-500',
    border: 'border-blush-200/80',
  },
  lavender: {
    frontBg: 'bg-gradient-to-br from-[#faf7ff] via-[#f1e9fd] to-[#e7dbfb]',
    backBg: 'bg-gradient-to-br from-[#8964cf] to-[#6d48b0]',
    iconWrap: 'bg-white/80',
    iconColor: 'text-lavender-500',
    border: 'border-lavender-200/90',
  },
  gold: {
    frontBg: 'bg-gradient-to-br from-[#fffcf2] via-[#fbf1d4] to-[#f6e6b6]',
    backBg: 'bg-gradient-to-br from-[#c99532] to-[#a1711a]',
    iconWrap: 'bg-white/85',
    iconColor: 'text-gold-600',
    border: 'border-gold-200/90',
  },
};

export function NicknamesSection({ resetKey }: NicknamesSectionProps) {
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setFlippedIds({});
  }, [resetKey]);

  const toggleCard = (id: string) => {
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="nicknames-section"
      aria-label="Special nicknames"
      className="relative z-10 px-5 sm:px-6 py-20 sm:py-24"
    >
      <RevealSection className="max-w-5xl mx-auto">
        <div className="text-center mb-12 sm:mb-14">
          <p className="text-sm font-medium text-ink-500 mb-2">
            One person, so many names
          </p>
          <h2
            className="font-display text-3xl sm:text-4xl font-semibold text-ink-900"
            style={{ textWrap: 'balance' }}
          >
            All the names you go by
          </h2>
          <p className="mt-3 text-sm sm:text-base text-ink-700">
            Tap each card to flip it.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {NICKNAME_CARDS.map((card) => {
            const isFlipped = Boolean(flippedIds[card.id]);
            const tone = TONE_STYLES[card.tone];

            return (
              <div key={card.id} className="flip-perspective">
                <button
                  type="button"
                  onClick={() => toggleCard(card.id)}
                  aria-pressed={isFlipped}
                  aria-label={`${card.title}. ${isFlipped ? `${card.backText} ${card.emoji}` : 'Tap to flip.'}`}
                  className="relative w-full h-48 sm:h-52 text-left cursor-pointer rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blush-500"
                >
                  <div
                    className={`flip-card-inner relative w-full h-full ${
                      isFlipped ? 'is-flipped' : ''
                    }`}
                  >
                    {/* Front Face */}
                    <div
                      className={`flip-face absolute inset-0 rounded-3xl p-5 sm:p-6 flex flex-col items-center justify-center text-center border ${tone.frontBg} ${tone.border} shadow-[0_14px_30px_-18px_rgba(92,58,82,0.22)]`}
                    >
                      <span
                        className={`flex items-center justify-center w-11 h-11 rounded-full shadow-xs mb-3.5 ${tone.iconWrap}`}
                      >
                        <CardIcon icon={card.icon} className={`w-5 h-5 ${tone.iconColor}`} />
                      </span>
                      <h3 className="font-display text-xl sm:text-2xl font-semibold text-ink-900 leading-tight">
                        {card.title}
                      </h3>
                      <p className="mt-1.5 text-xs text-ink-500">
                        {card.subtitle}
                      </p>
                      <span className="mt-4 text-[11px] font-medium text-ink-500/90">
                        Tap to flip
                      </span>
                    </div>

                    {/* Back Face */}
                    <div
                      className={`flip-face flip-back absolute inset-0 rounded-3xl p-5 sm:p-6 flex flex-col items-center justify-center gap-3 text-center text-white ${tone.backBg} shadow-[0_16px_34px_-16px_rgba(92,58,82,0.3)]`}
                    >
                      <span
                        role="img"
                        aria-hidden="true"
                        className="text-5xl sm:text-6xl leading-none select-none drop-shadow-sm"
                      >
                        {card.emoji}
                      </span>
                      <p className="font-display text-lg sm:text-xl font-medium leading-snug text-white">
                        {card.backText}
                      </p>
                    </div>
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </RevealSection>
    </section>
  );
}
