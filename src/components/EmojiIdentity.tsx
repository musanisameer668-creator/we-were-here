import React from 'react';
import { motion } from 'motion/react';
import { soundEngine } from '../utils/audio';

interface EmojiIdentityProps {
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'giant';
  showLabels?: boolean;
  interactive?: boolean;
  className?: string;
  onClick?: () => void;
}

export const EmojiIdentity: React.FC<EmojiIdentityProps> = ({
  size = 'md',
  showLabels = false,
  interactive = true,
  className = '',
  onClick,
}) => {
  const sizeClasses = {
    sm: 'text-lg sm:text-xl gap-2',
    md: 'text-2xl sm:text-3xl gap-3',
    lg: 'text-3xl sm:text-4xl gap-4',
    xl: 'text-4xl sm:text-6xl gap-5',
    giant: 'text-6xl sm:text-8xl gap-6 sm:gap-8',
  };

  const handleClick = (e: React.MouseEvent) => {
    soundEngine.playHolyChime();
    if (onClick) onClick();
  };

  const items = [
    { emoji: '🤲🏻', label: 'TOGETHERNESS', meaning: 'We stood together in every storm' },
    { emoji: '🫶🏻', label: 'FRIENDSHIP', meaning: 'A bond beyond four college walls' },
    { emoji: '🙏🏻', label: 'GRATITUDE', meaning: 'Thankful for every shared breath' },
  ];

  return (
    <div className={`inline-flex flex-col items-center select-none ${className}`}>
      <motion.div
        className={`flex items-center justify-center font-normal tracking-wide transition-all ${sizeClasses[size]}`}
        whileHover={interactive ? { scale: 1.05 } : undefined}
        whileTap={interactive ? { scale: 0.95 } : undefined}
        onClick={handleClick}
        title="🤲🏻 Togetherness · 🫶🏻 Friendship · 🙏🏻 Gratitude"
        id="signature-emojis"
        style={{ cursor: interactive ? 'pointer' : 'default' }}
      >
        {items.map((item, idx) => (
          <motion.span
            key={idx}
            className="inline-block transition-transform duration-300 hover:scale-125 filter drop-shadow-[0_0_12px_rgba(214,181,109,0.3)]"
            whileHover={{ y: -4, rotate: (idx - 1) * 6 }}
          >
            {item.emoji}
          </motion.span>
        ))}
      </motion.div>

      {showLabels && (
        <div className="flex items-center gap-3 sm:gap-6 mt-3 text-[10px] sm:text-xs tracking-[0.25em] text-[#B8B1A5]/80 uppercase font-sans">
          <span>Togetherness</span>
          <span className="text-[#D6B56D]">•</span>
          <span>Friendship</span>
          <span className="text-[#D6B56D]">•</span>
          <span>Gratitude</span>
        </div>
      )}
    </div>
  );
};
