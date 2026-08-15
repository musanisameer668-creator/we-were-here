import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Dices, RefreshCw, X, ArrowRight, Play, Calendar, MapPin } from 'lucide-react';
import confetti from 'canvas-confetti';
import { soundEngine } from '../utils/audio';
import { Memory, Friend, GroupMessage } from '../types';

interface ChaosModeProps {
  isOpen: boolean;
  onClose: () => void;
  memories: Memory[];
  messages: GroupMessage[];
  friends: Friend[];
  onSelectMemory: (mem: Memory) => void;
}

export const ChaosMode: React.FC<ChaosModeProps> = ({
  isOpen,
  onClose,
  memories,
  messages,
  friends,
  onSelectMemory,
}) => {
  const [isSpinning, setIsSpinning] = useState(false);
  const [selectedResult, setSelectedResult] = useState<{
    type: 'memory' | 'message';
    memory?: Memory;
    message?: GroupMessage;
    friend?: Friend;
  } | null>(null);

  const rollChaos = () => {
    soundEngine.playChaosRoll();
    setIsSpinning(true);
    setSelectedResult(null);

    setTimeout(() => {
      // 80% photo/video memory, 20% funny group chat quote
      const isMemory = Math.random() > 0.25;
      if (isMemory && memories.length > 0) {
        const randMem = memories[Math.floor(Math.random() * memories.length)];
        setSelectedResult({ type: 'memory', memory: randMem });
      } else if (messages.length > 0) {
        const randMsg = messages[Math.floor(Math.random() * messages.length)];
        const friend = friends.find((f) => f.id === randMsg.senderId);
        setSelectedResult({ type: 'message', message: randMsg, friend });
      }
      setIsSpinning(false);

      // Trigger subtle celebratory confetti
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#D6B56D', '#D98F8F', '#E6B7A5', '#F5F0E8'],
        disableForReducedMotion: true,
      });
    }, 900);
  };

  useEffect(() => {
    if (isOpen && !selectedResult) {
      rollChaos();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[180] flex items-center justify-center bg-[#0B0B0D]/95 backdrop-blur-2xl p-4 sm:p-6 select-none overflow-y-auto"
      >
        <button
          onClick={onClose}
          className="fixed top-6 right-6 p-3 rounded-full bg-[#1B1B1F] border border-[#1F1F24] text-[#F5F0E8] hover:text-[#D6B56D] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <motion.div
          initial={{ scale: 0.9, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.9, y: 20 }}
          className="w-full max-w-2xl bg-[#141416] border border-[#D6B56D]/50 rounded-3xl p-6 sm:p-10 shadow-[0_0_60px_rgba(214,181,109,0.2)] text-center relative overflow-hidden"
        >
          {/* Header Title */}
          <div className="flex flex-col items-center space-y-2 mb-6">
            <div className="flex items-center gap-2 px-3 py-1 bg-[#D6B56D]/15 border border-[#D6B56D]/40 rounded-full text-xs font-sans tracking-widest text-[#D6B56D] uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              <span>THE CHAOS VAULT</span>
            </div>
            <h3 className="font-serif text-3xl sm:text-5xl text-[#F5F0E8]">
              WHAT DID WE DO?
            </h3>
            <p className="font-handwriting text-lg sm:text-xl text-[#B8B1A5]">
              "Randomly pulling a memory from our 3-year universe"
            </p>
          </div>

          {/* Slot Machine Spinning State */}
          {isSpinning ? (
            <div className="py-20 flex flex-col items-center justify-center space-y-4">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }}
              >
                <Dices className="w-12 h-12 text-[#D6B56D]" />
              </motion.div>
              <p className="font-serif text-xl text-[#F5F0E8] tracking-widest uppercase">
                SHUFFLING THREE YEARS OF CHAOS...
              </p>
              <div className="flex gap-2 text-2xl">
                <span>🤲🏻</span>
                <span>🫶🏻</span>
                <span>🙏🏻</span>
              </div>
            </div>
          ) : selectedResult ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="space-y-6"
            >
              <div className="text-xs font-sans tracking-[0.25em] text-[#D6B56D] uppercase font-semibold">
                ✨ YOU FOUND A MEMORY ✨
              </div>

              {/* Memory Result */}
              {selectedResult.type === 'memory' && selectedResult.memory && (
                <div
                  onClick={() => {
                    soundEngine.playMemoryClick();
                    onSelectMemory(selectedResult.memory!);
                    onClose();
                  }}
                  className="bg-[#1B1B1F] border border-[#2B2B33] rounded-2xl overflow-hidden shadow-2xl p-4 cursor-pointer hover:border-[#D6B56D]/60 transition-all text-left group"
                >
                  <div className="relative aspect-[16/9] rounded-xl overflow-hidden bg-[#0B0B0D] mb-4">
                    <img
                      src={selectedResult.memory.mediaUrl}
                      alt={selectedResult.memory.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    {selectedResult.memory.mediaType === 'video' && (
                      <div className="absolute top-3 right-3 p-2 bg-[#0B0B0D]/80 rounded-full text-white">
                        <Play className="w-4 h-4 fill-current" />
                      </div>
                    )}
                    <div className="absolute bottom-3 left-3 px-3 py-1 bg-[#0B0B0D]/80 backdrop-blur-md rounded-full text-xs text-[#D6B56D]">
                      {selectedResult.memory.year} · {selectedResult.memory.category.toUpperCase()}
                    </div>
                  </div>

                  <h4 className="font-serif text-2xl text-[#F5F0E8] group-hover:text-[#D6B56D] transition-colors">
                    {selectedResult.memory.title}
                  </h4>
                  <p className="font-sans text-sm text-[#B8B1A5] mt-1 line-clamp-2">
                    {selectedResult.memory.caption}
                  </p>
                  {selectedResult.memory.handwrittenNote && (
                    <p className="font-handwriting text-lg text-[#F0D9A6] mt-2">
                      "{selectedResult.memory.handwrittenNote}"
                    </p>
                  )}
                  <div className="flex items-center justify-between text-xs text-[#B8B1A5]/70 mt-3 pt-3 border-t border-[#25252B]">
                    <span>{selectedResult.memory.location}</span>
                    <span className="text-[#D6B56D] font-sans font-medium">Click to open full story →</span>
                  </div>
                </div>
              )}

              {/* Group Message Result */}
              {selectedResult.type === 'message' && selectedResult.message && (
                <div className="bg-[#1B1B1F] border border-[#2B2B33] rounded-2xl p-6 text-left space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      {selectedResult.friend?.avatarUrl ? (
                        <img
                          src={selectedResult.friend.avatarUrl}
                          alt={selectedResult.friend.name}
                          className="w-10 h-10 rounded-full object-cover border border-[#D6B56D]"
                        />
                      ) : (
                        <div className="w-10 h-10 rounded-full bg-[#25252B] flex items-center justify-center text-sm font-serif">
                          {selectedResult.message.senderName[0]}
                        </div>
                      )}
                      <div>
                        <h4 className="font-serif text-lg text-[#F5F0E8]">
                          {selectedResult.message.senderName}
                        </h4>
                        <span className="text-[11px] text-[#B8B1A5] font-sans">
                          {selectedResult.message.date} at {selectedResult.message.timestamp} ({selectedResult.message.year})
                        </span>
                      </div>
                    </div>
                    <span className="text-xl">💬</span>
                  </div>

                  <div className="p-4 bg-[#141416] rounded-xl border border-[#25252B]">
                    <p className="font-sans text-base text-[#F5F0E8]">
                      "{selectedResult.message.text}"
                    </p>
                    {selectedResult.message.reaction && (
                      <span className="inline-block mt-3 px-2 py-0.5 bg-[#1B1B1F] rounded-full text-xs text-[#D6B56D]">
                        Reactions: {selectedResult.message.reaction}
                      </span>
                    )}
                  </div>
                </div>
              )}
            </motion.div>
          ) : null}

          {/* Action Roll Buttons */}
          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              onClick={rollChaos}
              disabled={isSpinning}
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#D6B56D] hover:bg-[#e2c788] text-[#0B0B0D] rounded-full font-sans font-semibold text-xs sm:text-sm uppercase tracking-wider transition-all duration-200 cursor-pointer shadow-lg hover:shadow-[0_0_25px_rgba(214,181,109,0.4)]"
            >
              <RefreshCw className={`w-4 h-4 ${isSpinning ? 'animate-spin' : ''}`} />
              <span>Roll Again 🎲</span>
            </button>
            <button
              onClick={onClose}
              className="px-6 py-3.5 bg-[#1B1B1F] hover:bg-[#25252B] border border-[#1F1F24] text-[#B8B1A5] hover:text-[#F5F0E8] rounded-full font-sans text-xs sm:text-sm tracking-wider uppercase"
            >
              Close
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
