import React, { useState, useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
  Github,
  Linkedin,
  Mail,
  FileText,
  MapPin,
  Layers,
  Terminal,
  ArrowDown
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { HeroCanvas } from './HeroCanvas';
import { MagneticButton } from './MagneticButton';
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

  // Typewriter effect
  useEffect(() => {
    const currentFullText = rotatingRoles[roleIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && displayedText.length < currentFullText.length) {
      timeout = setTimeout(() => {
        setDisplayedText(currentFullText.slice(0, displayedText.length + 1));
      }, 65);
    } else if (!isDeleting && displayedText.length === currentFullText.length) {
      timeout = setTimeout(() => {
        setIsDeleting(true);
      }, 2300);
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

  // Split-text animation for Chamara Rusiru Saumya
  const nameLetters = "Chamara Rusiru Saumya".split("");

  return (
    <section
      id="home"
      className="relative min-h-screen pt-32 pb-16 md:pt-40 md:pb-24 flex items-center justify-center overflow-hidden"
    >
      {/* Interactive 3D Particle Constellation Canvas */}
      <HeroCanvas />

      {/* Background Glow Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-gradient-to-tr from-[#00F0FF]/15 via-blue-600/10 to-violet-600/15 blur-[140px] rounded-full pointer-events-none -z-10" />
      <div className="absolute top-1/3 -left-28 w-96 h-96 bg-[#00F0FF]/10 blur-[130px] rounded-full pointer-events-none -z-10 animate-pulse-subtle" />
      <div className="absolute bottom-12 -right-28 w-96 h-96 bg-violet-600/10 blur-[130px] rounded-full pointer-events-none -z-10 animate-pulse-subtle" style={{ animationDelay: '3s' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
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
              <div className="inline-flex items-center gap-2.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-semibold text-emerald-400 backdrop-blur-md shadow-[0_0_15px_rgba(16,185,129,0.2)]">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span className="font-mono">OPEN TO INTERNSHIPS (SE / FULL STACK / MOBILE)</span>
              </div>
            </motion.div>

            {/* Terminal Greeting & Split-Text Name Reveal */}
            <div className="space-y-2">
              <motion.div variants={fadeInUp} className="flex items-center justify-center lg:justify-start gap-2">
                <Terminal className="h-4 w-4 text-[#00F0FF] animate-pulse" />
                <span className="text-xs sm:text-sm font-mono text-[#00F0FF] light:text-cyan-700 font-semibold tracking-widest uppercase">
                  Hi, my name is
                </span>
              </motion.div>

              {/* Split-text animated heading */}
              <motion.h1
                variants={fadeInUp}
                className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight font-display text-white light:text-slate-900 leading-[1.08]"
              >
                <span className="inline-block">
                  {nameLetters.map((char, i) => (
                    <motion.span
                      key={i}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.15 + i * 0.025, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      className={`inline-block ${
                        char === ' ' ? 'mr-3' : ''
                      } hover:text-[#00F0FF] transition-colors duration-200`}
                    >
                      {char}
                    </motion.span>
                  ))}
                </span>
              </motion.h1>
            </div>

            {/* Typewriter Rotating Role Display */}
            <motion.div
              variants={fadeInUp}
              className="h-10 sm:h-12 flex items-center justify-center lg:justify-start"
            >
              <div className="flex items-center gap-2 text-lg sm:text-2xl font-bold">
                <span className="text-slate-400 light:text-slate-500">I engineer as a</span>
                <span className="bg-gradient-to-r from-[#00F0FF] via-cyan-300 to-violet-400 bg-clip-text text-transparent font-extrabold font-mono">
                  {displayedText}
                </span>
                <span className="w-0.5 h-6 bg-[#00F0FF] animate-pulse ml-0.5 inline-block align-middle" />
              </div>
            </motion.div>

            {/* Factual Academic Summary */}
            <motion.p
              variants={fadeInUp}
              className="text-sm sm:text-base text-slate-300 light:text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal"
            >
              Information Technology undergraduate at <strong className="text-white light:text-slate-900 font-semibold">SLIIT</strong> with practical experience in Full-Stack Web Development, Java enterprise backend systems, and Android mobile applications. Building scalable, responsive, and secure software solutions.
            </motion.p>

            {/* Metadata Badges */}
            <motion.div
              variants={fadeInUp}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs text-slate-400 light:text-slate-500"
            >
              <span className="flex items-center gap-1.5 font-mono">
                <MapPin className="h-3.5 w-3.5 text-[#00F0FF]" />
                {personalInfo.location}
              </span>
              <span className="h-1 w-1 rounded-full bg-slate-600" />
              <span className="font-mono">SLIIT Undergraduate (2023 – Present)</span>
              <span className="h-1 w-1 rounded-full bg-slate-600" />
              <span className="text-[#00F0FF] font-mono font-medium">7 Production-Ready Projects</span>
            </motion.div>

            {/* Magnetic CTA Buttons */}
            <motion.div
              variants={fadeInUp}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2"
            >
              <MagneticButton strength={0.35}>
                <a
                  href="#projects"
                  className="group relative inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#00F0FF] via-cyan-400 to-blue-500 px-7 py-3.5 font-bold font-display text-slate-950 transition-all duration-300 hover:shadow-[0_0_35px_rgba(0,240,255,0.45)] hover:scale-105 active:scale-95 overflow-hidden"
                  data-cursor="WORK"
                >
                  <Layers className="h-4 w-4 relative z-10" />
                  <span className="relative z-10">Explore My Projects</span>
                </a>
              </MagneticButton>

              <MagneticButton strength={0.3}>
                <button
                  onClick={onOpenCV}
                  className="group inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 font-semibold font-display text-slate-200 light:border-slate-300 light:bg-slate-100 light:text-slate-800 transition-all duration-300 hover:bg-white/10 hover:border-[#00F0FF]/50 hover:shadow-[0_0_20px_rgba(0,240,255,0.25)] hover:scale-105 active:scale-95"
                  data-cursor="CV"
                >
                  <FileText className="h-4 w-4 text-[#00F0FF] group-hover:scale-110 transition-transform" />
                  <span>Download CV</span>
                </button>
              </MagneticButton>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-transparent px-5 py-3.5 font-medium text-slate-300 hover:text-white hover:bg-white/5 transition-all duration-200 hover:border-white/20 text-sm"
              >
                <span>Contact Me</span>
              </a>
            </motion.div>

            {/* Magnetic Social Links */}
            <motion.div
              variants={fadeInUp}
              className="flex items-center justify-center lg:justify-start gap-4 pt-3"
            >
              <MagneticButton strength={0.4}>
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-xs font-mono text-slate-400 hover:text-white transition-colors group"
                  aria-label="GitHub profile"
                  data-cursor="GITHUB"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 group-hover:border-[#00F0FF]/50 group-hover:bg-[#00F0FF]/10 group-hover:text-[#00F0FF] group-hover:shadow-[0_0_15px_rgba(0,240,255,0.3)] transition-all">
                    <Github className="h-4 w-4" />
                  </div>
                  <span>GitHub</span>
                </a>
              </MagneticButton>

              <MagneticButton strength={0.4}>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-xs font-mono text-slate-400 hover:text-white transition-colors group"
                  aria-label="LinkedIn profile"
                  data-cursor="LINKEDIN"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 group-hover:border-blue-500/50 group-hover:bg-blue-500/10 group-hover:text-blue-400 group-hover:shadow-[0_0_15px_rgba(59,130,246,0.3)] transition-all">
                    <Linkedin className="h-4 w-4" />
                  </div>
                  <span>LinkedIn</span>
                </a>
              </MagneticButton>

              <MagneticButton strength={0.4}>
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="flex items-center gap-2 text-xs font-mono text-slate-400 hover:text-white transition-colors group"
                  aria-label="Send email"
                  data-cursor="EMAIL"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 group-hover:border-violet-500/50 group-hover:bg-violet-500/10 group-hover:text-violet-400 group-hover:shadow-[0_0_15px_rgba(139,92,246,0.3)] transition-all">
                    <Mail className="h-4 w-4" />
                  </div>
                  <span>Email</span>
                </a>
              </MagneticButton>
            </motion.div>
          </div>

          {/* Right Profile Photo Column with 3D Tilt */}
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
              data-cursor="RUSIRU"
            >
              {/* Outer decorative orbit rings */}
              <div
                className="absolute inset-0 rounded-full border border-[#00F0FF]/25 animate-spin"
                style={{ animationDuration: '32s' }}
              />
              <div
                className="absolute -inset-4 rounded-full border border-violet-500/25 animate-spin"
                style={{ animationDuration: '48s', animationDirection: 'reverse' }}
              />

              {/* Glowing gradient backplate with gentle harmonic bobbing */}
              <motion.div
                animate={{ y: [-5, 5, -5] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="w-full h-full relative"
              >
                <div className="absolute inset-3 rounded-3xl bg-gradient-to-tr from-[#00F0FF] via-blue-600 to-violet-600 p-[2px] shadow-[0_0_40px_rgba(0,240,255,0.25)]">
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
                        <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-[#00F0FF]/10 border border-[#00F0FF]/30 text-[#00F0FF] font-extrabold text-3xl mb-3">
                          CR
                        </div>
                        <span className="font-bold text-lg text-white font-display">Chamara Rusiru</span>
                        <span className="text-xs text-slate-400 mt-1 font-mono">Full Stack Developer</span>
                      </div>
                    )}

                    {/* Subtle inner gradient shadow */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#04060a]/90 via-transparent to-transparent pointer-events-none" />

                    {/* Interactive Name Overlay at bottom */}
                    <div className="absolute bottom-4 left-4 right-4 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 p-2.5 text-left shadow-lg">
                      <p className="text-xs font-bold text-white leading-tight font-display">Chamara Rusiru Saumya</p>
                      <p className="text-[10px] text-[#00F0FF] font-mono">BSc (Hons) in IT • SLIIT Undergraduate</p>
                    </div>
                  </div>
                </div>

                {/* Floating Tech Badges with Harmonic bobbing */}
                <motion.div
                  animate={{ y: [-4, 6, -4] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute -top-3 -right-3 rounded-xl bg-[#0d1629]/90 border border-[#00F0FF]/40 px-3 py-1.5 shadow-[0_4px_20px_rgba(0,240,255,0.25)] backdrop-blur-md flex items-center gap-1.5"
                >
                  <div className="h-2 w-2 rounded-full bg-[#00F0FF] animate-pulse" />
                  <span className="text-xs font-mono font-semibold text-[#00F0FF]">React & MERN</span>
                </motion.div>

                <motion.div
                  animate={{ y: [6, -4, 6] }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute -bottom-2 -left-4 rounded-xl bg-[#0d1629]/90 border border-violet-500/40 px-3 py-1.5 shadow-[0_4px_20px_rgba(139,92,246,0.25)] backdrop-blur-md flex items-center gap-1.5"
                >
                  <div className="h-2 w-2 rounded-full bg-violet-400 animate-pulse" />
                  <span className="text-xs font-mono font-semibold text-violet-300">Spring Boot & Kotlin</span>
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>

        {/* Animated Scroll Down Indicator */}
        <div className="hidden md:flex justify-center mt-14">
          <a
            href="#about"
            className="group flex flex-col items-center gap-2 text-xs text-slate-500 hover:text-[#00F0FF] transition-colors focus:outline-none"
            aria-label="Scroll to About section"
            data-cursor="SCROLL"
          >
            <span className="font-mono text-[10px] tracking-widest uppercase text-slate-500 group-hover:text-[#00F0FF]">SCROLL DOWN</span>
            <div className="w-5 h-8 rounded-full border-2 border-slate-700 group-hover:border-[#00F0FF] flex justify-center p-1 transition-colors">
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                className="w-1.5 h-1.5 rounded-full bg-[#00F0FF]"
              />
            </div>
            <ArrowDown className="h-3 w-3 text-slate-600 group-hover:text-[#00F0FF] transition-colors" />
          </a>
        </div>
      </div>
    </section>
  );
};
