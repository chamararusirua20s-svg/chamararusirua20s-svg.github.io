import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export const CustomCursor: React.FC = () => {
  const [isPointerFine, setIsPointerFine] = useState(false);
  const [cursorText, setCursorText] = useState('');
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 25, stiffness: 250, mass: 0.5 };
  const smoothX = useSpring(cursorX, springConfig);
  const smoothY = useSpring(cursorY, springConfig);

  useEffect(() => {
    const fineQuery = window.matchMedia('(pointer: fine)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (!fineQuery.matches || motionQuery.matches) return;
    setIsPointerFine(true);

    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    // Dynamic hover detection for interactive elements
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const cursorTarget = target.closest('[data-cursor]') as HTMLElement | null;
      if (cursorTarget) {
        setCursorText(cursorTarget.getAttribute('data-cursor') || '');
        setIsHovered(true);
        return;
      }

      const interactive = target.closest('a, button, input, textarea, [role="button"], select');
      if (interactive) {
        setCursorText('');
        setIsHovered(true);
      } else {
        setCursorText('');
        setIsHovered(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseover', handleMouseOver, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [cursorX, cursorY, isVisible]);

  if (!isPointerFine || !isVisible) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden" aria-hidden="true">
      {/* Outer Spring Follower */}
      <motion.div
        className="fixed top-0 left-0 rounded-full flex items-center justify-center font-mono font-bold text-[10px] tracking-widest text-white transition-colors duration-200 pointer-events-none"
        style={{
          x: smoothX,
          y: smoothY,
          translateX: '-50%',
          translateY: '-50%',
          width: cursorText ? 64 : isHovered ? 48 : 24,
          height: cursorText ? 64 : isHovered ? 48 : 24,
          backgroundColor: cursorText ? '#4F46E5' : isHovered ? 'rgba(79, 70, 229, 0.15)' : 'transparent',
          border: isHovered && !cursorText ? '1.5px solid #4F46E5' : !cursorText ? '1.5px solid rgba(79, 70, 229, 0.35)' : 'none',
          boxShadow: isHovered ? '0 4px 20px rgba(79, 70, 229, 0.25)' : 'none',
        }}
        transition={{ type: 'spring', damping: 22, stiffness: 300 }}
      >
        {cursorText && (
          <span className="select-none font-display font-extrabold text-white text-[10px]">
            {cursorText}
          </span>
        )}
      </motion.div>

      {/* Tiny Center Dot (when not labeled) */}
      {!cursorText && (
        <motion.div
          className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-[#4F46E5] pointer-events-none shadow-[0_0_6px_rgba(79,70,229,0.5)]"
          style={{
            x: cursorX,
            y: cursorY,
            translateX: '-50%',
            translateY: '-50%',
          }}
        />
      )}
    </div>
  );
};
