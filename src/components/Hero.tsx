import React, { useState, useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
  Github,
  Linkedin,
  Mail,
  FileText,
  MapPin,
  Layers,
  Terminal
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { staggerContainer, fadeInUp } from '../utils/motion';

interface HeroProps {
  onOpenCV: () => void;
}

const rotatingRoles = [
  "Full Stack Web Developer",
  "React & MERN Stack Developer",
  "Mobile App Developer (Kotlin & Expo)",
  "Java & Spring Boot Engineer",
  "Software Engineering Undergraduate"
];

export const Hero: React.FC<HeroProps> = ({ onOpenCV }) => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [imageError, setImageError] = useState(false);

  // Typewriter effect state
  useEffect(() => {
    const currentFullText = rotatingRoles[roleIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && displayedText.length < currentFullText.length) {
      timeout = setTimeout(() => {
        setDisplayedText(currentFullText.slice(0, displayedText.length + 1));
      }, 70);
    } else if (!isDeleting && displayedText.length === currentFullText.length) {
      timeout = setTimeout(() => {
        setIsDeleting(true);
      }, 2200);
    } else if (isDeleting && displayedText.length > 0) {
      timeout = setTimeout(() => {
        setDisplayedText(currentFullText.slice(0, displayedText.length - 1));
      }, 35);
    } else if (isDeleting && displayedText.length === 0) {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % rotatingRoles.length);
    }

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, roleIndex]);

  // Subtle 3D Card tilt on mouse move over photo container
  const photoCardRef = useRef<HTMLDivElement>(null);
  const cardX = useMotionValue(0);
  const cardY = useMotionValue(0);
  const springX = useSpring(cardX, { stiffness: 200, damping: 20 });
  const springY = useSpring(cardY, { stiffness: 200, damping: 20 });

  const rotateX = useTransform(springY, [-150, 150], [8, -8]);
  const rotateY = useTransform(springX, [-150, 150], [-8, 8]);

  const handleMouseMovePhoto = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!photoCardRef.current) return;
    const rect = photoCardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    cardX.set(e.clientX - centerX);
    cardY.set(e.clientY - centerY);
  };

  const handleMouseLeavePhoto = () => {
    cardX.set(0);
    cardY.set(0);
  };

  return (
    <section
      id="home"
      className="relative min-h-screen pt-28 pb-16 md:pt-36 md:pb-24 flex items-center justify-center overflow-hidden"
    >
      {/* Background Glow Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-gradient-to-tr from-cyan-500/15 via-blue-600/10 to-violet-600/15 blur-[130px] rounded-full pointer-events-none -z-10" />
      <div className="absolute top-1/3 -left-28 w-96 h-96 bg-cyan-500/10 blur-[120px] rounded-full pointer-events-none -z-10 animate-pulse-subtle" />
      <div className="absolute bottom-12 -right-28 w-96 h-96 bg-violet-600/10 blur-[120px] rounded-full pointer-events-none -z-10 animate-pulse-subtle" style={{ animationDelay: '3s' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <motion.div
          variants={staggerContainer(0.12, 0.1)}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center"
        >
          {/* Left Text Column */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            {/* Availability Pill */}
            <motion.div variants={fadeInUp} className="inline-block">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-semibold text-emerald-400 backdrop-blur-md shadow-[0_0_15px_rgba(16,185,129,0.15)]">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span>Available for Internship Opportunities</span>
              </div>
            </motion.div>

            {/* Greeting & Name with Animated Shimmer */}
            <div className="space-y-2">
              <motion.div variants={fadeInUp} className="flex items-center justify-center lg:justify-start gap-2">
                <Terminal className="h-4 w-4 text-cyan-400 animate-pulse" />
                <span className="text-sm sm:text-base font-mono text-cyan-400 light:text-cyan-600 font-semibold tracking-wider uppercase">
                  Hi, my name is
                </span>
              </motion.div>

              <motion.h1
                variants={fadeInUp}
                className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-white light:text-slate-900 leading-[1.1]"
              >
                <span className="bg-gradient-to-r from-white via-cyan-100 to-slate-200 dark:from-white dark:via-cyan-200 dark:to-slate-300 light:from-slate-900 light:via-cyan-800 light:to-slate-900 bg-clip-text text-transparent">
                  {personalInfo.displayName}
                </span>
              </motion.h1>
            </div>

            {/* Smooth Typewriter Role Display */}
            <motion.div
              variants={fadeInUp}
              className="h-10 sm:h-12 flex items-center justify-center lg:justify-start"
            >
              <div className="flex items-center gap-2 text-lg sm:text-2xl font-bold">
                <span className="text-slate-400 light:text-slate-500">I build as a</span>
                <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400 bg-clip-text text-transparent font-extrabold font-mono">
                  {displayedText}
                </span>
                <span className="w-0.5 h-6 bg-cyan-400 animate-pulse ml-0.5 inline-block align-middle" />
              </div>
            </motion.div>

            {/* Factual Academic Summary */}
            <motion.p
              variants={fadeInUp}
              className="text-sm sm:text-base text-slate-300 light:text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal"
            >
              Information Technology undergraduate at <strong className="text-white light:text-slate-900 font-semibold">SLIIT</strong> with practical experience in Full-Stack Web Development, Java backend systems, and Android application development through academic and personal projects. Skilled in building responsive, secure, and user-centric software.
            </motion.p>

            {/* Metadata Pills */}
            <motion.div
              variants={fadeInUp}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs text-slate-400 light:text-slate-500"
            >
              <span className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-cyan-400" />
                {personalInfo.location}
              </span>
              <span className="h-1 w-1 rounded-full bg-slate-600" />
              <span>SLIIT Undergraduate (2023 – Present)</span>
              <span className="h-1 w-1 rounded-full bg-slate-600" />
              <span className="text-cyan-400 font-medium">7 Verified Projects</span>
            </motion.div>

            {/* Premium CTA Buttons */}
            <motion.div
              variants={fadeInUp}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-2"
            >
              <a
                href="#projects"
                className="group relative inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-cyan-400 to-blue-500 px-6 py-3 font-bold text-slate-950 transition-all duration-300 hover:shadow-[0_0_30px_rgba(6,182,212,0.4)] hover:scale-105 active:scale-95 overflow-hidden"
              >
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                <Layers className="h-4 w-4 relative z-10" />
                <span className="relative z-10">View My Work</span>
              </a>

              <button
                onClick={onOpenCV}
                className="group inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 font-semibold text-slate-200 light:border-slate-300 light:bg-slate-100 light:text-slate-800 transition-all duration-300 hover:bg-white/10 hover:border-cyan-500/50 hover:shadow-[0_0_20px_rgba(6,182,212,0.2)] hover:scale-105 active:scale-95"
              >
                <FileText className="h-4 w-4 text-cyan-400 group-hover:scale-110 transition-transform" />
                <span>Download CV</span>
              </button>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-transparent px-5 py-3 font-medium text-slate-300 hover:text-white hover:bg-white/5 transition-all duration-200 hover:border-white/20"
              >
                <span>Contact Me</span>
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              variants={fadeInUp}
              className="flex items-center justify-center lg:justify-start gap-4 pt-3"
            >
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs font-medium text-slate-400 hover:text-white transition-colors group"
                aria-label="GitHub profile"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 group-hover:border-cyan-500/50 group-hover:bg-cyan-500/10 group-hover:text-cyan-400 group-hover:shadow-[0_0_15px_rgba(6,182,212,0.25)] transition-all">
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
                <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 group-hover:border-blue-500/50 group-hover:bg-blue-500/10 group-hover:text-blue-400 group-hover:shadow-[0_0_15px_rgba(59,130,246,0.25)] transition-all">
                  <Linkedin className="h-4 w-4" />
                </div>
                <span>LinkedIn</span>
              </a>

              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-2 text-xs font-medium text-slate-400 hover:text-white transition-colors group"
                aria-label="Send email"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 group-hover:border-violet-500/50 group-hover:bg-violet-500/10 group-hover:text-violet-400 group-hover:shadow-[0_0_15px_rgba(139,92,246,0.25)] transition-all">
                  <Mail className="h-4 w-4" />
                </div>
                <span>Email</span>
              </a>
            </motion.div>
          </div>

          {/* Right Profile Photo Column with 3D Tilt and Harmonic Float */}
          <div className="lg:col-span-5 flex justify-center relative">
            <motion.div
              ref={photoCardRef}
              onMouseMove={handleMouseMovePhoto}
              onMouseLeave={handleMouseLeavePhoto}
              style={{
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }}
              variants={fadeInUp}
              className="relative w-72 sm:w-80 md:w-96 aspect-square cursor-pointer"
            >
              {/* Outer decorative orbit rings */}
              <div
                className="absolute inset-0 rounded-full border border-cyan-500/20 animate-spin"
                style={{ animationDuration: '32s' }}
              />
              <div
                className="absolute -inset-4 rounded-full border border-violet-500/20 animate-spin"
                style={{ animationDuration: '48s', animationDirection: 'reverse' }}
              />

              {/* Glowing gradient backplate with gentle harmonic bobbing */}
              <motion.div
                animate={{ y: [-5, 5, -5] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="w-full h-full relative"
              >
                <div className="absolute inset-3 rounded-3xl bg-gradient-to-tr from-cyan-500 via-blue-600 to-violet-600 p-[2px] shadow-[0_0_40px_rgba(6,182,212,0.25)]">
                  <div className="w-full h-full rounded-[22px] overflow-hidden bg-[#0c1322] relative flex items-center justify-center">
                    {!imageError ? (
                      <img
                        src="/profile.jpg"
                        alt={personalInfo.fullName}
                        loading="lazy"
                        onError={() => setImageError(true)}
                        className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-105"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center p-8 text-center bg-gradient-to-b from-[#101b33] to-[#090f1d] w-full h-full">
                        <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 font-extrabold text-3xl mb-3">
                          CR
                        </div>
                        <span className="font-bold text-lg text-white">Chamara Rusiru</span>
                        <span className="text-xs text-slate-400 mt-1">Full Stack Developer</span>
                      </div>
                    )}

                    {/* Subtle inner gradient shadow */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#06080e]/85 via-transparent to-transparent pointer-events-none" />

                    {/* Interactive Name Overlay at bottom */}
                    <div className="absolute bottom-4 left-4 right-4 rounded-xl bg-black/65 backdrop-blur-md border border-white/10 p-2.5 text-left shadow-lg">
                      <p className="text-xs font-bold text-white leading-tight">Chamara Rusiru Saumya</p>
                      <p className="text-[10px] text-cyan-300 font-mono">BSc (Hons) in IT • SLIIT Undergraduate</p>
                    </div>
                  </div>
                </div>

                {/* Floating Tech Badges with Harmonic bobbing */}
                <motion.div
                  animate={{ y: [-4, 6, -4] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute -top-3 -right-3 rounded-xl bg-[#0d1629]/90 border border-cyan-500/40 px-3 py-1.5 shadow-[0_4px_20px_rgba(6,182,212,0.2)] backdrop-blur-md flex items-center gap-1.5"
                >
                  <div className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
                  <span className="text-xs font-mono font-semibold text-cyan-300">React & MERN</span>
                </motion.div>

                <motion.div
                  animate={{ y: [6, -4, 6] }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute -bottom-2 -left-4 rounded-xl bg-[#0d1629]/90 border border-violet-500/40 px-3 py-1.5 shadow-[0_4px_20px_rgba(139,92,246,0.2)] backdrop-blur-md flex items-center gap-1.5"
                >
                  <div className="h-2 w-2 rounded-full bg-violet-400 animate-pulse" />
                  <span className="text-xs font-mono font-semibold text-violet-300">Spring Boot & Kotlin</span>
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>

        {/* Small Animated Scroll Indicator */}
        <div className="hidden md:flex justify-center mt-12">
          <a
            href="#about"
            className="group flex flex-col items-center gap-2 text-xs text-slate-500 hover:text-cyan-400 transition-colors focus:outline-none"
            aria-label="Scroll to About section"
          >
            <span className="font-mono text-[11px] tracking-widest uppercase text-slate-500 group-hover:text-cyan-400">Explore</span>
            <div className="w-5 h-8 rounded-full border-2 border-slate-600 group-hover:border-cyan-400 flex justify-center p-1 transition-colors">
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                className="w-1.5 h-1.5 rounded-full bg-cyan-400"
              />
            </div>
          </a>
        </div>
      </div>
    </section>
  );
};
