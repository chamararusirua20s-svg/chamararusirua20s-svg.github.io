import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [percent, setPercent] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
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
            setTimeout(onComplete, 650);
          }, 150);
          return 100;
        }
        const increment = Math.floor(Math.random() * 9) + 4;
        return Math.min(100, prev + increment);
      });
    }, 35);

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
              duration: 0.75,
              ease: [0.76, 0, 0.24, 1],
            },
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-[#F7F8FC] p-8 sm:p-12 text-[#0B1020] select-none pointer-events-auto"
        >
          {/* Top minimal indicator */}
          <div className="w-full flex justify-between items-center text-xs font-mono text-[#5B6478]">
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#4F46E5] animate-ping" />
              <span className="font-semibold text-[#0B1020]">CHAMARA RUSIRU SAUMYA</span>
            </span>
            <span className="bg-white px-2.5 py-1 rounded-full border border-slate-200 shadow-sm text-[11px]">
              COLOMBO / SLIIT
            </span>
          </div>

          {/* Center Monogram & Title */}
          <div className="flex flex-col items-center text-center space-y-4">
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="relative flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-tr from-[#4F46E5] to-[#06B6D4] p-[2px] shadow-lg shadow-indigo-500/20"
            >
              <div className="h-full w-full rounded-[22px] bg-white flex items-center justify-center shadow-inner">
                <span className="text-2xl font-black font-display tracking-wider bg-gradient-to-tr from-[#4F46E5] to-[#06B6D4] bg-clip-text text-transparent">
                  CR
                </span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.4 }}
            >
              <h2 className="text-xl font-bold font-display tracking-tight text-[#0B1020]">
                Chamara Rusiru Saumya
              </h2>
              <p className="text-xs font-mono font-semibold text-[#4F46E5] tracking-widest uppercase mt-1">
                Software Engineering Portfolio
              </p>
            </motion.div>
          </div>

          {/* Bottom Progress Counter */}
          <div className="w-full max-w-md space-y-3">
            <div className="flex justify-between items-baseline font-mono text-xs text-[#5B6478]">
              <span className="font-semibold">PREPARING PORTFOLIO</span>
              <span className="text-2xl font-bold font-display text-[#4F46E5]">{percent}%</span>
            </div>

            {/* Progress Bar */}
            <div className="h-1.5 w-full rounded-full bg-slate-200 overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-[#4F46E5] via-indigo-500 to-[#06B6D4] rounded-full"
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
