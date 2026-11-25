import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, ChevronLeft, ChevronRight, Mail, Phone, Award } from 'lucide-react';
import { academicReferences } from '../data/portfolioData';

export const ReferencesCarousel: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % academicReferences.length);
    }, 5500);
    return () => clearInterval(interval);
  }, [isPaused]);

  const currentRef = academicReferences[currentIndex];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + academicReferences.length) % academicReferences.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % academicReferences.length);
  };

  return (
    <div
      className="relative rounded-3xl border border-white/10 bg-[#0c1220]/80 p-6 sm:p-10 backdrop-blur-md overflow-hidden shadow-2xl"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Background ambient glow */}
      <div className="absolute -top-12 -right-12 w-64 h-64 bg-violet-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header bar */}
      <div className="flex items-center justify-between gap-4 mb-8">
        <div className="flex items-center gap-2 rounded-full bg-violet-500/10 border border-violet-500/20 px-3.5 py-1 text-xs font-semibold text-violet-400">
          <Award className="h-3.5 w-3.5" />
          <span>Academic Faculty References</span>
        </div>

        {/* Carousel arrows */}
        <div className="flex items-center gap-2">
          <button
            onClick={handlePrev}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Previous referee"
            data-cursor="PREV"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            onClick={handleNext}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Next referee"
            data-cursor="NEXT"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Animated Carousel Card */}
      <div className="min-h-[220px] flex items-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 25 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -25 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="w-full grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
          >
            {/* Quote Icon & Reference Note */}
            <div className="md:col-span-8 space-y-4">
              <Quote className="h-8 w-8 text-[#00F0FF] opacity-70" />
              <p className="text-base sm:text-lg text-slate-200 font-sans italic leading-relaxed">
                "Supervising undergraduate coursework, project deliveries, and technical competencies in software development, data systems, and system engineering at SLIIT."
              </p>
              <div>
                <h4 className="text-lg font-bold font-display text-white tracking-tight">
                  {currentRef.name}
                </h4>
                <p className="text-xs sm:text-sm font-mono text-[#00F0FF]">
                  {currentRef.role} • {currentRef.department}
                </p>
                <p className="text-xs text-slate-400 mt-0.5">
                  {currentRef.institution}
                </p>
              </div>
            </div>

            {/* Direct Referee Contact Card */}
            <div className="md:col-span-4 rounded-2xl border border-white/5 bg-white/[0.03] p-5 space-y-3">
              <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block border-b border-white/5 pb-2">
                Official Verification
              </span>
              <div className="space-y-2 text-xs">
                <a
                  href={`mailto:${currentRef.email}`}
                  className="flex items-center gap-2.5 text-slate-300 hover:text-[#00F0FF] transition-colors truncate group"
                >
                  <Mail className="h-3.5 w-3.5 text-[#00F0FF] shrink-0" />
                  <span className="truncate group-hover:underline">{currentRef.email}</span>
                </a>
                <a
                  href={`tel:${currentRef.phone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-2.5 text-slate-300 hover:text-violet-400 transition-colors"
                >
                  <Phone className="h-3.5 w-3.5 text-violet-400 shrink-0" />
                  <span>{currentRef.phone}</span>
                </a>
              </div>
              <div className="pt-2 text-[10px] text-slate-500 font-mono">
                Verified SLIIT Academic Faculty
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Indicator dots */}
      <div className="flex justify-center items-center gap-2 mt-8 pt-4 border-t border-white/5">
        {academicReferences.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              idx === currentIndex
                ? 'w-8 bg-[#00F0FF]'
                : 'w-2 bg-white/20 hover:bg-white/40'
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
};
