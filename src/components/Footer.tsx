import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, Github, Linkedin, Mail, MapPin, GraduationCap } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { MagneticButton } from './MagneticButton';

const footerNav = [
  { name: 'Home',           path: '/' },
  { name: 'About',          path: '/about' },
  { name: 'Skills',         path: '/skills' },
  { name: 'Projects',       path: '/projects' },
  { name: 'Education',      path: '/education' },
  { name: 'Certifications', path: '/certifications' },
  { name: 'Contact',        path: '/contact' },
];

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="border-t border-slate-200/90 bg-white relative overflow-hidden">
      {/* Decorative top gradient accent line */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#4F46E5]/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start justify-between">
          {/* Brand Info & Short Bio */}
          <div className="md:col-span-6 space-y-3">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-xl bg-gradient-to-tr from-[#4F46E5] to-[#06B6D4] text-white flex items-center justify-center font-black text-xs font-display shadow-sm">
                CR
              </div>
              <div>
                <h3 className="font-extrabold text-base tracking-tight font-display text-[#0B1020]">
                  {personalInfo.fullName}
                </h3>
                <p className="text-xs font-mono text-[#5B6478]">
                  Software Engineering Undergraduate
                </p>
              </div>
            </div>

            <p className="text-xs text-[#5B6478] leading-relaxed max-w-md font-sans">
              Information Technology undergraduate at SLIIT specializing in scalable Full-Stack Web architectures (React, MERN, Spring Boot) and native/cross-platform mobile apps. Available for internship opportunities.
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs text-[#5B6478] pt-1">
              <span className="flex items-center gap-1.5 font-mono text-[11px]">
                <MapPin className="h-3.5 w-3.5 text-[#4F46E5]" />
                {personalInfo.location}
              </span>
              <span className="flex items-center gap-1.5 font-mono text-[11px]">
                <GraduationCap className="h-3.5 w-3.5 text-[#06B6D4]" />
                SLIIT (2023 – Present)
              </span>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="md:col-span-3 space-y-3">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#0B1020] block">
              Navigation
            </span>
            <ul className="space-y-1.5 text-xs font-medium">
              {footerNav.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    className="text-[#5B6478] hover:text-[#4F46E5] transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Socials & Back to Top */}
          <div className="md:col-span-3 space-y-4">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#0B1020] block">
              Connect
            </span>

            <div className="flex items-center gap-2.5">
              <MagneticButton strength={0.35}>
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="flex h-10 w-10 items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 text-[#5B6478] hover:text-[#4F46E5] hover:border-indigo-200 hover:bg-indigo-50 hover:shadow-sm transition-all"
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
                  className="flex h-10 w-10 items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 text-[#5B6478] hover:text-[#06B6D4] hover:border-cyan-200 hover:bg-cyan-50 hover:shadow-sm transition-all"
                  data-cursor="LINKEDIN"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
              </MagneticButton>

              <MagneticButton strength={0.35}>
                <a
                  href={`mailto:${personalInfo.email}`}
                  aria-label="Send email"
                  className="flex h-10 w-10 items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 text-[#5B6478] hover:text-[#F97316] hover:border-orange-200 hover:bg-orange-50 hover:shadow-sm transition-all"
                  data-cursor="EMAIL"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </MagneticButton>
            </div>

            <MagneticButton strength={0.3}>
              <button
                onClick={scrollToTop}
                aria-label="Scroll back to top"
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold font-display text-[#5B6478] hover:text-[#0B1020] hover:bg-white hover:border-slate-300 transition-all shadow-sm"
                data-cursor="TOP"
              >
                <span>Back to top</span>
                <ArrowUp className="h-3.5 w-3.5 text-[#4F46E5]" />
              </button>
            </MagneticButton>
          </div>
        </div>

        {/* Bottom copyright row */}
        <div className="mt-12 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#5B6478]">
          <span>
            © {new Date().getFullYear()} {personalInfo.displayName}. All rights reserved.
          </span>
          <span className="font-mono text-[11px] text-[#5B6478]">
            Crafted for Software Engineering & Full-Stack Opportunities
          </span>
        </div>
      </div>
    </footer>
  );
};
