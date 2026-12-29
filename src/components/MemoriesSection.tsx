import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Heart, X } from 'lucide-react';
import { MEMORY_PHOTOS, type MemoryPhoto } from '../config/birthdayConfig';
import { RevealSection } from './RevealSection';

function PolaroidImage({
  photo,
  className = '',
  inLightbox = false,
}: {
  photo: MemoryPhoto;
  className?: string;
  inLightbox?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-blush-100 to-lavender-100 text-ink-700 p-4 text-center ${className}`}
      >
        <Heart className="w-8 h-8 text-blush-400" strokeWidth={1.8} />
        <span className="font-display italic text-sm">{photo.caption}</span>
      </div>
    );
  }

  return (
    <img
      src={photo.src}
      alt={photo.alt}
      referrerPolicy="no-referrer"
      loading={inLightbox ? 'eager' : 'lazy'}
      onError={() => setFailed(true)}
      className={className}
      style={
        inLightbox
          ? undefined
          : {
              objectPosition: photo.objectPosition ?? 'center center',
              transform: photo.zoom ? `scale(${photo.zoom})` : undefined,
            }
      }
    />
  );
}

export function MemoriesSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  const closeModal = useCallback(() => {
    setActiveIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + MEMORY_PHOTOS.length) % MEMORY_PHOTOS.length,
    );
  }, []);

  const showNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % MEMORY_PHOTOS.length,
    );
  }, []);

  // Keyboard support + body scroll lock when lightbox is open
  useEffect(() => {
    if (activeIndex === null) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [activeIndex, closeModal, showPrev, showNext]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchEndX.current = null;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current === null || touchEndX.current === null) return;
    const delta = touchStartX.current - touchEndX.current;
    if (delta > 48) showNext();
    else if (delta < -48) showPrev();
    touchStartX.current = null;
    touchEndX.current = null;
  };

  const activePhoto = activeIndex !== null ? MEMORY_PHOTOS[activeIndex] : null;

  return (
    <section
      id="memories-section"
      aria-label="Our memories photo gallery"
      className="relative z-10 px-5 sm:px-6 py-20 sm:py-24"
    >
      <RevealSection className="max-w-6xl mx-auto">
        <div className="text-center mb-12 sm:mb-14">
          <p className="text-sm font-medium text-ink-500 mb-2">
            Our favourite snapshots
          </p>
          <h2
            className="font-display text-3xl sm:text-4xl font-semibold text-ink-900"
            style={{ textWrap: 'balance' }}
          >
            Little memories, big smiles
          </h2>
          <p className="mt-3 text-sm sm:text-base text-ink-700">
            Tap any photo to open it full screen and swipe through.
          </p>
        </div>

        {/* Polaroid Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-7 lg:gap-8">
          {MEMORY_PHOTOS.map((photo, index) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Open memory ${index + 1}: ${photo.caption}`}
              className="polaroid-card group relative flex flex-col text-left p-3.5 pb-6 rounded-sm transition-all duration-300 cursor-pointer hover:-translate-y-1.5 hover:rotate-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blush-500"
              style={{
                transform: `rotate(${photo.tilt}deg)`,
              }}
            >
              {/* Soft translucent tape strip on top */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-2.5 left-1/2 -translate-x-1/2 w-16 h-5 rounded-[2px] bg-[#f7e7f2]/80 border border-white/70 shadow-xs"
                style={{ transform: `rotate(${index % 2 === 0 ? -3 : 3}deg)` }}
              />

              <div className="w-full aspect-[4/5] overflow-hidden bg-blush-50 rounded-[2px]">
                <PolaroidImage
                  photo={photo}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>

              <div className="mt-4 px-1 flex flex-col flex-1">
                <p className="font-display italic text-[17px] leading-snug text-ink-900">
                  {photo.caption}
                </p>
                <p className="mt-2 text-xs text-ink-500">
                  {photo.dateNote} · {index + 1} / {MEMORY_PHOTOS.length}
                </p>
              </div>
            </button>
          ))}
        </div>
      </RevealSection>

      {/* Fullscreen Lightbox Modal with swipe and next/previous */}
      {activePhoto && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Photo ${activeIndex + 1} of ${MEMORY_PHOTOS.length}`}
          onClick={closeModal}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#23101d]/92 backdrop-blur-md p-4 sm:p-6"
        >
          {/* Top Bar inside lightbox */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl flex items-center justify-between mb-3 text-white/90"
          >
            <span className="text-sm font-medium tabular-nums">
              {activeIndex + 1} / {MEMORY_PHOTOS.length}
            </span>
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close photo viewer"
              className="flex items-center justify-center w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
            >
              <X className="w-5 h-5" strokeWidth={2.2} />
            </button>
          </div>

          {/* Center Image + Desktop Prev/Next */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl flex items-center justify-center gap-3 sm:gap-5"
          >
            <button
              type="button"
              onClick={showPrev}
              aria-label="Previous photo"
              className="hidden sm:flex shrink-0 items-center justify-center w-12 h-12 rounded-full bg-white/15 hover:bg-white/25 text-white transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
            >
              <ChevronLeft className="w-6 h-6" strokeWidth={2.2} />
            </button>

            <div className="relative bg-[#fffdfb] p-3 pb-5 sm:p-4 sm:pb-6 rounded-sm shadow-2xl max-h-[72dvh] flex flex-col items-center">
              <PolaroidImage
                photo={activePhoto}
                inLightbox
                className="max-h-[56dvh] w-auto max-w-[82vw] sm:max-w-[66vw] object-contain rounded-[2px] bg-blush-50"
              />
              <p className="mt-4 font-display italic text-base sm:text-lg text-ink-900 text-center max-w-md px-2">
                {activePhoto.caption}
              </p>
              <p className="mt-1 text-xs text-ink-500 text-center">
                {activePhoto.dateNote}
              </p>
            </div>

            <button
              type="button"
              onClick={showNext}
              aria-label="Next photo"
              className="hidden sm:flex shrink-0 items-center justify-center w-12 h-12 rounded-full bg-white/15 hover:bg-white/25 text-white transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
            >
              <ChevronRight className="w-6 h-6" strokeWidth={2.2} />
            </button>
          </div>

          {/* Mobile bottom Prev/Next controls */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="mt-5 flex sm:hidden items-center justify-center gap-4"
          >
            <button
              type="button"
              onClick={showPrev}
              aria-label="Previous photo"
              className="flex items-center justify-center gap-1.5 min-h-[48px] px-5 rounded-full bg-white/18 text-white text-sm font-medium active:scale-95 transition-transform cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
              <span>Prev</span>
            </button>
            <button
              type="button"
              onClick={showNext}
              aria-label="Next photo"
              className="flex items-center justify-center gap-1.5 min-h-[48px] px-5 rounded-full bg-white/18 text-white text-sm font-medium active:scale-95 transition-transform cursor-pointer"
            >
              <span>Next</span>
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
          <p className="hidden sm:block mt-4 text-xs text-white/60">
            Use arrow keys or click the sides to browse · Press Esc to close
          </p>
        </div>
      )}
    </section>
  );
}
