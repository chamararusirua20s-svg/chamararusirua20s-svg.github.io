import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [percent, setPercent] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    // If reduced motion is preferred, finish quickly
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setPercent(100);
      setIsFinished(true);
      onComplete();
      return;
    }

    const interval = setInterval(() => {
      setPercent((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsFinished(true);
            setTimeout(onComplete, 800);
          }, 200);
          return 100;
        }
        // Realistic easing progress jump
        const increment = Math.floor(Math.random() * 8) + 3;
        return Math.min(100, prev + increment);
      });
    }, 40);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isFinished && (
        <motion.div
          key="preloader"
          initial={{ y: 0 }}
          exit={{
            y: '-100%',
            transition: {
              duration: 0.85,
              ease: [0.76, 0, 0.24, 1],
            },
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-[#04060a] p-8 sm:p-12 text-white select-none pointer-events-auto"
        >
          {/* Top minimal indicator */}
          <div className="w-full flex justify-between items-center text-xs font-mono text-slate-500">
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#00F0FF] animate-ping" />
              <span>INITIALIZING SYSTEM</span>
            </span>
            <span>COLOMBO / SLIIT</span>
          </div>

          {/* Center Monogram & Title */}
          <div className="flex flex-col items-center text-center space-y-4">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="relative flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-tr from-[#00F0FF] to-violet-600 p-[2px] shadow-[0_0_40px_rgba(0,240,255,0.35)]"
            >
              <div className="h-full w-full rounded-[14px] bg-[#06080e] flex items-center justify-center">
                <span className="text-2xl font-black font-display tracking-wider text-transparent bg-clip-text bg-gradient-to-tr from-[#00F0FF] to-white">
                  CR
                </span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <h2 className="text-lg font-bold font-display tracking-tight text-slate-200">
                Chamara Rusiru Saumya
              </h2>
              <p className="text-xs font-mono text-[#00F0FF] tracking-widest uppercase mt-0.5">
                Software Engineering Portfolio
              </p>
            </motion.div>
          </div>

          {/* Bottom Progress Counter */}
          <div className="w-full max-w-md space-y-3">
            <div className="flex justify-between items-baseline font-mono text-xs text-slate-400">
              <span>LOADING EXPERIENCE</span>
              <span className="text-2xl font-bold font-display text-[#00F0FF]">{percent}%</span>
            </div>

            {/* Slim neon progress bar */}
            <div className="h-1 w-full rounded-full bg-white/10 overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-[#00F0FF] via-blue-500 to-violet-500 rounded-full shadow-[0_0_12px_rgba(0,240,255,0.8)]"
                style={{ width: `${percent}%` }}
                transition={{ ease: 'easeOut', duration: 0.1 }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
