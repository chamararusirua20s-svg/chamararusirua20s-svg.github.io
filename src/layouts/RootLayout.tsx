import React, { useState, useEffect, Suspense } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, type Variants, type Transition } from 'framer-motion';
import { useLenis } from '../hooks/useLenis';
import { Preloader } from '../components/Preloader';
import { CustomCursor } from '../components/CustomCursor';
import { AmbientGlow } from '../components/AmbientGlow';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { CVModal } from '../components/CVModal';
import { ProjectModal } from '../components/ProjectModal';
import { ProjectItem } from '../types';
import { personalInfo } from '../data/portfolioData';

const pageTransition: Transition = { duration: 0.38, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] };
const exitTransition: Transition = { duration: 0.24, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] };

const pageVariants: Variants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0, transition: pageTransition },
  exit: { opacity: 0, y: -8, transition: exitTransition },
};

const PageLoader: React.FC = () => (
  <div className="min-h-[70vh] flex items-center justify-center">
    <div className="flex flex-col items-center gap-3">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 0.9, repeat: Infinity, ease: 'linear' }}
        className="w-9 h-9 rounded-full border-3 border-indigo-100 border-t-[#4F46E5]"
      />
      <span className="text-xs font-mono font-medium text-[#5B6478]">Loading page...</span>
    </div>
  </div>
);

export const RootLayout: React.FC = () => {
  useLenis();
  const location = useLocation();

  const [isPreloaderDone, setIsPreloaderDone] = useState(false);
  const [isCVModalOpen, setIsCVModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [cvExists, setCvExists] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>(() =>
    document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
  );

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = nextTheme;
    try {
      window.localStorage.setItem('portfolio-theme', nextTheme);
    } catch {
      // The theme still works for this visit if browser storage is unavailable.
    }
    setTheme(nextTheme);
  };

  useEffect(() => {
    fetch(personalInfo.cvFileName, { method: 'HEAD' })
      .then((res) => {
        if (res.ok && res.headers.get('content-type')?.includes('pdf')) {
          setCvExists(true);
        } else {
          setCvExists(false);
        }
      })
      .catch(() => setCvExists(false));
  }, []);

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-[#F7F8FC] text-[#0B1020] relative selection:bg-indigo-500/20 selection:text-indigo-600 antialiased overflow-x-hidden">
      <Preloader onComplete={() => setIsPreloaderDone(true)} />
      <CustomCursor />
      <AmbientGlow />

      <Navbar
        onOpenCV={() => setIsCVModalOpen(true)}
        onSelectProject={(p) => setSelectedProject(p)}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main className={`transition-opacity duration-500 ${isPreloaderDone ? 'opacity-100' : 'opacity-0'}`}>
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            <Suspense fallback={<PageLoader />}>
              <Outlet context={{ onOpenCV: () => setIsCVModalOpen(true), onSelectProject: setSelectedProject }} />
            </Suspense>
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />

      <CVModal
        isOpen={isCVModalOpen}
        onClose={() => setIsCVModalOpen(false)}
        fileExists={cvExists}
      />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
};
