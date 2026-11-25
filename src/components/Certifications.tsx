import React from 'react';
import { motion } from 'framer-motion';
import { Award, CheckCircle2 } from 'lucide-react';
import { certificationsData } from '../data/portfolioData';
import { ReferencesCarousel } from './ReferencesCarousel';
import { staggerContainer, fadeInUp } from '../utils/motion';

export const Certifications: React.FC = () => {
  return (
    <section id="certifications" className="py-24 md:py-32 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16 space-y-3"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-[#00F0FF]/10 border border-[#00F0FF]/20 px-3.5 py-1 text-xs font-semibold text-[#00F0FF]">
            <Award className="h-3.5 w-3.5" />
            <span>Credentials & Endorsements</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-display tracking-tight text-white light:text-slate-900">
            Certifications & <span className="bg-gradient-to-r from-[#00F0FF] via-cyan-300 to-violet-400 bg-clip-text text-transparent">Faculty Endorsements</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-400 light:text-slate-600 font-sans">
            Professional diplomas, technical course certifications, and verified SLIIT faculty references.
          </p>
        </motion.div>

        {/* Certifications Grid with Staggered Entrance */}
        <motion.div
          variants={staggerContainer(0.1, 0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-20"
        >
          {certificationsData.map((cert, idx) => (
            <motion.div
              key={idx}
              variants={fadeInUp}
              whileHover={{ y: -5, transition: { duration: 0.25 } }}
              className="group relative rounded-3xl border border-white/10 bg-[#0c1220]/85 light:bg-white light:border-slate-200 p-6 sm:p-7 backdrop-blur-md transition-colors hover:border-[#00F0FF]/40 hover:shadow-[0_10px_30px_rgba(0,240,255,0.15)] flex flex-col justify-between overflow-hidden"
              data-cursor="CERT"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#00F0FF]/5 rounded-full blur-2xl group-hover:bg-[#00F0FF]/15 transition-colors" />

              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#00F0FF]/10 text-[#00F0FF] border border-[#00F0FF]/20 group-hover:scale-110 group-hover:bg-[#00F0FF] group-hover:text-slate-950 transition-all duration-300 shadow-sm">
                    <Award className="h-6 w-6" />
                  </div>
                  {cert.date && (
                    <span className="rounded-full bg-white/5 light:bg-slate-100 px-3 py-1 text-xs font-mono text-slate-400 light:text-slate-600 border border-white/5">
                      {cert.date}
                    </span>
                  )}
                </div>

                <h3 className="text-base sm:text-lg font-bold font-display text-white light:text-slate-900 mb-2 leading-snug group-hover:text-[#00F0FF] transition-colors">
                  {cert.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#00F0FF] light:text-cyan-700 font-medium font-mono">
                  {cert.issuer}
                </p>
              </div>

              <div className="mt-6 pt-3.5 border-t border-white/5 light:border-slate-100 flex items-center justify-between text-xs text-slate-400 light:text-slate-500">
                <span className="inline-flex items-center gap-1.5 text-emerald-400 font-medium">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>Verified Credential</span>
                </span>
                <span className="text-[11px] text-slate-500 font-mono">Official Curriculum</span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* References & Testimonials Carousel */}
        <ReferencesCarousel />
      </div>
    </section>
  );
};
