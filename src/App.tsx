import React, { useState, useEffect } from 'react';
import { ThemeProvider } from './context/ThemeContext';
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
  const [isCVModalOpen, setIsCVModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [cvExists, setCvExists] = useState(false);

  // Check if CV PDF file exists in public/
  useEffect(() => {
    fetch(personalInfo.cvFileName, { method: 'HEAD' })
      .then((res) => {
        if (res.ok && res.headers.get('content-type')?.includes('pdf')) {
          setCvExists(true);
        } else {
          // If response is index.html (SPA fallback) or 404, file doesn't exist
          setCvExists(false);
        }
      })
      .catch(() => setCvExists(false));
  }, []);

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-[#06080e] text-slate-100 transition-colors duration-300 light:bg-[#f8fafc] light:text-slate-900 bg-grid-pattern relative">
        {/* Navigation */}
        <Navbar onOpenCV={() => setIsCVModalOpen(true)} />

        {/* Main Content Sections */}
        <main>
          <Hero onOpenCV={() => setIsCVModalOpen(true)} />
          <About />
          <Skills />
          <Projects onSelectProject={(project) => setSelectedProject(project)} />
          <Education />
          <Certifications />
          <Contact />
        </main>

        {/* Footer */}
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
