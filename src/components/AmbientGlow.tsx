import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export const AmbientGlow: React.FC = () => {
  const [isPointerFine, setIsPointerFine] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const mouseX = useMotionValue(-500);
  const mouseY = useMotionValue(-500);

  // Smooth springs for cursor follow
  const springConfig = { damping: 28, stiffness: 180, mass: 0.6 };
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
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-30" aria-hidden="true">
      {/* Interactive mouse follow cursor glow - only on fine pointer desktop */}
      {isPointerFine && !prefersReducedMotion && (
        <motion.div
          className="fixed top-0 left-0 w-[420px] h-[420px] rounded-full blur-[90px] opacity-25 dark:opacity-20 light:opacity-10 pointer-events-none"
          style={{
            x: smoothX,
            y: smoothY,
            translateX: '-50%',
            translateY: '-50%',
            background: 'radial-gradient(circle, rgba(6,182,212,0.4) 0%, rgba(139,92,246,0.2) 50%, transparent 70%)',
          }}
        />
      )}

      {/* Ambient static/floating background meshes */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-cyan-600/10 dark:bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none -z-10 animate-pulse-subtle" />
      <div className="absolute bottom-1/3 right-1/4 w-[450px] h-[450px] bg-violet-600/10 dark:bg-violet-500/10 rounded-full blur-[140px] pointer-events-none -z-10 animate-pulse-subtle" style={{ animationDelay: '2s' }} />
    </div>
  );
};
