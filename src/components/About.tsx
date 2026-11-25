import React from 'react';
import { motion } from 'framer-motion';
import {
  FolderGit2,
  Layers,
  GraduationCap,
  MapPin,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { factualHighlights } from '../data/portfolioData';
import { SkillsMarquee } from './SkillsMarquee';
import { staggerContainer, fadeInUp } from '../utils/motion';

const iconMap = {
  FolderGit2,
  Layers,
  GraduationCap,
  MapPin
};

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 md:py-32 relative overflow-hidden">
      {/* Decorative background glow line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-[#00F0FF]/30 to-transparent" />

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
            <Sparkles className="h-3.5 w-3.5" />
            <span>Professional Profile & Journey</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-display tracking-tight text-white light:text-slate-900">
            About <span className="bg-gradient-to-r from-[#00F0FF] via-cyan-300 to-violet-400 bg-clip-text text-transparent">Chamara Rusiru</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-400 light:text-slate-600 font-sans">
            Factual engineering background, undergraduate education, and technical development focus.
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
                className="group relative rounded-2xl border border-white/10 bg-[#0c1220]/80 light:bg-white light:border-slate-200 p-5 sm:p-6 backdrop-blur-md transition-colors hover:border-[#00F0FF]/40 hover:shadow-[0_10px_30px_rgba(0,240,255,0.15)] overflow-hidden"
              >
                {/* Subtle card glow overlay */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-[#00F0FF]/5 rounded-full blur-2xl group-hover:bg-[#00F0FF]/15 transition-colors" />

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#00F0FF]/10 text-[#00F0FF] border border-[#00F0FF]/20 mb-4 group-hover:scale-110 group-hover:bg-[#00F0FF] group-hover:text-slate-950 transition-all duration-300">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="text-2xl sm:text-3xl font-black font-display text-white light:text-slate-900 mb-1 tracking-tight">
                  {item.value}
                </div>
                <div className="text-xs font-bold text-slate-300 light:text-slate-700">
                  {item.label}
                </div>
                <div className="text-[11px] text-slate-500 light:text-slate-400 mt-1 font-mono">
                  {item.subtext}
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Masked Photo Reveal & Detailed Narrative Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-16">
          {/* Masked Photo Reveal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative group"
            data-cursor="RUSIRU"
          >
            <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-slate-900 shadow-2xl aspect-[4/5] max-w-md mx-auto">
              <img
                src="/profile.jpg"
                alt="Chamara Rusiru Saumya"
                loading="lazy"
                className="w-full h-full object-cover object-top filter grayscale contrast-105 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
              />
              {/* Gradient Mask Overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#04060a] via-transparent to-transparent opacity-90" />
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-black/75 backdrop-blur-md border border-white/10">
                <span className="text-[10px] font-mono text-[#00F0FF] tracking-widest uppercase block">
                  CANDIDATE PROFILE
                </span>
                <h4 className="text-sm font-bold font-display text-white">G.H. Chamara Rusiru Saumya</h4>
                <p className="text-xs text-slate-400">SLIIT Specializing in IT (2023 – Present)</p>
              </div>
            </div>
          </motion.div>

          {/* Narrative Story */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 rounded-3xl border border-white/10 bg-[#0c1220]/75 light:bg-white light:border-slate-200 p-6 sm:p-8 md:p-10 backdrop-blur-md space-y-6 shadow-xl shadow-black/15"
          >
            <h3 className="text-2xl font-bold font-display text-white light:text-slate-900 flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#00F0FF]/10 text-[#00F0FF] font-mono text-xs font-bold border border-[#00F0FF]/20">
                01
              </span>
              Academic Foundations & Practical Engineering
            </h3>

            <p className="text-sm sm:text-base text-slate-300 light:text-slate-600 leading-relaxed font-sans">
              I am currently pursuing a <strong className="text-white light:text-slate-900 font-semibold">BSc (Hons) in Information Technology</strong> at the <em>Sri Lanka Institute of Information Technology (SLIIT)</em>. My journey is defined by deep curiosity and rigorous practice in building production-quality web applications, enterprise Java backends, and mobile systems.
            </p>

            <p className="text-sm sm:text-base text-slate-300 light:text-slate-600 leading-relaxed font-sans">
              Through academic modules and team collaborations, I have designed and deployed end-to-end architectures utilizing the <strong className="text-[#00F0FF] font-semibold">MERN Stack</strong>, enterprise <strong className="text-blue-400 font-semibold">Java Spring Boot</strong> with Spring Security and OAuth2, and native Android / React Native apps. My focus is on writing maintainable code, implementing secure authentication, and delivering clean user experiences.
            </p>

            <div className="rounded-2xl border border-[#00F0FF]/25 bg-[#00F0FF]/5 p-5 text-xs sm:text-sm text-cyan-200/90 leading-relaxed shadow-sm">
              <strong className="block text-[#00F0FF] font-semibold mb-1 font-mono uppercase tracking-wider">
                Internship Objective:
              </strong>
              Actively seeking an internship opportunity in Software Engineering, Full Stack Web Development, or Mobile Development where I can contribute to impactful software systems while expanding my professional engineering skills.
            </div>

            <div className="pt-2">
              <a
                href="#skills"
                className="group inline-flex items-center gap-2 text-xs font-bold text-[#00F0FF] hover:text-cyan-300 transition-colors font-display"
              >
                <span>Inspect Technical Stack & Capabilities</span>
                <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Continuous Skills Ticker Ribbon */}
        <div className="pt-4">
          <div className="text-center mb-2">
            <span className="text-[11px] font-mono uppercase tracking-widest text-slate-500">
              Core Technologies & Tooling Ticker
            </span>
          </div>
          <SkillsMarquee />
        </div>
      </div>
    </section>
  );
};
