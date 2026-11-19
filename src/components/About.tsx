import React from 'react';
import { motion } from 'framer-motion';
import {
  FolderGit2,
  Layers,
  GraduationCap,
  MapPin,
  CheckCircle2,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { personalInfo, factualHighlights } from '../data/portfolioData';
import { staggerContainer, fadeInUp } from '../utils/motion';

const iconMap = {
  FolderGit2,
  Layers,
  GraduationCap,
  MapPin
};

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 md:py-28 relative overflow-hidden">
      {/* Decorative background glow line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />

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
            <Sparkles className="h-3.5 w-3.5" />
            <span>Professional Profile</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white light:text-slate-900">
            About <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400 bg-clip-text text-transparent">Chamara Rusiru</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-400 light:text-slate-600">
            Factual engineering background, undergraduate education, and development focus.
          </p>
        </motion.div>

        {/* Factual Highlights Grid with Staggered Entrance */}
        <motion.div
          variants={staggerContainer(0.1, 0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-16"
        >
          {factualHighlights.map((item, idx) => {
            const Icon = iconMap[item.icon as keyof typeof iconMap] || Layers;
            return (
              <motion.div
                key={idx}
                variants={fadeInUp}
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
                className="group relative rounded-2xl border border-white/10 bg-[#0d1424]/75 light:bg-white light:border-slate-200 p-5 sm:p-6 backdrop-blur-md transition-colors hover:border-cyan-500/40 hover:shadow-[0_10px_30px_rgba(6,182,212,0.12)] overflow-hidden"
              >
                {/* Subtle card glow overlay */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-500/5 rounded-full blur-2xl group-hover:bg-cyan-500/15 transition-colors" />

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 mb-4 group-hover:scale-110 group-hover:bg-cyan-500 group-hover:text-slate-950 transition-all duration-300">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="text-2xl sm:text-3xl font-black text-white light:text-slate-900 mb-1 tracking-tight">
                  {item.value}
                </div>
                <div className="text-xs font-bold text-slate-300 light:text-slate-700">
                  {item.label}
                </div>
                <div className="text-[11px] text-slate-500 light:text-slate-400 mt-1">
                  {item.subtext}
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Detailed Narrative & Focus Areas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Narrative Bio */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 rounded-2xl border border-white/10 bg-[#0d1424]/60 light:bg-white light:border-slate-200 p-6 sm:p-8 backdrop-blur-md space-y-6 shadow-xl shadow-black/10"
          >
            <h3 className="text-xl font-bold text-white light:text-slate-900 flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-500/10 text-cyan-400 font-mono text-xs font-bold border border-cyan-500/20">
                01
              </span>
              Academic Journey & Practical Experience
            </h3>

            <p className="text-sm sm:text-base text-slate-300 light:text-slate-600 leading-relaxed">
              I am currently reading for a <strong className="text-white light:text-slate-900 font-semibold">BSc (Hons) in Information Technology</strong> at the <em>Sri Lanka Institute of Information Technology (SLIIT)</em>. My undergraduate journey is defined by hands-on engineering, building both individual solutions and collaborative team projects.
            </p>

            <p className="text-sm sm:text-base text-slate-300 light:text-slate-600 leading-relaxed">
              Throughout my coursework and personal development, I have gained direct experience across <strong className="text-cyan-400 font-semibold">Full-Stack Web Development</strong> (React.js, Node.js, Express.js, MongoDB), <strong className="text-blue-400 font-semibold">Java Enterprise Systems</strong> (Spring Boot, Spring Security, Servlets, MySQL), and <strong className="text-violet-400 font-semibold">Mobile Application Engineering</strong> (Android with Kotlin, and cross-platform apps with React Native & Expo).
            </p>

            <div className="rounded-xl border border-cyan-500/25 bg-cyan-950/20 p-4 text-xs sm:text-sm text-cyan-200/90 leading-relaxed shadow-sm">
              <strong className="block text-cyan-400 font-semibold mb-1">Internship Objective:</strong>
              Actively seeking a software engineering internship where I can apply my skills in modern web architectures, backend APIs, or mobile apps to build reliable production software while learning alongside experienced senior engineers.
            </div>
          </motion.div>

          {/* Development Focus & Key Interests */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 rounded-2xl border border-white/10 bg-[#0d1424]/60 light:bg-white light:border-slate-200 p-6 sm:p-8 backdrop-blur-md space-y-6 shadow-xl shadow-black/10"
          >
            <h3 className="text-xl font-bold text-white light:text-slate-900 flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-500/10 text-violet-400 font-mono text-xs font-bold border border-violet-500/20">
                02
              </span>
              Technical Focus & Interests
            </h3>

            <p className="text-xs text-slate-400 light:text-slate-500">
              Areas of software engineering where I invest substantial time and project code:
            </p>

            <div className="space-y-2.5">
              {personalInfo.interests.map((interest, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ x: 4, transition: { duration: 0.2 } }}
                  className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.04] light:bg-slate-50 border border-white/5 light:border-slate-200 hover:border-cyan-500/30 transition-colors"
                >
                  <CheckCircle2 className="h-4 w-4 text-cyan-400 shrink-0" />
                  <span className="text-xs sm:text-sm font-medium text-slate-200 light:text-slate-700">
                    {interest}
                  </span>
                </motion.div>
              ))}
            </div>

            <div className="pt-2">
              <a
                href="#skills"
                className="group inline-flex items-center gap-2 text-xs font-bold text-cyan-400 hover:text-cyan-300 transition-colors"
              >
                <span>Explore Technical Skills Matrix</span>
                <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
