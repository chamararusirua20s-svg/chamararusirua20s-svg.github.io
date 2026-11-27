import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
  Github,
  Linkedin,
  Mail,
  FileText,
  MapPin,
  Layers,
  Sparkles,
  ArrowDown
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { HeroCanvas } from './HeroCanvas';
import { MagneticButton } from './MagneticButton';
import { staggerContainer, fadeInUp } from '../utils/motion';
import { ProjectItem } from '../types';

interface HeroProps {
  onOpenCV: () => void;
  onSelectProject?: (p: ProjectItem) => void;
}

const rotatingRoles = [
  "Full Stack Web Developer",
  "React & MERN Stack Developer",
  "Mobile App Developer (Kotlin & Expo)",
  "Java & Spring Boot Engineer",
  "Software Engineering Undergraduate"
];

export const Hero: React.FC<HeroProps> = ({ onOpenCV }) => {
  const navigate = useNavigate();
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

  const rotateX = useTransform(springY, [-150, 150], [6, -6]);
  const rotateY = useTransform(springX, [-150, 150], [-6, 6]);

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
      className="relative min-h-[92vh] pt-24 sm:pt-28 md:pt-32 pb-12 md:pb-20 flex items-center justify-center overflow-hidden"
    >
      {/* Interactive Light Particle Constellation Canvas */}
      <HeroCanvas />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <motion.div
          variants={staggerContainer(0.1, 0.05)}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center"
        >
          {/* Left Text Column */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-5">
            {/* Availability Pill */}
            <motion.div variants={fadeInUp} className="inline-block">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/80 px-3.5 py-1.5 text-xs font-semibold text-emerald-800 shadow-sm backdrop-blur-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <span className="font-mono text-[11px] font-bold tracking-wide">
                  OPEN TO INTERNSHIPS (SE / FULL STACK / MOBILE)
                </span>
              </div>
            </motion.div>

            {/* Greeting & Bold Two-Line Name */}
            <div className="space-y-1.5">
              <motion.div variants={fadeInUp} className="flex items-center justify-center lg:justify-start gap-1.5">
                <Sparkles className="h-4 w-4 text-[#4F46E5]" />
                <span className="text-xs sm:text-sm font-mono text-[#4F46E5] font-bold tracking-wider uppercase">
                  Hi, my name is
                </span>
              </motion.div>

              {/* Two-line intentional structure: Chamara Rusiru / Saumya */}
              <motion.h1
                variants={fadeInUp}
                className="font-black tracking-tight font-display text-[#0B1020] leading-[1.08] select-none text-balance"
                style={{ fontSize: 'clamp(2.3rem, 5.8vw, 4.4rem)' }}
              >
                {/* Line 1: Chamara Rusiru */}
                <span className="block">
                  <span className="inline-block whitespace-nowrap mr-3 sm:mr-4">
                    Chamara
                  </span>
                  <span className="inline-block whitespace-nowrap">
                    Rusiru
                  </span>
                </span>

                {/* Line 2: Saumya (accent gradient) */}
                <span className="block mt-1 sm:mt-1.5">
                  <span className="inline-block whitespace-nowrap bg-gradient-to-r from-[#4F46E5] via-indigo-600 to-[#06B6D4] bg-clip-text text-transparent">
                    Saumya
                  </span>
                </span>
              </motion.h1>
            </div>

            {/* Typewriter Rotating Role Display */}
            <motion.div
              variants={fadeInUp}
              className="h-9 sm:h-11 flex items-center justify-center lg:justify-start"
            >
              <div className="flex items-center gap-2 text-base sm:text-xl font-bold">
                <span className="text-[#5B6478]">I engineer as a</span>
                <span className="bg-gradient-to-r from-[#4F46E5] to-[#06B6D4] bg-clip-text text-transparent font-extrabold font-mono">
                  {displayedText}
                </span>
                <span className="w-0.5 h-5 bg-[#4F46E5] animate-pulse ml-0.5 inline-block align-middle" />
              </div>
            </motion.div>

            {/* Factual Academic Summary */}
            <motion.p
              variants={fadeInUp}
              className="text-sm sm:text-base text-[#5B6478] max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal"
            >
              Information Technology undergraduate at <strong className="text-[#0B1020] font-semibold">SLIIT</strong> with practical experience in Full-Stack Web Development, enterprise Java Spring Boot backend architectures, and native Android / React Native applications.
            </motion.p>

            {/* Metadata Badges */}
            <motion.div
              variants={fadeInUp}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4 text-xs text-[#5B6478]"
            >
              <span className="flex items-center gap-1.5 font-mono bg-white px-3 py-1 rounded-full border border-slate-200/90 shadow-sm text-[11px]">
                <MapPin className="h-3.5 w-3.5 text-[#4F46E5]" />
                {personalInfo.location}
              </span>
              <span className="font-mono bg-white px-3 py-1 rounded-full border border-slate-200/90 shadow-sm text-[11px]">
                SLIIT Undergraduate (2023 – Present)
              </span>
              <span className="font-mono font-semibold text-[#4F46E5] bg-indigo-50/80 px-3 py-1 rounded-full border border-indigo-100 shadow-sm text-[11px]">
                7 Production-Ready Projects
              </span>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              variants={fadeInUp}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-2"
            >
              <MagneticButton strength={0.35}>
                <button
                  onClick={() => navigate('/projects')}
                  className="group relative inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#4F46E5] via-indigo-600 to-[#06B6D4] px-7 py-3.5 font-bold font-display text-white transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/30 hover:scale-[1.02] active:scale-[0.98] shadow-md shadow-indigo-500/25"
                  data-cursor="WORK"
                >
                  <Layers className="h-4 w-4" />
                  <span>Explore My Projects</span>
                </button>
              </MagneticButton>

              <MagneticButton strength={0.3}>
                <button
                  onClick={onOpenCV}
                  className="group inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3.5 font-bold font-display text-[#0B1020] transition-all duration-300 hover:border-indigo-300 hover:text-[#4F46E5] hover:shadow-md hover:scale-[1.02] active:scale-[0.98] shadow-sm"
                  data-cursor="CV"
                >
                  <FileText className="h-4 w-4 text-[#4F46E5] group-hover:scale-110 transition-transform" />
                  <span>Download CV</span>
                </button>
              </MagneticButton>

              <button
                onClick={() => navigate('/contact')}
                className="inline-flex items-center gap-1.5 rounded-full px-5 py-3.5 font-bold text-xs text-[#5B6478] hover:text-[#0B1020] hover:bg-slate-100/80 transition-colors"
              >
                <span>Contact Me</span>
              </button>
            </motion.div>

            {/* Social Links */}
            <motion.div
              variants={fadeInUp}
              className="flex items-center justify-center lg:justify-start gap-3 pt-2"
            >
              <MagneticButton strength={0.4}>
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-xs font-mono font-medium text-[#5B6478] hover:text-[#0B1020] transition-colors group"
                  aria-label="GitHub profile"
                  data-cursor="GITHUB"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white shadow-sm group-hover:border-indigo-300 group-hover:text-[#4F46E5] group-hover:shadow-md transition-all">
                    <Github className="h-4 w-4" />
                  </div>
                  <span className="hidden sm:inline">GitHub</span>
                </a>
              </MagneticButton>

              <MagneticButton strength={0.4}>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-xs font-mono font-medium text-[#5B6478] hover:text-[#0B1020] transition-colors group"
                  aria-label="LinkedIn profile"
                  data-cursor="LINKEDIN"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white shadow-sm group-hover:border-cyan-300 group-hover:text-[#06B6D4] group-hover:shadow-md transition-all">
                    <Linkedin className="h-4 w-4" />
                  </div>
                  <span className="hidden sm:inline">LinkedIn</span>
                </a>
              </MagneticButton>

              <MagneticButton strength={0.4}>
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="flex items-center gap-2 text-xs font-mono font-medium text-[#5B6478] hover:text-[#0B1020] transition-colors group"
                  aria-label="Send email"
                  data-cursor="EMAIL"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white shadow-sm group-hover:border-orange-300 group-hover:text-[#F97316] group-hover:shadow-md transition-all">
                    <Mail className="h-4 w-4" />
                  </div>
                  <span className="hidden sm:inline">Email</span>
                </a>
              </MagneticButton>
            </motion.div>
          </div>

          {/* Right Profile Photo Column with 3D Tilt & Organic Mask */}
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
                className="absolute inset-0 rounded-full border border-indigo-200/60 animate-spin pointer-events-none"
                style={{ animationDuration: '36s' }}
              />
              <div
                className="absolute -inset-4 rounded-full border border-cyan-200/60 animate-spin pointer-events-none"
                style={{ animationDuration: '52s', animationDirection: 'reverse' }}
              />

              {/* Photo Card with gentle harmonic bobbing */}
              <motion.div
                animate={{ y: [-4, 4, -4] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="w-full h-full relative"
              >
                <div className="absolute inset-2 rounded-[32px] sm:rounded-[38px] bg-gradient-to-tr from-[#4F46E5] via-indigo-500 to-[#06B6D4] p-[3px] shadow-[0_20px_50px_rgba(79,70,229,0.15)]">
                  <div className="w-full h-full rounded-[29px] sm:rounded-[35px] overflow-hidden bg-white relative flex items-center justify-center shadow-inner">
                    {!imageError ? (
                      <img
                        src="/profile.jpg"
                        alt={personalInfo.fullName}
                        loading="lazy"
                        onError={() => setImageError(true)}
                        className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-105"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center p-8 text-center bg-gradient-to-b from-indigo-50 to-white w-full h-full">
                        <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-indigo-100 text-[#4F46E5] font-extrabold text-2xl mb-3">
                          CR
                        </div>
                        <span className="font-bold text-base text-[#0B1020] font-display">Chamara Rusiru</span>
                        <span className="text-xs text-[#5B6478] mt-0.5 font-mono">Full Stack Developer</span>
                      </div>
                    )}

                    {/* Gradient Overlay at bottom of photo */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-transparent to-transparent pointer-events-none" />

                    {/* Name Card on photo */}
                    <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200 p-3 text-left shadow-lg">
                      <p className="text-xs font-bold text-[#0B1020] leading-tight font-display">
                        Chamara Rusiru Saumya
                      </p>
                      <p className="text-[11px] text-[#4F46E5] font-mono font-medium">
                        BSc (Hons) in IT • SLIIT Undergraduate
                      </p>
                    </div>
                  </div>
                </div>

                {/* Floating Tech Chips */}
                <motion.div
                  animate={{ y: [-4, 6, -4] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute -top-3 -right-3 rounded-2xl bg-white/95 border border-slate-200/90 px-3.5 py-1.5 shadow-lg shadow-indigo-500/10 backdrop-blur-md flex items-center gap-2"
                >
                  <div className="h-2 w-2 rounded-full bg-[#06B6D4] animate-pulse" />
                  <span className="text-xs font-mono font-bold text-[#0B1020]">React & MERN</span>
                </motion.div>

                <motion.div
                  animate={{ y: [6, -4, 6] }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute -bottom-2 -left-3 rounded-2xl bg-white/95 border border-slate-200/90 px-3.5 py-1.5 shadow-lg shadow-indigo-500/10 backdrop-blur-md flex items-center gap-2"
                >
                  <div className="h-2 w-2 rounded-full bg-[#4F46E5] animate-pulse" />
                  <span className="text-xs font-mono font-bold text-[#0B1020]">Spring Boot & Kotlin</span>
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <div className="hidden md:flex justify-center mt-10">
          <button
            onClick={() => navigate('/about')}
            className="group flex flex-col items-center gap-1.5 text-xs text-[#5B6478] hover:text-[#4F46E5] transition-colors focus:outline-none"
            aria-label="Go to About page"
            data-cursor="SCROLL"
          >
            <span className="font-mono text-[10px] tracking-widest uppercase text-[#5B6478] group-hover:text-[#4F46E5]">SCROLL DOWN</span>
            <div className="w-5 h-7 rounded-full border-2 border-slate-300 group-hover:border-[#4F46E5] flex justify-center p-1 transition-colors">
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                className="w-1.5 h-1.5 rounded-full bg-[#4F46E5]"
              />
            </div>
            <ArrowDown className="h-3 w-3 text-slate-400 group-hover:text-[#4F46E5] transition-colors" />
          </button>
        </div>
      </div>
    </section>
  );
};
