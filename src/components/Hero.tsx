import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Sparkles, Compass, Play } from 'lucide-react';
import { soundEngine } from '../utils/audio';
import { EmojiIdentity } from './EmojiIdentity';
import { Memory } from '../types';

interface HeroProps {
  onExploreMemories?: () => void;
  onExplore?: () => void;
  onOpenChaos?: () => void;
  onChaos?: () => void;
  onStart2024?: () => void;
  onStartReel?: () => void;
  onRelive?: () => void;
  onSelectMemory?: (mem: Memory) => void;
  sampleMemories?: Memory[];
  memories?: Memory[];
}

export const Hero: React.FC<HeroProps> = ({
  onExploreMemories,
  onExplore,
  onOpenChaos,
  onChaos,
  onStart2024,
  onStartReel,
  onRelive,
  onSelectMemory = (_mem: Memory) => {},
  sampleMemories,
  memories,
}) => {
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });

  const activeMemories = memories || sampleMemories || [];

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    setMouseOffset({
      x: (clientX / innerWidth - 0.5) * 20,
      y: (clientY / innerHeight - 0.5) * 20,
    });
  };

  const handleExploreAction = () => {
    if (onExplore) onExplore();
    else if (onExploreMemories) onExploreMemories();
    else {
      const el = document.getElementById('the-six');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleChaosAction = () => {
    if (onChaos) onChaos();
    else if (onOpenChaos) onOpenChaos();
  };

  const handleReelAction = () => {
    if (onRelive) onRelive();
    else if (onStartReel) onStartReel();
  };

  const handleStart2024Action = () => {
    if (onStart2024) onStart2024();
    else {
      const el = document.getElementById('years');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const floatingPhotos = [
    {
      memory: activeMemories[0] || null,
      img: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=800&auto=format&fit=crop',
      rotate: -5,
      x: '-18%',
      y: '10%',
      note: 'Day 1 in college. Complete strangers 😭',
      tape: true,
      zIndex: 10,
    },
    {
      memory: activeMemories[5] || activeMemories[1] || activeMemories[0] || null,
      img: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=800&auto=format&fit=crop',
      rotate: 4,
      x: '24%',
      y: '-8%',
      note: 'That 2 AM unplanned hill roadtrip 🌄',
      tape: false,
      zIndex: 12,
    },
    {
      memory: activeMemories[10] || activeMemories[2] || activeMemories[0] || null,
      img: 'https://images.unsplash.com/photo-1525921429624-479b6a26d84d?q=80&w=800&auto=format&fit=crop',
      rotate: -3,
      x: '18%',
      y: '28%',
      note: 'Convocation signatures. We were here 🙏🏻',
      tape: true,
      zIndex: 11,
    },
  ];

  return (
    <section
      id="hero"
      onMouseMove={handleMouseMove}
      className="relative min-h-[92vh] sm:min-h-screen flex flex-col justify-center items-center px-4 sm:px-8 pt-28 pb-16 overflow-hidden select-none"
    >
      {/* Cinematic Ambient Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] sm:w-[800px] h-[450px] bg-radial from-[#D6B56D]/8 via-[#D98F8F]/4 to-transparent blur-[140px] pointer-events-none -z-10" />

      {/* Floating Scrapbook Memories around Hero (Desktop) */}
      <div className="hidden lg:block absolute inset-0 pointer-events-none">
        {floatingPhotos.map((item, idx) => (
          <motion.div
            key={idx}
            style={{
              left: `calc(50% + ${item.x})`,
              top: `calc(45% + ${item.y})`,
              zIndex: item.zIndex,
            }}
            animate={{
              x: mouseOffset.x * (idx + 1) * 0.4,
              y: mouseOffset.y * (idx + 1) * 0.4,
            }}
            transition={{ type: 'spring', damping: 30, stiffness: 200 }}
            className="absolute pointer-events-auto"
          >
            <motion.div
              whileHover={{ scale: 1.06, rotate: 0, zIndex: 30 }}
              onClick={() => {
                if (item.memory) {
                  soundEngine.playMemoryClick();
                  onSelectMemory(item.memory);
                }
              }}
              style={{ rotate: `${item.rotate}deg` }}
              className="bg-[#141416] p-3 pb-8 rounded-sm border border-[#1F1F24] shadow-2xl polaroid-shadow cursor-pointer transition-shadow hover:shadow-[0_20px_50px_rgba(0,0,0,0.9)] w-56 xl:w-64"
            >
              {/* Tape visual decoration */}
              {item.tape && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-14 h-5 bg-[#D6B56D]/20 border border-[#D6B56D]/30 backdrop-blur-xs rotate-2 shadow-xs" />
              )}
              <div className="aspect-[4/3] overflow-hidden rounded-xs bg-[#0B0B0D]">
                <img
                  src={item.img}
                  alt="Memory"
                  className="w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-500 hover:scale-105"
                  loading="eager"
                />
              </div>
              <p className="font-handwriting text-base text-[#F0D9A6] mt-3 px-1 leading-snug">
                {item.note}
              </p>
            </motion.div>
          </motion.div>
        ))}
      </div>

      {/* Floating Micro-annotations */}
      <div className="absolute top-36 left-8 xl:left-24 hidden md:block rotate-[-8deg] pointer-events-none">
        <span className="font-handwriting text-2xl text-[#D98F8F]/80">"bro 😭"</span>
      </div>
      <div className="absolute top-48 right-12 xl:right-32 hidden md:block rotate-[6deg] pointer-events-none">
        <span className="font-handwriting text-xl text-[#D6B56D]/80">"attendance 💀"</span>
      </div>
      <div className="absolute bottom-28 left-16 xl:left-36 hidden md:block rotate-[-4deg] pointer-events-none">
        <span className="font-handwriting text-xl text-[#E6B7A5]/80">"don't ask what happened here"</span>
      </div>
      <div className="absolute bottom-24 right-20 xl:right-40 hidden md:block rotate-[10deg] pointer-events-none">
        <span className="font-handwriting text-2xl text-[#F0D9A6]/90">"never again (we did it again)"</span>
      </div>

      {/* Center Editorial Typography & Presentation */}
      <div className="relative z-20 flex flex-col items-center text-center max-w-4xl px-4">
        {/* Visual Signature Emojis */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-4"
        >
          <EmojiIdentity size="lg" showLabels={true} interactive={true} />
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="font-serif text-5xl sm:text-7xl md:text-8xl xl:text-9xl text-[#F5F0E8] font-light tracking-tight mt-2 leading-[0.95]"
        >
          WE WERE HERE.
        </motion.h1>

        {/* Taglines */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-6 sm:mt-8 space-y-2 max-w-xl"
        >
          <p className="font-sans text-base sm:text-xl text-[#F5F0E8]/90 font-light tracking-wide">
            Six people. Three years. Way too many memories.
          </p>
          <p className="font-handwriting text-xl sm:text-2xl text-[#D6B56D]">
            "Some moments were planned. Most absolutely weren't."
          </p>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="mt-10 sm:mt-12 flex flex-wrap items-center justify-center gap-3 sm:gap-4"
        >
          {/* Primary CTA */}
          <button
            onClick={() => {
              soundEngine.playMemoryClick();
              handleExploreAction();
            }}
            id="hero-explore-btn"
            className="group relative inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#F5F0E8] hover:bg-[#FAF6F0] text-[#0B0B0D] rounded-full text-xs sm:text-sm font-sans tracking-widest uppercase font-semibold transition-all duration-300 shadow-[0_4px_25px_rgba(245,240,232,0.15)] hover:shadow-[0_6px_35px_rgba(214,181,109,0.3)] cursor-pointer"
          >
            <span>Enter Memories</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>

          {/* Secondary CTA - Chaos */}
          <button
            onClick={() => {
              soundEngine.playChaosRoll();
              handleChaosAction();
            }}
            id="hero-chaos-btn"
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#1B1B1F] hover:bg-[#232329] border border-[#D6B56D]/40 hover:border-[#D6B56D] text-[#D6B56D] rounded-full text-xs sm:text-sm font-sans tracking-wider uppercase font-medium transition-all duration-300 cursor-pointer shadow-sm"
          >
            <Sparkles className="w-4 h-4" />
            <span>Random Memory 🎲</span>
          </button>

          {/* Timeline Jump */}
          <button
            onClick={() => {
              soundEngine.playMemoryClick();
              handleStart2024Action();
            }}
            className="inline-flex items-center gap-2 px-5 py-3.5 bg-[#141416]/90 hover:bg-[#1B1B1F] border border-[#1F1F24] hover:border-[#B8B1A5]/40 text-[#B8B1A5] hover:text-[#F5F0E8] rounded-full text-xs sm:text-sm font-sans tracking-wider transition-all duration-300 cursor-pointer"
          >
            <Compass className="w-4 h-4 text-[#B8B1A5]" />
            <span>Start from 2024</span>
          </button>

          {/* Play Full Cinematic Story Reel */}
          <button
            onClick={() => {
              soundEngine.playGentleChime();
              handleReelAction();
            }}
            className="inline-flex items-center gap-2 px-5 py-3.5 bg-[#D6B56D]/10 hover:bg-[#D6B56D]/20 border border-[#D6B56D]/30 text-[#F0D9A6] rounded-full text-xs sm:text-sm font-sans tracking-wider transition-all duration-300 cursor-pointer"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>Relive Reel (3 Yrs)</span>
          </button>
        </motion.div>

        {/* Mobile floating memory preview teaser */}
        {activeMemories.length > 0 && (
          <div className="lg:hidden mt-12 grid grid-cols-2 gap-3 w-full max-w-sm">
            {activeMemories.slice(0, 2).map((m, idx) => (
              <div
                key={idx}
                onClick={() => onSelectMemory(m)}
                className="bg-[#141416] p-2 rounded-lg border border-[#1F1F24] cursor-pointer"
              >
                <div className="aspect-[4/3] rounded overflow-hidden">
                  <img src={m.mediaUrl} alt={m.title} className="w-full h-full object-cover" />
                </div>
                <p className="font-handwriting text-xs text-[#F0D9A6] mt-2 truncate">
                  {m.handwrittenNote || m.title}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Micro footer quote */}
        <p className="text-[11px] font-sans tracking-[0.25em] text-[#B8B1A5]/50 uppercase mt-12 sm:mt-16">
          PROOF THAT WE WERE ACTUALLY THERE · THREE YEARS DISAPPEARED WAY TOO FAST
        </p>
      </div>
    </section>
  );
};
