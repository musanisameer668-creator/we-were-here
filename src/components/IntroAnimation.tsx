import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { soundEngine } from '../utils/audio';

interface IntroAnimationProps {
  onComplete: () => void;
}

export const IntroAnimation: React.FC<IntroAnimationProps> = ({ onComplete }) => {
  const [stage, setStage] = useState<number>(1);
  const [isSkipping, setIsSkipping] = useState<boolean>(false);

  useEffect(() => {
    // Stage timings for cinematic pacing (~4.5 seconds total)
    const timers: NodeJS.Timeout[] = [];

    timers.push(setTimeout(() => setStage(2), 600));  // 🫶🏻 appears
    timers.push(setTimeout(() => setStage(3), 1200)); // 🙏🏻 appears
    timers.push(setTimeout(() => {
      setStage(4);
      soundEngine.playHolyChime();
    }, 1800)); // Together
    timers.push(setTimeout(() => setStage(5), 2400)); // Triangle / Constellation
    timers.push(setTimeout(() => setStage(6), 2900)); // WE WERE HERE
    timers.push(setTimeout(() => setStage(7), 3400)); // Tagline
    timers.push(setTimeout(() => setStage(8), 3900)); // CTA button ready

    return () => {
      timers.forEach(clearTimeout);
    };
  }, []);

  const handleEnter = () => {
    soundEngine.playGentleChime();
    setIsSkipping(true);
    setTimeout(() => {
      onComplete();
    }, 600);
  };

  const handleSkip = () => {
    setIsSkipping(true);
    setTimeout(() => {
      onComplete();
    }, 300);
  };

  return (
    <AnimatePresence>
      {!isSkipping && (
        <motion.div
          id="cinematic-intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05, filter: 'blur(10px)' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0B0B0D] text-[#F5F0E8] select-none overflow-hidden"
        >
          {/* Subtle warm ambient background glow */}
          <div className="absolute w-[600px] h-[600px] rounded-full bg-[#D6B56D]/5 blur-[120px] pointer-events-none" />

          {/* Floating light dust particles */}
          <div className="absolute inset-0 opacity-30 pointer-events-none film-grain" />

          {/* Skip button */}
          <button
            onClick={handleSkip}
            className="absolute top-8 right-8 text-xs font-sans uppercase tracking-[0.2em] text-[#B8B1A5]/60 hover:text-[#F5F0E8] transition-colors py-2 px-3 border border-transparent hover:border-[#B8B1A5]/20 rounded-full cursor-pointer"
          >
            Skip Intro →
          </button>

          {/* Main Stage Presentation */}
          <div className="relative flex flex-col items-center justify-center text-center px-6 max-w-3xl">
            {/* Emojis Container */}
            <div className="h-32 flex items-center justify-center relative">
              {stage < 4 && (
                <div className="flex items-center gap-6 sm:gap-10 text-5xl sm:text-7xl">
                  {stage >= 1 && (
                    <motion.span
                      initial={{ opacity: 0, y: 20, scale: 0.8 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ duration: 0.5 }}
                      className="filter drop-shadow-[0_0_15px_rgba(214,181,109,0.4)]"
                    >
                      🤲🏻
                    </motion.span>
                  )}
                  {stage >= 2 && (
                    <motion.span
                      initial={{ opacity: 0, y: 20, scale: 0.8 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ duration: 0.5 }}
                      className="filter drop-shadow-[0_0_15px_rgba(217,143,143,0.4)]"
                    >
                      🫶🏻
                    </motion.span>
                  )}
                  {stage >= 3 && (
                    <motion.span
                      initial={{ opacity: 0, y: 20, scale: 0.8 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ duration: 0.5 }}
                      className="filter drop-shadow-[0_0_15px_rgba(230,183,165,0.4)]"
                    >
                      🙏🏻
                    </motion.span>
                  )}
                </div>
              )}

              {stage >= 4 && stage < 6 && (
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="flex items-center gap-6 text-6xl sm:text-7xl filter drop-shadow-[0_0_25px_rgba(214,181,109,0.5)]"
                >
                  <motion.span animate={{ y: [0, -6, 0] }} transition={{ repeat: Infinity, duration: 2.5 }}>🤲🏻</motion.span>
                  <motion.span animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 2.5, delay: 0.3 }}>🫶🏻</motion.span>
                  <motion.span animate={{ y: [0, -6, 0] }} transition={{ repeat: Infinity, duration: 2.5, delay: 0.6 }}>🙏🏻</motion.span>
                </motion.div>
              )}

              {stage >= 6 && (
                <motion.div
                  initial={{ scale: 1.1, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.6 }}
                  className="flex items-center gap-4 text-4xl sm:text-5xl mb-2"
                >
                  <span className="hover:scale-110 transition-transform">🤲🏻</span>
                  <span className="hover:scale-110 transition-transform">🫶🏻</span>
                  <span className="hover:scale-110 transition-transform">🙏🏻</span>
                </motion.div>
              )}
            </div>

            {/* Title: WE WERE HERE */}
            {stage >= 6 && (
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="mt-2"
              >
                <h1 className="font-serif text-5xl sm:text-7xl md:text-8xl tracking-tight text-[#F5F0E8] font-light">
                  WE WERE HERE.
                </h1>
              </motion.div>
            )}

            {/* Tagline */}
            {stage >= 7 && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="mt-4 sm:mt-6 text-[#B8B1A5] text-sm sm:text-lg font-sans tracking-wide leading-relaxed"
              >
                <p>Six people. Three years. Way too many memories.</p>
                <p className="font-handwriting text-xl sm:text-2xl text-[#D6B56D] mt-1">
                  Our little corner of the internet.
                </p>
              </motion.div>
            )}

            {/* Enter Button */}
            {stage >= 8 && (
              <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="mt-8 sm:mt-10"
              >
                <button
                  id="btn-enter-world"
                  onClick={handleEnter}
                  className="group relative inline-flex items-center gap-3 px-8 py-4 bg-[#1B1B1F] hover:bg-[#25252B] border border-[#D6B56D]/40 hover:border-[#D6B56D] rounded-full text-[#F5F0E8] text-sm sm:text-base font-sans tracking-widest uppercase transition-all duration-300 shadow-[0_0_30px_rgba(214,181,109,0.15)] hover:shadow-[0_0_40px_rgba(214,181,109,0.35)] cursor-pointer"
                >
                  <span className="relative z-10 font-medium">Enter Our World</span>
                  <span className="relative z-10 text-[#D6B56D] group-hover:translate-x-1.5 transition-transform duration-300">
                    →
                  </span>
                </button>
              </motion.div>
            )}
          </div>

          {/* Footer watermark */}
          <div className="absolute bottom-6 text-center text-[11px] text-[#B8B1A5]/40 tracking-[0.2em] font-sans">
            2024 — 2026 · PRIVATE DIGITAL TIME CAPSULE
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
