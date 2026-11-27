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
      className="relative rounded-3xl border border-[#E2E6EE] bg-white p-6 sm:p-10 overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Background ambient soft glow */}
      <div className="absolute -top-12 -right-12 w-64 h-64 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header bar */}
      <div className="flex items-center justify-between gap-4 mb-8">
        <div className="inline-flex items-center gap-2 rounded-full bg-indigo-50 border border-indigo-100 px-3.5 py-1 text-xs font-semibold text-[#4F46E5]">
          <Award className="h-3.5 w-3.5" />
          <span>Academic Faculty References</span>
        </div>

        {/* Carousel arrows */}
        <div className="flex items-center gap-2">
          <button
            onClick={handlePrev}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E2E6EE] bg-slate-50 text-[#0B1020] hover:bg-indigo-50 hover:text-[#4F46E5] hover:border-indigo-200 transition-colors"
            aria-label="Previous referee"
            data-cursor="PREV"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            onClick={handleNext}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E2E6EE] bg-slate-50 text-[#0B1020] hover:bg-indigo-50 hover:text-[#4F46E5] hover:border-indigo-200 transition-colors"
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
              <Quote className="h-8 w-8 text-[#4F46E5] opacity-70" />
              <p className="text-base sm:text-lg text-[#0B1020] font-sans italic leading-relaxed">
                "Supervising undergraduate coursework, project deliveries, and technical competencies in software development, data systems, and system engineering at SLIIT."
              </p>
              <div>
                <h4 className="text-lg font-bold font-display text-[#0B1020] tracking-tight">
                  {currentRef.name}
                </h4>
                <p className="text-xs sm:text-sm font-mono text-[#4F46E5] font-semibold">
                  {currentRef.role} • {currentRef.department}
                </p>
                <p className="text-xs text-[#5B6478] mt-0.5">
                  {currentRef.institution}
                </p>
              </div>
            </div>

            {/* Direct Referee Contact Card */}
            <div className="md:col-span-4 rounded-2xl border border-[#E2E6EE] bg-slate-50 p-5 space-y-3">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#5B6478] block border-b border-[#E2E6EE] pb-2 font-semibold">
                Official Verification
              </span>
              <div className="space-y-2 text-xs">
                <a
                  href={`mailto:${currentRef.email}`}
                  className="flex items-center gap-2.5 text-[#5B6478] hover:text-[#4F46E5] transition-colors truncate group"
                >
                  <Mail className="h-3.5 w-3.5 text-[#4F46E5] shrink-0" />
                  <span className="truncate group-hover:underline font-mono">{currentRef.email}</span>
                </a>
                <a
                  href={`tel:${currentRef.phone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-2.5 text-[#5B6478] hover:text-[#4F46E5] transition-colors"
                >
                  <Phone className="h-3.5 w-3.5 text-indigo-500 shrink-0" />
                  <span className="font-mono">{currentRef.phone}</span>
                </a>
              </div>
              <div className="pt-2 text-[10px] text-emerald-700 font-semibold font-mono flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                <span>Verified SLIIT Academic Faculty</span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Indicator dots */}
      <div className="flex justify-center items-center gap-2 mt-8 pt-4 border-t border-[#EDF1F7]">
        {academicReferences.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              idx === currentIndex
                ? 'w-8 bg-[#4F46E5]'
                : 'w-2 bg-slate-300 hover:bg-slate-400'
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
};
