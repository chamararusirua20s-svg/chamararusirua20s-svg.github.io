import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { Menu, X, Sun, Moon, ArrowUpRight, Sparkles } from 'lucide-react';
import { MagneticButton } from './MagneticButton';

interface NavbarProps {
  onOpenCV: () => void;
}

const navItems = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Education', href: '#education' },
  { name: 'Certifications', href: '#certifications' },
  { name: 'Contact', href: '#contact' }
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenCV }) => {
  const { theme, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  // Slim scroll progress bar at the very top of viewport
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrolled(currentScrollY > 30);

      // Hide on scroll down, show on scroll up
      if (currentScrollY > 120) {
        if (currentScrollY > lastScrollY && currentScrollY - lastScrollY > 10) {
          setVisible(false);
        } else if (lastScrollY - currentScrollY > 10) {
          setVisible(true);
        }
      } else {
        setVisible(true);
      }
      setLastScrollY(currentScrollY);

      // Section spy
      const sections = navItems.map((item) => item.href.substring(1));
      const scrollPosition = currentScrollY + 160;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i]);
        if (section) {
          const top = section.offsetTop;
          if (scrollPosition >= top) {
            setActiveSection(sections[i]);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      const topOffset = 80;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - topOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      {/* Top Reading Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-[#00F0FF] via-blue-500 to-violet-500 origin-left z-50 shadow-[0_0_12px_rgba(0,240,255,0.8)]"
        style={{ scaleX }}
      />

      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          visible ? 'translate-y-0' : '-translate-y-full'
        } ${
          scrolled
            ? 'bg-[#04060a]/85 dark:bg-[#04060a]/85 light:bg-white/85 backdrop-blur-xl border-b border-white/[0.08] light:border-slate-200/80 py-3 shadow-[0_4px_30px_rgba(0,0,0,0.35)]'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo / Brand with Magnetic Attraction */}
          <MagneticButton strength={0.25}>
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, '#home')}
              className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00F0FF] rounded-xl"
              aria-label="Chamara Rusiru Saumya portfolio home"
              data-cursor="CR"
            >
              <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-[#00F0FF] to-violet-600 text-slate-950 font-black text-sm tracking-wider shadow-md shadow-[#00F0FF]/25 group-hover:scale-105 group-hover:shadow-[#00F0FF]/40 transition-all duration-300">
                CR
                <span className="absolute -bottom-1 -right-1 flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                </span>
              </div>
              <div className="hidden sm:block text-left">
                <span className="block font-bold text-sm tracking-tight text-white light:text-slate-900 group-hover:text-[#00F0FF] transition-colors font-display">
                  Chamara Rusiru
                </span>
                <span className="block text-[11px] font-mono text-slate-400 light:text-slate-500">
                  SE Undergraduate • SLIIT
                </span>
              </div>
            </a>
          </MagneticButton>

          {/* Desktop Nav Items with LayoutId Pill */}
          <nav
            className="hidden lg:flex items-center gap-1 bg-white/[0.04] dark:bg-white/[0.04] light:bg-slate-100/80 p-1.5 rounded-full border border-white/[0.08] light:border-slate-200 backdrop-blur-md shadow-inner"
            role="navigation"
            aria-label="Main Navigation"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.href.substring(1);
              return (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00F0FF] ${
                    isActive
                      ? 'text-[#00F0FF] light:text-cyan-700'
                      : 'text-slate-300 light:text-slate-600 hover:text-white light:hover:text-slate-950'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNavPill"
                      className="absolute inset-0 bg-white/10 light:bg-white rounded-full border border-white/10 light:border-slate-200 light:shadow-sm"
                      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{item.name}</span>
                </a>
              );
            })}
          </nav>

          {/* Action Controls */}
          <div className="flex items-center gap-2.5">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle color theme"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 hover:text-white hover:bg-white/10 transition-colors light:border-slate-200 light:bg-slate-100 light:text-slate-700 light:hover:bg-slate-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00F0FF]"
              data-cursor="THEME"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4 text-amber-400" />
              ) : (
                <Moon className="h-4 w-4 text-violet-600" />
              )}
            </button>

            {/* CV Download / Preview Button */}
            <button
              onClick={onOpenCV}
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold rounded-xl border border-[#00F0FF]/30 bg-[#00F0FF]/10 px-3.5 py-2 text-[#00F0FF] hover:bg-[#00F0FF] hover:text-slate-950 transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,240,255,0.4)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00F0FF]"
              data-cursor="CV"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>CV</span>
            </button>

            {/* Let's Talk CTA */}
            <MagneticButton strength={0.3}>
              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, '#contact')}
                className="hidden md:inline-flex items-center gap-1.5 text-xs font-bold font-display rounded-xl bg-gradient-to-r from-[#00F0FF] via-cyan-400 to-blue-500 px-4 py-2 text-slate-950 hover:opacity-95 transition-all duration-300 shadow-[0_0_20px_rgba(0,240,255,0.3)] hover:shadow-[0_0_25px_rgba(0,240,255,0.5)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00F0FF]"
              >
                <span>Let's Talk</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </MagneticButton>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 hover:text-white transition-colors light:border-slate-200 light:bg-slate-100 light:text-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00F0FF]"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="lg:hidden overflow-hidden border-b border-white/10 light:border-slate-200 bg-[#04060a]/95 light:bg-white/95 backdrop-blur-2xl shadow-2xl"
            >
              <div className="p-6 space-y-4">
                <div className="flex flex-col gap-1.5">
                  {navItems.map((item, idx) => {
                    const isActive = activeSection === item.href.substring(1);
                    return (
                      <motion.a
                        key={item.name}
                        href={item.href}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.03 }}
                        onClick={(e) => handleNavClick(e, item.href)}
                        className={`flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                          isActive
                            ? 'bg-[#00F0FF]/15 text-[#00F0FF] light:bg-cyan-50 light:text-cyan-600'
                            : 'text-slate-300 light:text-slate-700 hover:bg-white/5 light:hover:bg-slate-100'
                        }`}
                      >
                        <span>{item.name}</span>
                        {isActive && <span className="h-1.5 w-1.5 rounded-full bg-[#00F0FF]" />}
                      </motion.a>
                    );
                  })}
                </div>

                <div className="pt-4 border-t border-white/10 light:border-slate-200 flex flex-col gap-2.5">
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenCV();
                    }}
                    className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl border border-[#00F0FF]/30 bg-[#00F0FF]/10 text-[#00F0FF] font-semibold text-sm"
                  >
                    <Sparkles className="h-4 w-4" />
                    Download / Request CV
                  </button>
                  <a
                    href="#contact"
                    onClick={(e) => handleNavClick(e, '#contact')}
                    className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-gradient-to-r from-[#00F0FF] to-violet-600 text-slate-950 font-bold text-sm"
                  >
                    Contact Me Directly
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};
