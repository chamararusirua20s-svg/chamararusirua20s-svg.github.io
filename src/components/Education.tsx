import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, MapPin, CheckCircle, School } from 'lucide-react';
import { educationHistory } from '../data/portfolioData';

export const Education: React.FC = () => {
  return (
    <section id="education" className="py-20 md:py-28 relative bg-[#080c16]/50 light:bg-slate-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 px-3.5 py-1 text-xs font-semibold text-cyan-400">
            <GraduationCap className="h-3.5 w-3.5" />
            <span>Academic Qualifications</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white light:text-slate-900">
            Education <span className="bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">Timeline</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-400 light:text-slate-600">
            Formal educational background in Information Technology and Software Engineering.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="max-w-3xl mx-auto relative pl-6 sm:pl-8 border-l-2 border-cyan-500/30 space-y-12">
          {educationHistory.map((edu, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15, duration: 0.5 }}
              className="relative group"
            >
              {/* Timeline Marker Dot */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-[#0a0d14] border-2 border-cyan-500 shadow-md shadow-cyan-500/30 group-hover:scale-125 transition-transform">
                <span className="h-2 w-2 rounded-full bg-cyan-400" />
              </div>

              {/* Education Card */}
              <div className="rounded-2xl border border-white/10 bg-[#0d1424]/80 light:bg-white light:border-slate-200 p-6 sm:p-7 backdrop-blur-sm shadow-xl shadow-black/10 transition-all hover:border-cyan-500/30">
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
                  <p className="text-sm font-semibold text-cyan-400/90 mb-2">
                    {edu.field}
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400 light:text-slate-500 mb-5">
                  <span className="flex items-center gap-1 font-medium text-slate-300 light:text-slate-700">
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
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
