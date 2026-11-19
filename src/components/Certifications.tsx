import React from 'react';
import { motion } from 'framer-motion';
import { Award, CheckCircle2, UserCheck, Mail, Phone } from 'lucide-react';
import { certificationsData, academicReferences } from '../data/portfolioData';
import { staggerContainer, fadeInUp } from '../utils/motion';

export const Certifications: React.FC = () => {
  return (
    <section id="certifications" className="py-20 md:py-28 relative overflow-hidden">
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
            <Award className="h-3.5 w-3.5" />
            <span>Credentials & Endorsements</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white light:text-slate-900">
            Certifications & <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400 bg-clip-text text-transparent">References</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-400 light:text-slate-600">
            Professional diplomas, technical course certificates, and SLIIT academic referees.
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
              className="group relative rounded-2xl border border-white/10 bg-[#0d1424]/85 light:bg-white light:border-slate-200 p-6 backdrop-blur-md transition-colors hover:border-cyan-500/40 hover:shadow-[0_10px_30px_rgba(6,182,212,0.12)] flex flex-col justify-between overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-2xl group-hover:bg-cyan-500/10 transition-colors" />

              <div>
                <div className="flex items-center justify-between gap-3 mb-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 group-hover:scale-110 group-hover:bg-cyan-500 group-hover:text-slate-950 transition-all duration-300">
                    <Award className="h-5 w-5" />
                  </div>
                  {cert.date && (
                    <span className="rounded-full bg-white/5 light:bg-slate-100 px-3 py-1 text-xs font-mono text-slate-400 light:text-slate-600 border border-white/5">
                      {cert.date}
                    </span>
                  )}
                </div>

                <h3 className="text-base sm:text-lg font-bold text-white light:text-slate-900 mb-2 leading-snug group-hover:text-cyan-300 transition-colors">
                  {cert.title}
                </h3>
                <p className="text-xs sm:text-sm text-cyan-400 light:text-cyan-600 font-medium">
                  {cert.issuer}
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-white/5 light:border-slate-100 flex items-center justify-between text-xs text-slate-400 light:text-slate-500">
                <span className="inline-flex items-center gap-1.5 text-emerald-400 font-medium">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>Verified Credential</span>
                </span>
                <span className="text-[11px] text-slate-500 font-mono">Official Curriculum</span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Academic References Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl border border-white/10 bg-[#0c1220]/90 light:bg-slate-50 light:border-slate-200 p-6 sm:p-10 backdrop-blur-md shadow-xl"
        >
          <div className="max-w-2xl mb-8">
            <div className="inline-flex items-center gap-2 rounded-full bg-violet-500/10 border border-violet-500/20 px-3 py-1 text-xs font-semibold text-violet-400 mb-2">
              <UserCheck className="h-3.5 w-3.5" />
              <span>Academic References</span>
            </div>
            <h3 className="text-2xl font-bold text-white light:text-slate-900">
              Academic Referees (SLIIT Faculty)
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 light:text-slate-600 mt-1">
              Senior faculty members at the Sri Lanka Institute of Information Technology who supervise academic performance and coursework.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {academicReferences.map((ref, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -4, transition: { duration: 0.25 } }}
                className="rounded-2xl border border-white/5 bg-white/[0.03] light:bg-white light:border-slate-200 p-5 flex flex-col justify-between hover:border-violet-500/40 hover:shadow-[0_8px_25px_rgba(139,92,246,0.12)] transition-all"
              >
                <div>
                  <h4 className="text-base font-bold text-white light:text-slate-900 mb-0.5">
                    {ref.name}
                  </h4>
                  <p className="text-xs font-semibold text-cyan-400 light:text-cyan-600 mb-1">
                    {ref.role}
                  </p>
                  <p className="text-[11px] text-slate-400 light:text-slate-500 mb-4 leading-relaxed">
                    {ref.department},<br />
                    {ref.institution}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/5 light:border-slate-100 space-y-1.5 text-xs">
                  <a
                    href={`mailto:${ref.email}`}
                    className="flex items-center gap-2 text-slate-300 light:text-slate-700 hover:text-cyan-400 transition-colors"
                  >
                    <Mail className="h-3.5 w-3.5 text-cyan-400 shrink-0" />
                    <span className="truncate">{ref.email}</span>
                  </a>
                  <a
                    href={`tel:${ref.phone.replace(/\s+/g, '')}`}
                    className="flex items-center gap-2 text-slate-300 light:text-slate-700 hover:text-violet-400 transition-colors"
                  >
                    <Phone className="h-3.5 w-3.5 text-violet-400 shrink-0" />
                    <span>{ref.phone}</span>
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
