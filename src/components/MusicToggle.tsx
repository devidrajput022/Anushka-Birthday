import { Music, Pause, VolumeX } from 'lucide-react';

interface MusicToggleProps {
  isPlaying: boolean;
  onToggle: () => void;
}

export function MusicToggle({ isPlaying, onToggle }: MusicToggleProps) {
  return (
    <div className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-50">
      <button
        type="button"
        onClick={onToggle}
        aria-label={isPlaying ? 'Pause birthday music' : 'Play birthday music'}
        aria-pressed={isPlaying}
        className="group relative flex items-center gap-2 min-h-[48px] min-w-[48px] px-4 py-2.5 rounded-full bg-white/88 backdrop-blur-md text-ink-900 border border-blush-200 shadow-[0_10px_28px_-10px_rgba(92,58,82,0.28)] hover:bg-white active:scale-95 transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blush-500"
      >
        {isPlaying && (
          <span
            aria-hidden="true"
            className="animate-music-pulse absolute inset-0 rounded-full border border-blush-300 pointer-events-none"
          />
        )}
        <span
          className={`flex items-center justify-center w-7 h-7 rounded-full transition-colors ${
            isPlaying
              ? 'bg-gradient-to-br from-blush-400 to-lavender-400 text-white'
              : 'bg-blush-100 text-ink-700'
          }`}
        >
          {isPlaying ? (
            <Pause className="w-3.5 h-3.5" strokeWidth={2.5} />
          ) : (
            <VolumeX className="w-3.5 h-3.5" strokeWidth={2.2} />
          )}
        </span>
        <span className="hidden sm:inline text-xs font-semibold tracking-wide whitespace-nowrap">
          {isPlaying ? 'Pause music' : 'Play music'}
        </span>
        {isPlaying && (
          <Music
            aria-hidden="true"
            className="hidden sm:inline w-3.5 h-3.5 text-blush-500"
            strokeWidth={2.2}
          />
        )}
      </button>
    </div>
  );
}
