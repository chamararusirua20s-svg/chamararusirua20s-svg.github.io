import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="border-t border-white/10 bg-[#06080e] light:bg-slate-100 light:border-slate-200 py-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand Info */}
          <div className="text-center md:text-left space-y-1">
            <div className="flex items-center justify-center md:justify-start gap-2">
              <span className="font-extrabold text-base tracking-tight text-white light:text-slate-900">
                {personalInfo.fullName}
              </span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 font-mono">
                SLIIT
              </span>
            </div>
            <p className="text-xs text-slate-400 light:text-slate-600">
              Information Technology Undergraduate • Specializing in IT
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            <motion.a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              whileHover={{ y: -3, scale: 1.05 }}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 hover:text-cyan-400 hover:border-cyan-500/30 hover:shadow-[0_0_12px_rgba(6,182,212,0.25)] transition-colors light:border-slate-300 light:text-slate-700 light:hover:text-cyan-600"
            >
              <Github className="h-4 w-4" />
            </motion.a>
            <motion.a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              whileHover={{ y: -3, scale: 1.05 }}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 hover:text-blue-400 hover:border-blue-500/30 hover:shadow-[0_0_12px_rgba(59,130,246,0.25)] transition-colors light:border-slate-300 light:text-slate-700 light:hover:text-blue-600"
            >
              <Linkedin className="h-4 w-4" />
            </motion.a>
            <motion.a
              href={`mailto:${personalInfo.email}`}
              aria-label="Email address"
              whileHover={{ y: -3, scale: 1.05 }}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 hover:text-violet-400 hover:border-violet-500/30 hover:shadow-[0_0_12px_rgba(139,92,246,0.25)] transition-colors light:border-slate-300 light:text-slate-700 light:hover:text-violet-600"
            >
              <Mail className="h-4 w-4" />
            </motion.a>
          </div>

          {/* Back to top button */}
          <motion.button
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-semibold text-slate-300 hover:text-white hover:bg-white/10 hover:border-cyan-500/40 transition-colors light:border-slate-200 light:text-slate-700 shadow-sm"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5 text-cyan-400" />
          </motion.button>
        </div>

        {/* Copyright notice */}
        <div className="mt-8 pt-6 border-t border-white/5 light:border-slate-200 text-center text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>
            © {new Date().getFullYear()} {personalInfo.displayName}. All rights reserved.
          </span>
          <span className="flex items-center gap-1 text-[11px] font-mono">
            Crafted for Software Engineering & Full-Stack Internships
          </span>
        </div>
      </div>
    </footer>
  );
};
