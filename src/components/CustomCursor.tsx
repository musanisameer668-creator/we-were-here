import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';

export const CustomCursor: React.FC = () => {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [cursorState, setCursorState] = useState<'default' | 'pointer' | 'emoji' | 'media'>('default');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check if device is touch-based or screen is narrow
    if (typeof window === 'undefined' || window.matchMedia('(pointer: coarse)').matches) {
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      if (target.closest('#signature-emojis') || target.textContent?.includes('🤲🏻')) {
        setCursorState('emoji');
      } else if (target.closest('button, a, input, select, textarea, [role="button"]')) {
        setCursorState('pointer');
      } else if (target.closest('img, video, [data-media-item]')) {
        setCursorState('media');
      } else {
        setCursorState('default');
      }
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden hidden md:block">
      {/* Outer subtle glow/ring */}
      <motion.div
        className="fixed top-0 left-0 rounded-full pointer-events-none"
        animate={{
          x: mousePosition.x - (cursorState === 'emoji' ? 24 : cursorState === 'media' ? 32 : cursorState === 'pointer' ? 20 : 16),
          y: mousePosition.y - (cursorState === 'emoji' ? 24 : cursorState === 'media' ? 32 : cursorState === 'pointer' ? 20 : 16),
          width: cursorState === 'emoji' ? 48 : cursorState === 'media' ? 64 : cursorState === 'pointer' ? 40 : 32,
          height: cursorState === 'emoji' ? 48 : cursorState === 'media' ? 64 : cursorState === 'pointer' ? 40 : 32,
          borderColor: cursorState === 'emoji' ? '#D6B56D' : cursorState === 'media' ? '#E6B7A5' : 'rgba(214, 181, 109, 0.4)',
          backgroundColor: cursorState === 'emoji' ? 'rgba(214, 181, 109, 0.15)' : cursorState === 'media' ? 'rgba(230, 183, 165, 0.1)' : 'transparent',
          boxShadow: cursorState === 'emoji' ? '0 0 20px rgba(214, 181, 109, 0.5)' : 'none',
        }}
        transition={{ type: 'spring', damping: 25, stiffness: 350, mass: 0.5 }}
        style={{ borderWidth: 1 }}
      />

      {/* Center core dot */}
      <motion.div
        className="fixed top-0 left-0 rounded-full bg-[#D6B56D] pointer-events-none"
        animate={{
          x: mousePosition.x - 3,
          y: mousePosition.y - 3,
          width: 6,
          height: 6,
          scale: cursorState === 'pointer' ? 1.5 : cursorState === 'emoji' ? 2 : 1,
        }}
        transition={{ type: 'spring', damping: 35, stiffness: 800 }}
      />
    </div>
  );
};
