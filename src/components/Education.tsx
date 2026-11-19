import React, { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { GraduationCap, Calendar, MapPin, CheckCircle, School } from 'lucide-react';
import { educationHistory } from '../data/portfolioData';
import { fadeInUp } from '../utils/motion';

export const Education: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  // Animated timeline progress as section scrolls into view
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
    <section id="education" className="py-20 md:py-28 relative bg-[#080c16]/50 light:bg-slate-50/50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16 space-y-3"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 px-3.5 py-1 text-xs font-semibold text-cyan-400">
            <GraduationCap className="h-3.5 w-3.5" />
            <span>Academic Qualifications</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white light:text-slate-900">
            Education <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400 bg-clip-text text-transparent">Timeline</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-400 light:text-slate-600">
            Formal educational background in Information Technology and Software Engineering.
          </p>
        </motion.div>

        {/* Timeline Container with dynamic animated track */}
        <div ref={containerRef} className="max-w-3xl mx-auto relative pl-6 sm:pl-8 space-y-12">
          {/* Static Background Track */}
          <div className="absolute left-[3px] sm:left-[7px] top-4 bottom-4 w-0.5 bg-white/10 light:bg-slate-200" />

          {/* Dynamic Animated Filling Track */}
          <motion.div
            style={{ scaleY }}
            className="absolute left-[3px] sm:left-[7px] top-4 bottom-4 w-0.5 bg-gradient-to-b from-cyan-400 via-blue-500 to-violet-500 origin-top shadow-[0_0_12px_rgba(6,182,212,0.8)]"
          />

          {educationHistory.map((edu, idx) => (
            <motion.div
              key={idx}
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              className="relative group"
            >
              {/* Timeline Marker Dot */}
              <div className="absolute -left-[30px] sm:-left-[38px] top-2 flex h-7 w-7 items-center justify-center rounded-full bg-[#0a0d14] border-2 border-cyan-500 shadow-[0_0_15px_rgba(6,182,212,0.4)] group-hover:scale-125 group-hover:border-cyan-300 transition-all duration-300 z-10">
                <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
              </div>

              {/* Education Card */}
              <motion.div
                whileHover={{ y: -4, transition: { duration: 0.25 } }}
                className="rounded-2xl border border-white/10 bg-[#0d1424]/85 light:bg-white light:border-slate-200 p-6 sm:p-7 backdrop-blur-md shadow-xl shadow-black/10 transition-colors hover:border-cyan-500/40 hover:shadow-[0_10px_30px_rgba(6,182,212,0.1)]"
              >
                {/* Period & Status Badge */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-400 border border-cyan-500/20 font-mono">
                    <Calendar className="h-3 w-3" />
                    {edu.period}
                  </span>

                  <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-400 border border-emerald-500/20">
                    {edu.status}
                  </span>
                </div>

                {/* Degree & Institution */}
                <h3 className="text-xl font-extrabold text-white light:text-slate-900 mb-1">
                  {edu.degree}
                </h3>
                {edu.field && (
                  <p className="text-sm font-semibold text-cyan-400/90 mb-2 font-mono">
                    {edu.field}
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400 light:text-slate-500 mb-5">
                  <span className="flex items-center gap-1.5 font-medium text-slate-300 light:text-slate-700">
                    <School className="h-3.5 w-3.5 text-cyan-400" />
                    {edu.institution}
                  </span>
                  <span className="h-1 w-1 rounded-full bg-slate-600" />
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3 w-3 text-slate-400" />
                    {edu.location}
                  </span>
                </div>

                {/* Bullets */}
                <ul className="space-y-2 pt-2 border-t border-white/5 light:border-slate-100">
                  {edu.details.map((detail, dIdx) => (
                    <li key={dIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300 light:text-slate-600">
                      <CheckCircle className="h-4 w-4 text-cyan-400 mt-0.5 shrink-0" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
