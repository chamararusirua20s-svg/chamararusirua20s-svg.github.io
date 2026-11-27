import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export const AmbientGlow: React.FC = () => {
  const [isPointerFine, setIsPointerFine] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const mouseX = useMotionValue(-500);
  const mouseY = useMotionValue(-500);

  // Smooth spring for cursor follow
  const springConfig = { damping: 30, stiffness: 160, mass: 0.5 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const fineQuery = window.matchMedia('(pointer: fine)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    setIsPointerFine(fineQuery.matches);
    setPrefersReducedMotion(motionQuery.matches);

    const handlePointerChange = (e: MediaQueryListEvent) => setIsPointerFine(e.matches);
    const handleMotionChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);

    fineQuery.addEventListener('change', handlePointerChange);
    motionQuery.addEventListener('change', handleMotionChange);

    if (fineQuery.matches && !motionQuery.matches) {
      const handleMouseMove = (e: MouseEvent) => {
        mouseX.set(e.clientX);
        mouseY.set(e.clientY);
      };
      window.addEventListener('mousemove', handleMouseMove, { passive: true });
      return () => {
        fineQuery.removeEventListener('change', handlePointerChange);
        motionQuery.removeEventListener('change', handleMotionChange);
        window.removeEventListener('mousemove', handleMouseMove);
      };
    }

    return () => {
      fineQuery.removeEventListener('change', handlePointerChange);
      motionQuery.removeEventListener('change', handleMotionChange);
    };
  }, [mouseX, mouseY]);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10" aria-hidden="true">
      {/* Desktop-only subtle cursor spotlight */}
      {isPointerFine && !prefersReducedMotion && (
        <motion.div
          className="fixed top-0 left-0 w-[480px] h-[480px] rounded-full blur-[100px] pointer-events-none opacity-40"
          style={{
            x: smoothX,
            y: smoothY,
            translateX: '-50%',
            translateY: '-50%',
            background: 'radial-gradient(circle, rgba(79, 70, 229, 0.12) 0%, rgba(6, 182, 212, 0.08) 45%, transparent 70%)',
          }}
        />
      )}

      {/* Pastel mesh-gradient blob 1 - Indigo / Violet (Top Right) */}
      <div
        className="absolute -top-32 -right-24 w-[620px] h-[620px] rounded-full blur-[120px] opacity-60 animate-blob pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(99, 102, 241, 0.16) 0%, rgba(168, 85, 247, 0.1) 50%, transparent 70%)',
        }}
      />

      {/* Pastel mesh-gradient blob 2 - Cyan / Blue (Center Left) */}
      <div
        className="absolute top-1/3 -left-32 w-[550px] h-[550px] rounded-full blur-[130px] opacity-50 animate-blob pointer-events-none"
        style={{
          animationDelay: '6s',
          background: 'radial-gradient(circle, rgba(6, 182, 212, 0.14) 0%, rgba(59, 130, 246, 0.1) 50%, transparent 70%)',
        }}
      />

      {/* Pastel mesh-gradient blob 3 - Soft Peach / Warm Accent (Bottom Right) */}
      <div
        className="absolute bottom-10 right-1/4 w-[480px] h-[480px] rounded-full blur-[120px] opacity-40 animate-blob pointer-events-none"
        style={{
          animationDelay: '12s',
          background: 'radial-gradient(circle, rgba(254, 215, 170, 0.35) 0%, rgba(249, 115, 22, 0.08) 55%, transparent 75%)',
        }}
      />
    </div>
  );
};
