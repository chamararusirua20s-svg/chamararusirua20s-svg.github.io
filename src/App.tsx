import React, { useState, useEffect } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { useLenis } from './hooks/useLenis';
import { Preloader } from './components/Preloader';
import { CustomCursor } from './components/CustomCursor';
import { AmbientGlow } from './components/AmbientGlow';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Education } from './components/Education';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { CVModal } from './components/CVModal';
import { ProjectModal } from './components/ProjectModal';
import { ProjectItem } from './types';
import { personalInfo } from './data/portfolioData';

export const App: React.FC = () => {
  // Initialize Lenis smooth scroll
  useLenis();

  const [isPreloaderDone, setIsPreloaderDone] = useState(false);
  const [isCVModalOpen, setIsCVModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [cvExists, setCvExists] = useState(false);

  // Check if verified CV PDF exists in public/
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

  return (
    <ThemeProvider>
      {/* Intro Preloader Curtain Animation */}
      <Preloader onComplete={() => setIsPreloaderDone(true)} />

      {/* Interactive Custom Spring Cursor */}
      <CustomCursor />

      <div className="min-h-screen bg-[#04060a] text-slate-100 transition-colors duration-300 light:bg-[#f8fafc] light:text-slate-900 bg-grid-pattern relative selection:bg-[#00F0FF]/30 selection:text-[#00F0FF]">
        {/* Soft Ambient Background Lighting */}
        <AmbientGlow />

        {/* Dynamic Sticky Navbar */}
        <Navbar onOpenCV={() => setIsCVModalOpen(true)} />

        {/* Main Editorial Story Sections */}
        <main className={`transition-opacity duration-700 ${isPreloaderDone ? 'opacity-100' : 'opacity-0'}`}>
          <Hero onOpenCV={() => setIsCVModalOpen(true)} />
          <About />
          <Skills />
          <Projects onSelectProject={(project) => setSelectedProject(project)} />
          <Education />
          <Certifications />
          <Contact />
        </main>

        {/* Minimal Footer */}
        <Footer />

        {/* Interactive Modals */}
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
    </ThemeProvider>
  );
};

export default App;
