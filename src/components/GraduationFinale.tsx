import React from 'react';
import { motion } from 'motion/react';
import { RotateCcw, Sparkles, Heart } from 'lucide-react';
import confetti from 'canvas-confetti';
import { soundEngine } from '../utils/audio';
import { EmojiIdentity } from './EmojiIdentity';

interface GraduationFinaleProps {
  onRewind: () => void;
}

export const GraduationFinale: React.FC<GraduationFinaleProps> = ({ onRewind }) => {
  const triggerConfetti = () => {
    soundEngine.playHolyChime();
    confetti({
      particleCount: 120,
      spread: 90,
      origin: { y: 0.7 },
      colors: ['#D6B56D', '#D98F8F', '#E6B7A5', '#F5F0E8'],
    });
  };

  return (
    <section id="rewind" className="relative py-32 px-4 sm:px-8 max-w-4xl mx-auto text-center select-none">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] sm:w-[750px] h-[550px] bg-radial from-[#D6B56D]/10 via-[#D98F8F]/5 to-transparent blur-[160px] pointer-events-none -z-10" />

      <div className="space-y-10">
        {/* The 3-Year Arc */}
        <div className="space-y-3 font-serif text-2xl sm:text-4xl text-[#B8B1A5] font-light">
          <p className="opacity-70">2024 · We met.</p>
          <p className="opacity-85">2025 · We became friends.</p>
          <p className="text-[#F5F0E8] font-medium">2026 · We became us.</p>
        </div>

        {/* Dramatic Pause & Revelation */}
        <div className="py-6 space-y-4">
          <div className="text-xs font-sans tracking-[0.4em] text-[#D6B56D] uppercase font-semibold">
            THE UNENDING EPILOGUE
          </div>
          <h2 className="font-serif text-4xl sm:text-7xl text-[#F5F0E8] font-light tracking-tight leading-tight">
            BUT THIS ISN'T THE END.
          </h2>
          <p className="font-serif text-xl sm:text-3xl text-[#D98F8F] font-light">
            IT'S JUST WHERE THE MEMORIES BEGIN.
          </p>
        </div>

        {/* Signature Emojis */}
        <div className="py-2">
          <EmojiIdentity size="giant" showLabels={true} interactive={true} onClick={triggerConfetti} />
        </div>

        {/* Tagline */}
        <div className="space-y-2 max-w-lg mx-auto">
          <p className="font-sans text-lg text-[#F5F0E8] font-light">
            Six people. One story. Forever saved.
          </p>
          <p className="font-handwriting text-2xl text-[#D6B56D]">
            "Open this in 5, 10, or 20 years. We'll still be laughing here."
          </p>
        </div>

        {/* Rewind Everything Action Button */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => {
              triggerConfetti();
              onRewind();
            }}
            id="btn-rewind-everything"
            className="group inline-flex items-center gap-3 px-8 py-4 bg-[#D6B56D] hover:bg-[#e0c384] text-[#0B0B0D] rounded-full text-xs sm:text-sm font-sans font-semibold tracking-widest uppercase shadow-[0_0_40px_rgba(214,181,109,0.3)] hover:shadow-[0_0_60px_rgba(214,181,109,0.5)] transition-all cursor-pointer"
          >
            <RotateCcw className="w-4 h-4 group-hover:-rotate-90 transition-transform duration-500" />
            <span>Rewind Everything →</span>
          </button>

          <button
            onClick={triggerConfetti}
            className="px-6 py-4 bg-[#141416] hover:bg-[#1B1B1F] border border-[#1F1F24] text-[#B8B1A5] hover:text-[#F5F0E8] rounded-full text-xs sm:text-sm font-sans tracking-widest uppercase transition-colors cursor-pointer"
          >
            Celebrate Our 3 Years 🎉
          </button>
        </div>
      </div>

      {/* Footer signoff */}
      <footer className="mt-28 pt-8 border-t border-[#1F1F24] flex flex-col sm:flex-row items-center justify-between text-[11px] font-sans text-[#B8B1A5]/50 gap-4">
        <span>🤲🏻 🫶🏻 🙏🏻 · WE WERE HERE (2024 — 2026)</span>
        <span>A PRIVATE TIME CAPSULE FOR THE SIX ORIGINALS</span>
      </footer>
    </section>
  );
};
