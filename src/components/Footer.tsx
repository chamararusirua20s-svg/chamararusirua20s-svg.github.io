import React from 'react';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { MagneticButton } from './MagneticButton';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="border-t border-white/10 bg-[#04060a] light:bg-slate-100 light:border-slate-200 py-14 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand Info */}
          <div className="text-center md:text-left space-y-1">
            <div className="flex items-center justify-center md:justify-start gap-2">
              <span className="font-extrabold text-base tracking-tight font-display text-white light:text-slate-900">
                {personalInfo.fullName}
              </span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-[#00F0FF]/10 text-[#00F0FF] border border-[#00F0FF]/20 font-mono">
                SLIIT
              </span>
            </div>
            <p className="text-xs text-slate-400 light:text-slate-600 font-sans">
              Information Technology Undergraduate • Specializing in IT
            </p>
          </div>

          {/* Magnetic Social Links */}
          <div className="flex items-center gap-3">
            <MagneticButton strength={0.35}>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-slate-300 hover:text-[#00F0FF] hover:border-[#00F0FF]/30 hover:shadow-[0_0_15px_rgba(0,240,255,0.3)] transition-all light:border-slate-300 light:text-slate-700 light:hover:text-cyan-600"
                data-cursor="GITHUB"
              >
                <Github className="h-4 w-4" />
              </a>
            </MagneticButton>

            <MagneticButton strength={0.35}>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-slate-300 hover:text-blue-400 hover:border-blue-500/30 hover:shadow-[0_0_15px_rgba(59,130,246,0.3)] transition-all light:border-slate-300 light:text-slate-700 light:hover:text-blue-600"
                data-cursor="LINKEDIN"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </MagneticButton>

            <MagneticButton strength={0.35}>
              <a
                href={`mailto:${personalInfo.email}`}
                aria-label="Email address"
                className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-slate-300 hover:text-violet-400 hover:border-violet-500/30 hover:shadow-[0_0_15px_rgba(139,92,246,0.3)] transition-all light:border-slate-300 light:text-slate-700 light:hover:text-violet-600"
                data-cursor="EMAIL"
              >
                <Mail className="h-4 w-4" />
              </a>
            </MagneticButton>
          </div>

          {/* Magnetic Back to top button */}
          <MagneticButton strength={0.3}>
            <button
              onClick={scrollToTop}
              aria-label="Scroll back to top"
              className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 text-xs font-semibold font-display text-slate-300 hover:text-white hover:bg-white/10 hover:border-[#00F0FF]/40 transition-colors light:border-slate-200 light:text-slate-700 shadow-sm"
              data-cursor="TOP"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3.5 w-3.5 text-[#00F0FF]" />
            </button>
          </MagneticButton>
        </div>

        {/* Copyright notice */}
        <div className="mt-10 pt-6 border-t border-white/5 light:border-slate-200 text-center text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>
            © {new Date().getFullYear()} {personalInfo.displayName}. All rights reserved.
          </span>
          <span className="font-mono text-[11px] text-slate-500">
            Engineered for Software Engineering & Full-Stack Internships
          </span>
        </div>
      </div>
    </footer>
  );
};
