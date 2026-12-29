import { useEffect, useState } from 'react';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { CakeSection } from './components/CakeSection';
import { EndingSection } from './components/EndingSection';
import { HeroSection } from './components/HeroSection';
import { LetterSection } from './components/LetterSection';
import { MemoriesSection } from './components/MemoriesSection';
import { MusicToggle } from './components/MusicToggle';
import { NicknamesSection } from './components/NicknamesSection';
import { SurpriseScreen } from './components/SurpriseScreen';
import { birthdayAudio } from './utils/birthdayAudio';
import { launchCelebrationBurst } from './utils/confetti';

export default function App() {
  const [surpriseOpened, setSurpriseOpened] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [resetKey, setResetKey] = useState(0);

  // Lock page scroll while the gift box curtain is up
  useEffect(() => {
    if (!surpriseOpened) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [surpriseOpened]);

  const handleGiftTapStart = () => {
    launchCelebrationBurst();
    birthdayAudio.playSparkleChord();
    void birthdayAudio.start().then((started) => {
      setIsMusicPlaying(started);
    });
  };

  const handleOpenGift = () => {
    setSurpriseOpened(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleToggleMusic = async () => {
    const nowPlaying = await birthdayAudio.toggle();
    setIsMusicPlaying(nowPlaying);
  };

  const handleReplay = () => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setResetKey((prev) => prev + 1);
    setSurpriseOpened(false);
  };

  return (
    <div className="relative min-h-[100dvh] w-full overflow-x-clip">
      {/* Gentle floating hearts, pastel balloons, and gold sparkles */}
      <AmbientBackdrop />

      {/* Initial Surprise Gift Box Screen */}
      {!surpriseOpened && (
        <SurpriseScreen
          key={`surprise-${resetKey}`}
          onTapStart={handleGiftTapStart}
          onOpen={handleOpenGift}
        />
      )}

      {/* Main Birthday Experience */}
      <main
        aria-hidden={!surpriseOpened}
        className={`relative z-10 transition-opacity duration-700 ${
          surpriseOpened ? 'opacity-100' : 'opacity-0 pointer-events-none select-none'
        }`}
      >
        <HeroSection />
        <LetterSection resetKey={resetKey} />
        <MemoriesSection />
        <NicknamesSection resetKey={resetKey} />
        <CakeSection resetKey={resetKey} />
        <EndingSection onReplay={handleReplay} />
      </main>

      {/* Always-visible floating play/pause music button */}
      <MusicToggle isPlaying={isMusicPlaying} onToggle={handleToggleMusic} />
    </div>
  );
}
