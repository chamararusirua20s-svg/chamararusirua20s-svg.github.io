import React, { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import {
  GraduationCap,
  CalendarDays,
  School,
  BookOpen,
  CircleCheck,
  Clock,
  MapPin,
  CheckCircle2
} from 'lucide-react';
import { educationHistory } from '../data/portfolioData';
import { fadeInUp } from '../utils/motion';

export const Education: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  // Animated vertical timeline progress
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 80%', 'end 50%'],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <section id="education" className="py-20 md:py-28 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16 space-y-3"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-indigo-50 border border-indigo-100 px-3.5 py-1 text-xs font-semibold text-[#4F46E5] uppercase tracking-wider font-mono">
            <GraduationCap className="h-3.5 w-3.5" />
            <span>EDUCATION</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight font-display text-[#0B1020]">
            Educational{' '}
            <span className="bg-gradient-to-r from-[#4F46E5] via-indigo-600 to-[#06B6D4] bg-clip-text text-transparent">
              Journey
            </span>
          </h2>

          <p className="text-sm sm:text-base text-[#5B6478] font-sans">
            My academic background and educational milestones.
          </p>
        </motion.div>

        {/* Premium Vertical Timeline Container */}
        <div ref={containerRef} className="max-w-3xl mx-auto relative pl-7 sm:pl-10 space-y-10 sm:space-y-12">
          {/* Static Background Track */}
          <div className="absolute left-[7px] sm:left-[11px] top-6 bottom-6 w-0.5 bg-slate-200" />

          {/* Dynamic Animated Filling Track */}
          <motion.div
            style={{ scaleY }}
            className="absolute left-[7px] sm:left-[11px] top-6 bottom-6 w-0.5 bg-gradient-to-b from-[#4F46E5] via-indigo-500 to-[#06B6D4] origin-top shadow-[0_0_12px_rgba(79,70,229,0.5)]"
          />

          {educationHistory.map((edu, idx) => {
            const isCurrentlyStudying = edu.status.toLowerCase().includes('studying') || edu.status.toLowerCase().includes('reading') || edu.period.includes('Present');

            return (
              <motion.div
                key={idx}
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-60px' }}
                className="relative group"
              >
                {/* Circular Milestone Indicator Dot with Subtle Glow */}
                <div className="absolute -left-[30px] sm:-left-[38px] top-6 flex h-6 w-6 sm:h-7 sm:w-7 items-center justify-center rounded-full bg-white border-2 border-[#4F46E5] shadow-[0_0_14px_rgba(79,70,229,0.4)] group-hover:scale-125 group-hover:border-[#06B6D4] transition-all duration-300 z-10">
                  <span className={`h-2 w-2 rounded-full ${isCurrentlyStudying ? 'bg-[#4F46E5] animate-pulse' : 'bg-emerald-500'}`} />
                </div>

                {/* Individual Rounded Education Card */}
                <motion.div
                  whileHover={{ y: -4, transition: { duration: 0.25 } }}
                  className="rounded-2xl sm:rounded-3xl border border-[#E2E6EE] bg-white p-5 sm:p-7 shadow-card hover:shadow-card-hover hover:border-[#4F46E5]/40 transition-all duration-300"
                >
                  {/* Top Row: Institution Logo + Name, Degree, Period, and Status Badge */}
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-5 mb-4">
                    {/* Institution Logo in Rounded White Container */}
                    <div className="h-16 w-16 sm:h-20 sm:w-20 rounded-2xl bg-white border border-[#E2E6EE] shadow-sm p-2 sm:p-2.5 flex items-center justify-center shrink-0 group-hover:border-indigo-200 transition-colors">
                      {edu.logo ? (
                        <img
                          src={edu.logo}
                          alt={edu.institution}
                          loading="lazy"
                          className="w-full h-full object-contain"
                        />
                      ) : (
                        <School className="h-8 w-8 text-[#4F46E5]" />
                      )}
                    </div>

                    {/* Institution Info & Qualifications */}
                    <div className="flex-1 min-w-0 space-y-1.5">
                      <h3 className="text-lg sm:text-xl font-bold font-display text-[#0B1020] leading-snug group-hover:text-[#4F46E5] transition-colors">
                        {edu.institution}
                      </h3>

                      <p className="text-sm sm:text-base font-semibold text-[#5B6478] flex items-center gap-2">
                        <BookOpen className="h-4 w-4 text-[#4F46E5] shrink-0" />
                        <span>
                          {edu.degree}
                          {edu.field ? ` – ${edu.field}` : ''}
                        </span>
                      </p>

                      {/* Period & Status Badges */}
                      <div className="flex flex-wrap items-center gap-2.5 pt-1">
                        <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-mono text-[#5B6478]">
                          <CalendarDays className="h-4 w-4 text-[#4F46E5]" />
                          <span>{edu.period}</span>
                        </span>

                        <span className="h-1 w-1 rounded-full bg-slate-300 hidden sm:inline-block" />

                        {/* Modern Status Badge */}
                        {isCurrentlyStudying ? (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 border border-indigo-200/80 px-3 py-0.5 text-xs font-semibold text-[#4F46E5]">
                            <Clock className="h-3 w-3 animate-spin-slow" />
                            <span>{edu.shortStatus || 'Currently Studying'}</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-0.5 text-xs font-semibold text-emerald-700">
                            <CircleCheck className="h-3 w-3 text-emerald-600" />
                            <span>{edu.shortStatus || 'Completed'}</span>
                          </span>
                        )}

                        {edu.location && (
                          <span className="inline-flex items-center gap-1 text-xs text-slate-400 font-sans ml-auto hidden md:inline-flex">
                            <MapPin className="h-3 w-3" />
                            <span>{edu.location}</span>
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Academic Highlights & Key Competencies */}
                  {edu.details && edu.details.length > 0 && (
                    <div className="pt-4 border-t border-[#EDF1F7]">
                      <ul className="space-y-2">
                        {edu.details.map((detail, dIdx) => (
                          <li
                            key={dIdx}
                            className="flex items-start gap-2.5 text-xs sm:text-sm text-[#5B6478] leading-relaxed"
                          >
                            <CheckCircle2 className="h-4 w-4 text-emerald-600 mt-0.5 shrink-0" />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
