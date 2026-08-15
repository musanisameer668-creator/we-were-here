import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, SkipForward, SkipBack, X, Sparkles, Volume2, VolumeX } from 'lucide-react';
import confetti from 'canvas-confetti';
import { soundEngine } from '../utils/audio';
import { EmojiIdentity } from './EmojiIdentity';
import { Memory, Friend } from '../types';

interface MemoryReelModalProps {
  isOpen: boolean;
  onClose: () => void;
  memories: Memory[];
  friends: Friend[];
}

export const MemoryReelModal: React.FC<MemoryReelModalProps> = ({
  isOpen,
  onClose,
  memories,
  friends,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(soundEngine.getMuted());

  // Filter memories designated for the cinematic reel
  const reelItems = memories.filter((m) => m.featuredInReel || m.likes && m.likes > 40);

  // Slides include: 0: Intro slide, 1..N: Memories, N+1: Finale slide
  const totalSlides = reelItems.length + 2;

  useEffect(() => {
    if (!isOpen) {
      setCurrentIndex(0);
      return;
    }

    soundEngine.playGentleChime();
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || !isPlaying) return;

    const timer = setTimeout(() => {
      if (currentIndex < totalSlides - 1) {
        setCurrentIndex((prev) => prev + 1);
      } else {
        setIsPlaying(false);
        // Finale confetti
        confetti({
          particleCount: 80,
          spread: 80,
          origin: { y: 0.6 },
          colors: ['#D6B56D', '#D98F8F', '#E6B7A5', '#F5F0E8'],
        });
      }
    }, 6000); // 6 seconds per memory slide

    return () => clearTimeout(timer);
  }, [isOpen, isPlaying, currentIndex, totalSlides]);

  if (!isOpen) return null;

  const handleNext = () => {
    soundEngine.playMemoryClick();
    if (currentIndex < totalSlides - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrev = () => {
    soundEngine.playMemoryClick();
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const toggleSound = () => {
    const next = soundEngine.toggleMute();
    setIsMuted(next);
  };

  const currentMemory = currentIndex > 0 && currentIndex <= reelItems.length ? reelItems[currentIndex - 1] : null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[200] bg-[#000] text-[#F5F0E8] flex flex-col justify-between p-4 sm:p-8 select-none overflow-hidden"
      >
        {/* Top Header Bar & Progress Indicators */}
        <div className="relative z-30 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-xl">🤲🏻🫶🏻🙏🏻</span>
            <span className="font-serif text-sm tracking-widest text-[#D6B56D] uppercase hidden sm:inline">
              RELIVE OUR YEARS · 2024 — 2026
            </span>
          </div>

          {/* Progress Segment Bars */}
          <div className="flex-1 max-w-xl flex gap-1.5 px-4">
            {[...Array(totalSlides)].map((_, i) => (
              <div key={i} className="h-1 flex-1 bg-[#1F1F24] rounded-full overflow-hidden">
                <div
                  className={`h-full bg-[#D6B56D] transition-all duration-300 ${
                    i < currentIndex
                      ? 'w-full'
                      : i === currentIndex
                      ? isPlaying
                        ? 'w-full animate-pulse'
                        : 'w-1/2'
                      : 'w-0'
                  }`}
                />
              </div>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={toggleSound}
              className="p-2 rounded-full bg-[#141416] text-[#B8B1A5] hover:text-[#F5F0E8] border border-[#1F1F24]"
            >
              {!isMuted ? <Volume2 className="w-4 h-4 text-[#D6B56D]" /> : <VolumeX className="w-4 h-4" />}
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-full bg-[#141416] text-[#B8B1A5] hover:text-[#F5F0E8] border border-[#1F1F24]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Center Content Projection Area */}
        <div className="relative flex-1 flex items-center justify-center my-auto px-4">
          {/* SLIDE 0: INTRO SLIDE */}
          {currentIndex === 0 && (
            <motion.div
              key="intro-slide"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.8 }}
              className="text-center max-w-3xl space-y-6"
            >
              <EmojiIdentity size="giant" showLabels={true} interactive={false} />
              <h2 className="font-serif text-5xl sm:text-7xl text-[#F5F0E8] font-light">
                RELIVE OUR YEARS.
              </h2>
              <p className="font-sans text-base sm:text-xl text-[#B8B1A5]">
                2024 We Met · 2025 We Became Friends · 2026 We Became Us
              </p>
              <p className="font-handwriting text-2xl text-[#D6B56D]">
                "Sit back. This is our movie."
              </p>
            </motion.div>
          )}

          {/* MEMORY SLIDES */}
          {currentMemory && (
            <motion.div
              key={currentMemory.id}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.03 }}
              transition={{ duration: 0.7 }}
              className="relative w-full max-w-5xl aspect-[16/10] sm:aspect-[2.2/1] rounded-2xl overflow-hidden shadow-2xl border border-[#1F1F24] flex items-end p-6 sm:p-12 bg-[#0B0B0D]"
            >
              <img
                src={currentMemory.mediaUrl}
                alt={currentMemory.title}
                className="absolute inset-0 w-full h-full object-cover filter brightness-75"
              />

              {/* Ambient Vignette & Text Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#000]/95 via-[#000]/40 to-transparent" />

              <div className="relative z-10 max-w-2xl space-y-2">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-sans px-3 py-0.5 bg-[#D6B56D]/20 border border-[#D6B56D]/40 rounded-full text-[#D6B56D] tracking-widest uppercase">
                    {currentMemory.year} · {currentMemory.category}
                  </span>
                  <span className="text-xs text-[#B8B1A5] font-sans">
                    {currentMemory.location} · {currentMemory.date}
                  </span>
                </div>

                <h3 className="font-serif text-3xl sm:text-5xl text-[#F5F0E8] font-light leading-tight">
                  {currentMemory.title}
                </h3>

                <p className="font-sans text-xs sm:text-sm text-[#B8B1A5] line-clamp-2">
                  {currentMemory.caption}
                </p>

                {currentMemory.handwrittenNote && (
                  <p className="font-handwriting text-xl sm:text-2xl text-[#F0D9A6] pt-1">
                    "{currentMemory.handwrittenNote}"
                  </p>
                )}
              </div>
            </motion.div>
          )}

          {/* FINAL SLIDE: THE EMOTIONAL FINALE */}
          {currentIndex === totalSlides - 1 && (
            <motion.div
              key="final-slide"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9 }}
              className="text-center max-w-2xl space-y-6 p-8"
            >
              <EmojiIdentity size="giant" showLabels={true} interactive={true} />
              <h2 className="font-serif text-4xl sm:text-7xl text-[#F5F0E8] font-light">
                WE WERE HERE.
              </h2>
              <div className="space-y-2">
                <p className="font-sans text-lg text-[#B8B1A5]">
                  Six people. One story. Forever saved.
                </p>
                <p className="font-handwriting text-2xl text-[#D6B56D]">
                  "It’s not the end. It’s where the memories begin."
                </p>
              </div>

              <div className="flex items-center justify-center gap-4 pt-4">
                <button
                  onClick={() => setCurrentIndex(0)}
                  className="px-6 py-3 bg-[#D6B56D] text-[#0B0B0D] rounded-full text-xs font-sans font-semibold uppercase tracking-widest cursor-pointer"
                >
                  Rewind Reel ↺
                </button>
                <button
                  onClick={onClose}
                  className="px-6 py-3 bg-[#1B1B1F] border border-[#1F1F24] text-[#F5F0E8] rounded-full text-xs font-sans uppercase tracking-widest cursor-pointer"
                >
                  Return to World →
                </button>
              </div>
            </motion.div>
          )}
        </div>

        {/* Bottom Playback Controls */}
        <div className="relative z-30 flex items-center justify-center gap-6 pb-2">
          <button
            onClick={handlePrev}
            disabled={currentIndex === 0}
            className="p-3 rounded-full bg-[#141416] hover:bg-[#1B1B1F] text-[#F5F0E8] disabled:opacity-30 cursor-pointer"
          >
            <SkipBack className="w-5 h-5" />
          </button>

          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-4 rounded-full bg-[#D6B56D] hover:bg-[#e0c384] text-[#0B0B0D] font-bold shadow-xl cursor-pointer"
          >
            {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current ml-0.5" />}
          </button>

          <button
            onClick={handleNext}
            disabled={currentIndex === totalSlides - 1}
            className="p-3 rounded-full bg-[#141416] hover:bg-[#1B1B1F] text-[#F5F0E8] disabled:opacity-30 cursor-pointer"
          >
            <SkipForward className="w-5 h-5" />
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
