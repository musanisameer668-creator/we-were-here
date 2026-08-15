import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, X, ArrowRight } from 'lucide-react';
import { soundEngine } from '../utils/audio';
import { Memory } from '../types';

interface RememberThisToastProps {
  memories: Memory[];
  onSelectMemory: (mem: Memory) => void;
}

export const RememberThisToast: React.FC<RememberThisToastProps> = ({
  memories,
  onSelectMemory,
}) => {
  const [currentMemory, setCurrentMemory] = useState<Memory | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (memories.length === 0) return;

    // Show first toast after 12 seconds
    const initialTimer = setTimeout(() => {
      const random = memories[Math.floor(Math.random() * memories.length)];
      setCurrentMemory(random);
      setIsVisible(true);
    }, 12000);

    // Periodic reminder every 75 seconds
    const interval = setInterval(() => {
      const random = memories[Math.floor(Math.random() * memories.length)];
      setCurrentMemory(random);
      setIsVisible(true);
    }, 75000);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(interval);
    };
  }, [memories]);

  if (!currentMemory || !isVisible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.95 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        className="fixed bottom-6 right-6 z-[90] max-w-sm w-[92vw] sm:w-80 bg-[#141416]/95 backdrop-blur-xl border border-[#D6B56D]/40 rounded-2xl p-4 shadow-[0_10px_35px_rgba(0,0,0,0.8)] select-none"
      >
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-1.5 text-[10px] font-sans tracking-widest text-[#D6B56D] uppercase font-semibold">
            <Sparkles className="w-3 h-3" />
            <span>REMEMBER THIS?</span>
          </div>
          <button
            onClick={() => setIsVisible(false)}
            className="text-xs text-[#B8B1A5] hover:text-[#F5F0E8] p-1 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="flex gap-3 mt-2.5">
          <img
            src={currentMemory.mediaUrl}
            alt={currentMemory.title}
            className="w-14 h-14 rounded-lg object-cover bg-[#0B0B0D] shrink-0 border border-[#1F1F24]"
          />
          <div className="min-w-0 flex-1">
            <span className="text-[10px] text-[#B8B1A5]/70 font-sans block">
              {currentMemory.date} · {currentMemory.year}
            </span>
            <p className="font-serif text-sm text-[#F5F0E8] truncate font-medium">
              {currentMemory.title}
            </p>
            <p className="font-handwriting text-xs text-[#F0D9A6] truncate mt-0.5">
              "{currentMemory.handwrittenNote || currentMemory.caption}"
            </p>
          </div>
        </div>

        <div className="mt-3 pt-2.5 border-t border-[#1F1F24] flex items-center justify-between">
          <span className="text-[10px] text-[#B8B1A5]/60 font-sans">
            {currentMemory.location}
          </span>
          <button
            onClick={() => {
              soundEngine.playMemoryClick();
              onSelectMemory(currentMemory);
              setIsVisible(false);
            }}
            className="inline-flex items-center gap-1 text-xs font-sans text-[#D6B56D] hover:underline font-semibold cursor-pointer"
          >
            <span>View Memory</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
