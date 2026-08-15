import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { User, ShieldCheck, X, Check, Sparkles } from 'lucide-react';
import { soundEngine } from '../utils/audio';
import { Friend } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  friends: Friend[];
  activeUser: Friend | null;
  onSelectUser: (friend: Friend | null) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  friends,
  activeUser,
  onSelectUser,
}) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[190] flex items-center justify-center bg-[#0B0B0D]/95 backdrop-blur-2xl p-4 sm:p-6 overflow-y-auto select-none"
      >
        <motion.div
          initial={{ scale: 0.95, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.95 }}
          className="w-full max-w-xl bg-[#141416] border border-[#D6B56D]/40 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 my-auto"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[#25252B] pb-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-sans tracking-widest text-[#D6B56D] uppercase font-semibold">
                <ShieldCheck className="w-4 h-4" />
                <span>PRIVATE FRIENDSHIP VAULT</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#F5F0E8] mt-1">
                Who Are You?
              </h3>
              <p className="font-sans text-xs text-[#B8B1A5] mt-0.5">
                Select your friend profile to unlock personalized reactions and member permissions.
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full bg-[#1B1B1F] text-[#B8B1A5] hover:text-[#F5F0E8]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* 6 Friends Selector Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {friends.map((friend) => {
              const isSelected = activeUser?.id === friend.id;
              return (
                <button
                  key={friend.id}
                  onClick={() => {
                    soundEngine.playGentleChime();
                    onSelectUser(friend);
                    onClose();
                  }}
                  className={`flex items-center gap-3.5 p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#D6B56D]/15 border-[#D6B56D] shadow-[0_0_20px_rgba(214,181,109,0.2)]'
                      : 'bg-[#1B1B1F] border-[#25252B] hover:border-[#D6B56D]/50'
                  }`}
                >
                  <div className="relative shrink-0">
                    <img
                      src={friend.avatarUrl}
                      alt={friend.name}
                      className="w-12 h-12 rounded-full object-cover border border-[#D6B56D]/60"
                    />
                    <span className="absolute -bottom-1 -right-1 text-sm">
                      {friend.signatureEmoji}
                    </span>
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="font-serif text-base text-[#F5F0E8] truncate font-medium">
                        {friend.name}
                      </h4>
                      {isSelected && <Check className="w-4 h-4 text-[#D6B56D]" />}
                    </div>
                    <p className="font-handwriting text-xs text-[#D98F8F] truncate">
                      "{friend.funnyTitle}"
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Guest / Shared Viewer option */}
          <div className="pt-2 border-t border-[#25252B] flex items-center justify-between">
            <button
              onClick={() => {
                onSelectUser(null);
                onClose();
              }}
              className="text-xs font-sans text-[#B8B1A5] hover:text-[#F5F0E8] underline"
            >
              Browse as Shared Guest Viewer
            </button>
            <div className="text-sm">🤲🏻 🫶🏻 🙏🏻</div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
