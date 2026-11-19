import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowDown,
  Github,
  Linkedin,
  Mail,
  FileText,
  MapPin,
  Layers
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

interface HeroProps {
  onOpenCV: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenCV }) => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % personalInfo.roles.length);
    }, 3200);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen pt-28 pb-16 md:pt-36 md:pb-24 flex items-center justify-center overflow-hidden"
    >
      {/* Background Glows and Decorative Gradients */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-gradient-to-tr from-cyan-500/15 via-blue-600/10 to-violet-600/15 blur-[120px] rounded-full pointer-events-none -z-10" />
      <div className="absolute top-1/3 -left-32 w-80 h-80 bg-cyan-500/10 blur-[100px] rounded-full pointer-events-none -z-10" />
      <div className="absolute bottom-10 -right-32 w-80 h-80 bg-violet-600/10 blur-[100px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Text Column */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            {/* Availability Pill */}
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-semibold text-emerald-400 backdrop-blur-md shadow-sm"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span>Available for Internship Opportunities</span>
            </motion.div>

            {/* Main Greeting & Heading */}
            <div className="space-y-2">
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.1, duration: 0.5 }}
                className="text-base sm:text-lg font-mono text-cyan-400 light:text-cyan-600 font-medium"
              >
                Hi, I'm
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-white light:text-slate-900 leading-[1.1]"
              >
                <span className="bg-gradient-to-r from-white via-slate-100 to-slate-300 light:from-slate-900 light:via-slate-800 light:to-slate-700 bg-clip-text text-transparent">
                  {personalInfo.displayName}
                </span>
              </motion.h1>
            </div>

            {/* Dynamic Role Subtitle */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="h-10 sm:h-12 flex items-center justify-center lg:justify-start"
            >
              <div className="flex items-center gap-2 text-lg sm:text-2xl font-bold">
                <span className="text-slate-400 light:text-slate-500">I am a</span>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={roleIndex}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.35 }}
                    className="bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400 bg-clip-text text-transparent underline decoration-cyan-500/40 decoration-2 underline-offset-4"
                  >
                    {personalInfo.roles[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </motion.div>

            {/* Professional Factual Summary */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="text-sm sm:text-base text-slate-300 light:text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed"
            >
              Information Technology undergraduate at <strong className="text-white light:text-slate-900 font-semibold">SLIIT</strong> with practical experience in Full-Stack Web Development, Java backend systems, and Android application development through academic and personal projects. Actively building secure, responsive, user-friendly solutions.
            </motion.p>

            {/* Location & Quick Meta */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.45, duration: 0.5 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs text-slate-400 light:text-slate-500"
            >
              <span className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-cyan-400" />
                {personalInfo.location}
              </span>
              <span className="h-1 w-1 rounded-full bg-slate-600" />
              <span>SLIIT Undergraduate (2023 – Present)</span>
              <span className="h-1 w-1 rounded-full bg-slate-600" />
              <span>7 Verified Projects</span>
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-2"
            >
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-cyan-400 to-blue-500 px-6 py-3 font-bold text-slate-950 transition-all hover:shadow-lg hover:shadow-cyan-500/25 hover:scale-105 active:scale-95"
              >
                <Layers className="h-4 w-4" />
                <span>View My Work</span>
              </a>

              <button
                onClick={onOpenCV}
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 font-semibold text-slate-200 light:border-slate-300 light:bg-slate-100 light:text-slate-800 transition-all hover:bg-white/10 hover:border-cyan-500/40 hover:scale-105 active:scale-95 shadow-sm"
              >
                <FileText className="h-4 w-4 text-cyan-400" />
                <span>Download CV</span>
              </button>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-transparent px-5 py-3 font-medium text-slate-300 hover:text-white hover:bg-white/5 transition-colors"
              >
                <span>Contact Me</span>
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="flex items-center justify-center lg:justify-start gap-4 pt-3"
            >
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs font-medium text-slate-400 hover:text-white transition-colors group"
                aria-label="GitHub profile"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 group-hover:border-cyan-500/50 group-hover:bg-cyan-500/10 group-hover:text-cyan-400 transition-all">
                  <Github className="h-4 w-4" />
                </div>
                <span>GitHub</span>
              </a>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs font-medium text-slate-400 hover:text-white transition-colors group"
                aria-label="LinkedIn profile"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 group-hover:border-blue-500/50 group-hover:bg-blue-500/10 group-hover:text-blue-400 transition-all">
                  <Linkedin className="h-4 w-4" />
                </div>
                <span>LinkedIn</span>
              </a>

              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-2 text-xs font-medium text-slate-400 hover:text-white transition-colors group"
                aria-label="Send email"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 group-hover:border-violet-500/50 group-hover:bg-violet-500/10 group-hover:text-violet-400 transition-all">
                  <Mail className="h-4 w-4" />
                </div>
                <span>Email</span>
              </a>
            </motion.div>
          </div>

          {/* Right Profile Photo & Interactive Graphic Column */}
          <div className="lg:col-span-5 flex justify-center relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7 }}
              className="relative w-72 sm:w-80 md:w-96 aspect-square"
            >
              {/* Outer decorative orbit rings */}
              <div className="absolute inset-0 rounded-full border border-cyan-500/20 animate-spin" style={{ animationDuration: '30s' }} />
              <div className="absolute -inset-4 rounded-full border border-violet-500/20 animate-spin" style={{ animationDuration: '45s', animationDirection: 'reverse' }} />

              {/* Glowing gradient backplate */}
              <div className="absolute inset-3 rounded-3xl bg-gradient-to-tr from-cyan-500 via-blue-600 to-violet-600 p-[2px] shadow-2xl shadow-cyan-500/20 group">
                <div className="w-full h-full rounded-[22px] overflow-hidden bg-[#0c1322] relative flex items-center justify-center">
                  {!imageError ? (
                    <img
                      src="/profile.jpg"
                      alt={personalInfo.fullName}
                      onError={() => setImageError(true)}
                      className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-105"
                    />
                  ) : (
                    /* Fallback Avatar */
                    <div className="flex flex-col items-center justify-center p-8 text-center bg-gradient-to-b from-[#101b33] to-[#090f1d] w-full h-full">
                      <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 font-extrabold text-3xl mb-3">
                        CR
                      </div>
                      <span className="font-bold text-lg text-white">Chamara Rusiru</span>
                      <span className="text-xs text-slate-400 mt-1">Full Stack Developer</span>
                    </div>
                  )}

                  {/* Subtle inner gradient shadow */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#06080e]/80 via-transparent to-transparent pointer-events-none" />

                  {/* Interactive Name Overlay at bottom */}
                  <div className="absolute bottom-4 left-4 right-4 rounded-xl bg-black/60 backdrop-blur-md border border-white/10 p-2.5 text-left">
                    <p className="text-xs font-bold text-white leading-tight">Chamara Rusiru Saumya</p>
                    <p className="text-[10px] text-cyan-300 font-mono">BSc (Hons) in IT • SLIIT</p>
                  </div>
                </div>
              </div>

              {/* Floating Tech Badges */}
              <motion.div
                animate={{ y: [-4, 4, -4] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-3 -right-3 rounded-xl bg-[#0d1629]/90 border border-cyan-500/40 px-3 py-1.5 shadow-lg shadow-cyan-500/10 backdrop-blur-md flex items-center gap-1.5"
              >
                <div className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
                <span className="text-xs font-mono font-semibold text-cyan-300">React & MERN</span>
              </motion.div>

              <motion.div
                animate={{ y: [4, -4, 4] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-2 -left-4 rounded-xl bg-[#0d1629]/90 border border-violet-500/40 px-3 py-1.5 shadow-lg shadow-violet-500/10 backdrop-blur-md flex items-center gap-1.5"
              >
                <div className="h-2 w-2 rounded-full bg-violet-400 animate-pulse" />
                <span className="text-xs font-mono font-semibold text-violet-300">Spring Boot & Kotlin</span>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Scroll down indicator */}
        <div className="hidden md:flex justify-center mt-12">
          <a
            href="#about"
            className="flex flex-col items-center gap-2 text-xs text-slate-500 hover:text-cyan-400 transition-colors"
            aria-label="Scroll to About section"
          >
            <span>Explore Portfolio</span>
            <ArrowDown className="h-4 w-4 animate-bounce text-cyan-400" />
          </a>
        </div>
      </div>
    </section>
  );
};
