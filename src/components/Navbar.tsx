import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Menu, X, ArrowUpRight, Sparkles, Send, Sun, Moon } from 'lucide-react';
import { MagneticButton } from './MagneticButton';

import { ProjectItem } from '../types';

interface NavbarProps {
  onOpenCV: () => void;
  onSelectProject?: (project: ProjectItem) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

const navItems = [
  { name: 'Home',           path: '/' },
  { name: 'About',          path: '/about' },
  { name: 'Skills',         path: '/skills' },
  { name: 'Projects',       path: '/projects' },
  { name: 'Education',      path: '/education' },
  { name: 'Certifications', path: '/certifications' },
  { name: 'Contact',        path: '/contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenCV, theme, onToggleTheme }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  // Top reading progress bar
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);

      // Hide on scroll down, reveal on scroll up
      if (y > 100) {
        if (y > lastScrollY && y - lastScrollY > 12) {
          setVisible(false);
        } else if (lastScrollY - y > 8) {
          setVisible(true);
        }
      } else {
        setVisible(true);
      }
      setLastScrollY(y);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  // Close mobile menu when navigating
  const handleNavClick = (path: string) => {
    setMobileMenuOpen(false);
    navigate(path);
  };

  return (
    <>
      {/* Top Reading Progress Bar (Indigo to Cyan) */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#4F46E5] via-indigo-500 to-[#06B6D4] origin-left z-50 shadow-sm"
        style={{ scaleX }}
      />

      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          visible ? 'translate-y-0' : '-translate-y-full'
        } ${scrolled ? 'py-3' : 'py-5'}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className={`flex items-center justify-between transition-all duration-300 rounded-full px-4 sm:px-5 py-2.5 ${
              scrolled
                ? 'bg-white/90 backdrop-blur-xl border border-slate-200/90 shadow-[0_8px_30px_rgb(0,0,0,0.06)]'
                : 'bg-white/70 backdrop-blur-lg border border-slate-200/60 shadow-[0_4px_20px_rgb(0,0,0,0.03)]'
            }`}
          >
            {/* Logo / Brand */}
            <MagneticButton strength={0.25}>
              <NavLink
                to="/"
                className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-full"
                aria-label="Chamara Rusiru Saumya home"
              >
                <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-[#4F46E5] to-[#06B6D4] text-white font-black text-xs tracking-wider shadow-md shadow-indigo-500/20 group-hover:scale-105 transition-all duration-300">
                  CR
                  <span className="absolute -bottom-0.5 -right-0.5 flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
                  </span>
                </div>
                <div className="hidden sm:block text-left">
                  <span className="block font-bold text-sm tracking-tight text-[#0B1020] group-hover:text-[#4F46E5] transition-colors font-display">
                    Chamara Rusiru
                  </span>
                </div>
              </NavLink>
            </MagneticButton>

            {/* Desktop Navigation Links with Animated layoutId Pill */}
            <nav
              className="hidden lg:flex items-center gap-1 bg-slate-100/80 p-1 rounded-full border border-slate-200/70"
              role="navigation"
              aria-label="Main Navigation"
            >
              {navItems.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.path}
                  end={item.path === '/'}
                  className={({ isActive }) =>
                    `relative px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-tight transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                      isActive
                        ? 'text-[#4F46E5]'
                        : 'text-[#5B6478] hover:text-[#0B1020]'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {isActive && (
                        <motion.div
                          layoutId="activeNavPill"
                          className="absolute inset-0 bg-white rounded-full shadow-sm border border-slate-200/80"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        />
                      )}
                      <span className="relative z-10" aria-current={isActive ? 'page' : undefined}>
                        {item.name}
                      </span>
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            {/* Action Buttons */}
            <div className="flex items-center gap-2 sm:gap-2.5">
              <button
                type="button"
                onClick={onToggleTheme}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-[#0B1020] hover:bg-slate-100 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                aria-pressed={theme === 'dark'}
                title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              >
                {theme === 'dark' ? <Sun className="h-4 w-4" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}
              </button>

              {/* Let's Talk CTA */}
              <MagneticButton strength={0.3}>
                <button
                  onClick={() => handleNavClick('/contact')}
                  className="hidden md:inline-flex items-center gap-1.5 text-xs font-bold font-display rounded-full bg-gradient-to-r from-[#4F46E5] via-indigo-600 to-[#06B6D4] px-5 py-2 text-white hover:opacity-95 transition-all duration-300 shadow-md shadow-indigo-500/25 hover:shadow-indigo-500/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                  data-cursor="CONTACT"
                >
                  <span>Let's Talk</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </MagneticButton>

              {/* Mobile Hamburger Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-[#0B1020] hover:bg-slate-100 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                aria-label="Toggle navigation menu"
                aria-expanded={mobileMenuOpen}
              >
                <AnimatePresence mode="wait">
                  {mobileMenuOpen ? (
                    <motion.span key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.18 }}>
                      <X className="h-4 w-4" />
                    </motion.span>
                  ) : (
                    <motion.span key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.18 }}>
                      <Menu className="h-4 w-4" />
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Slide-in Sheet */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="lg:hidden mx-4 mt-2 rounded-3xl border border-slate-200/90 bg-white/95 backdrop-blur-2xl shadow-xl overflow-hidden p-5"
            >
              <div className="space-y-3">
                <div className="flex flex-col gap-1">
                  {navItems.map((item, idx) => {
                    const isActive = item.path === '/' ? location.pathname === '/' : location.pathname.startsWith(item.path);
                    return (
                      <motion.button
                        key={item.name}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.025 }}
                        onClick={() => handleNavClick(item.path)}
                        className={`flex items-center justify-between px-4 py-2.5 rounded-2xl text-sm font-semibold transition-colors text-left ${
                          isActive
                            ? 'bg-indigo-50 text-[#4F46E5] font-bold'
                            : 'text-[#5B6478] hover:bg-slate-50 hover:text-[#0B1020]'
                        }`}
                      >
                        <span>{item.name}</span>
                        {isActive && (
                          <span className="h-2 w-2 rounded-full bg-[#4F46E5] shadow-sm" />
                        )}
                      </motion.button>
                    );
                  })}
                </div>

                <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
                  <button
                    onClick={() => { setMobileMenuOpen(false); onOpenCV(); }}
                    className="flex items-center justify-center gap-2 w-full py-2.5 rounded-2xl border border-indigo-200 bg-indigo-50/70 text-[#4F46E5] font-bold text-xs"
                  >
                    <Sparkles className="h-4 w-4" />
                    Download / View CV
                  </button>
                  <button
                    onClick={() => handleNavClick('/contact')}
                    className="flex items-center justify-center gap-2 w-full py-2.5 rounded-2xl bg-gradient-to-r from-[#4F46E5] to-[#06B6D4] text-white font-bold text-xs shadow-md shadow-indigo-500/20"
                  >
                    <Send className="h-3.5 w-3.5" />
                    Contact Me Directly
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};
