import React, { useState, useMemo, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
  FolderGit2,
  Github,
  Award,
  ArrowRight,
  Info
} from 'lucide-react';
import { projectsData } from '../data/portfolioData';
import { ProjectItem, ProjectCategory } from '../types';
import { staggerContainer, fadeInUp } from '../utils/motion';

interface ProjectsProps {
  onSelectProject: (project: ProjectItem) => void;
}

const categories: { label: string; value: ProjectCategory }[] = [
  { label: 'All Projects', value: 'All' },
  { label: 'Full Stack', value: 'Full Stack' },
  { label: 'Web Applications', value: 'Web' },
  { label: 'Mobile Apps', value: 'Mobile' }
];

// Interactive 3D Tilt & Spotlight Project Card
const ProjectCard: React.FC<{
  project: ProjectItem;
  onSelect: () => void;
}> = ({ project, onSelect }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Spotlight coordinates relative to card
  const spotX = useMotionValue(0);
  const spotY = useMotionValue(0);

  // Tilt springs
  const springX = useSpring(mouseX, { stiffness: 220, damping: 22 });
  const springY = useSpring(mouseY, { stiffness: 220, damping: 22 });

  const rotateX = useTransform(springY, [-180, 180], [6, -6]);
  const rotateY = useTransform(springX, [-180, 180], [-6, 6]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    spotX.set(x);
    spotY.set(y);

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    mouseX.set(x - centerX);
    mouseY.set(y - centerY);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.article
      layout
      variants={fadeInUp}
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
      }}
      className="group relative flex flex-col rounded-2xl border border-white/10 bg-[#0c1322]/85 light:bg-white light:border-slate-200 overflow-hidden backdrop-blur-md transition-colors hover:border-cyan-500/40 hover:shadow-[0_15px_35px_rgba(6,182,212,0.15)]"
    >
      {/* Interactive Radial Spotlight on card surface */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-0"
        style={{
          background: useTransform(
            [spotX, spotY],
            ([x, y]) =>
              `radial-gradient(350px circle at ${x}px ${y}px, rgba(6,182,212,0.12), transparent 80%)`
          ),
        }}
      />

      {/* Visual Image Banner */}
      <div
        onClick={onSelect}
        className="relative aspect-[16/10] overflow-hidden bg-slate-950/70 cursor-pointer border-b border-white/5 light:border-slate-100"
      >
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0c1322] via-transparent to-transparent opacity-80" />

        {/* Category & Badge */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10">
          <span className="rounded-full bg-slate-950/85 backdrop-blur-md px-2.5 py-1 text-[10px] font-semibold text-cyan-300 border border-cyan-500/30">
            {project.category}
          </span>
          <span className="rounded-full bg-slate-950/85 backdrop-blur-md px-2.5 py-1 text-[10px] font-semibold text-purple-300 border border-purple-500/30">
            {project.typeBadge}
          </span>
        </div>

        {/* Quick Expand hover trigger */}
        <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10">
          <span className="inline-flex items-center gap-1 rounded-lg bg-cyan-500 text-slate-950 px-2.5 py-1 text-[11px] font-bold shadow-md shadow-cyan-500/30">
            <span>Inspect</span>
            <ArrowRight className="h-3 w-3" />
          </span>
        </div>
      </div>

      {/* Card Content */}
      <div className="flex flex-col flex-1 p-6 relative z-10">
        {/* Title */}
        <h3
          onClick={onSelect}
          className="text-lg font-bold text-white light:text-slate-900 group-hover:text-cyan-400 transition-colors cursor-pointer mb-2 line-clamp-1"
        >
          {project.title}
        </h3>

        {/* Short description */}
        <p className="text-xs sm:text-sm text-slate-300 light:text-slate-600 line-clamp-3 mb-4 leading-relaxed">
          {project.shortDescription}
        </p>

        {/* Personal Contribution callout */}
        {project.personalContribution && (
          <div className="mb-4 rounded-xl border border-cyan-500/20 bg-cyan-950/20 p-2.5 text-xs text-cyan-200/90 leading-snug">
            <div className="flex items-center gap-1.5 font-semibold text-cyan-400 mb-1">
              <Award className="h-3.5 w-3.5 shrink-0" />
              <span>Key Personal Contribution</span>
            </div>
            <p className="line-clamp-2">{project.personalContribution}</p>
          </div>
        )}

        {/* Technologies Badges */}
        <div className="mt-auto pt-4 border-t border-white/5 light:border-slate-100">
          <div className="flex flex-wrap gap-1.5 mb-5">
            {project.technologies.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="rounded-md bg-white/5 light:bg-slate-100 px-2 py-0.5 text-[10px] font-mono text-slate-300 light:text-slate-700 border border-white/5"
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > 4 && (
              <span className="rounded-md bg-white/5 light:bg-slate-100 px-1.5 py-0.5 text-[10px] font-mono text-cyan-400">
                +{project.technologies.length - 4} more
              </span>
            )}
          </div>

          {/* Actions */}
          <div className="flex items-center justify-between gap-2">
            <button
              onClick={onSelect}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-400 hover:text-cyan-300 transition-colors focus:outline-none"
            >
              <Info className="h-3.5 w-3.5" />
              <span>Details & Architecture</span>
            </button>

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-medium text-slate-300 hover:text-white hover:bg-white/10 hover:border-cyan-500/30 transition-all"
                aria-label={`View ${project.title} on GitHub`}
              >
                <Github className="h-3.5 w-3.5" />
                <span>Code</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
};

export const Projects: React.FC<ProjectsProps> = ({ onSelectProject }) => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return projectsData;
    return projectsData.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="projects" className="py-20 md:py-28 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-12 space-y-3"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 px-3.5 py-1 text-xs font-semibold text-cyan-400">
            <FolderGit2 className="h-3.5 w-3.5" />
            <span>Featured Engineering Work</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white light:text-slate-900">
            Academic & Personal <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400 bg-clip-text text-transparent">Projects</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-400 light:text-slate-600">
            All 7 functional projects spanning full-stack web platforms, Java enterprise systems, and native & cross-platform mobile apps.
          </p>
        </motion.div>

        {/* Filter Tabs with animated layoutId pill */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-14">
          {categories.map((cat) => {
            const count =
              cat.value === 'All'
                ? projectsData.length
                : projectsData.filter((p) => p.category === cat.value).length;
            const isActive = activeCategory === cat.value;

            return (
              <button
                key={cat.value}
                onClick={() => setActiveCategory(cat.value)}
                className={`relative flex items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                  isActive
                    ? 'text-slate-950 font-bold'
                    : 'text-slate-400 light:text-slate-600 hover:text-white light:hover:text-slate-950 bg-[#0d1424] light:bg-white border border-white/10 light:border-slate-200'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeProjectTabPill"
                    className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-cyan-300 to-blue-400 rounded-xl shadow-[0_0_20px_rgba(6,182,212,0.35)]"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{cat.label}</span>
                <span
                  className={`relative z-10 rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                    isActive
                      ? 'bg-slate-950/25 text-slate-950'
                      : 'bg-white/10 light:bg-slate-100 text-slate-400 light:text-slate-600'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Projects Grid with Staggered Entrance */}
        <motion.div
          layout
          variants={staggerContainer(0.08, 0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={() => onSelectProject(project)}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Centralized Editable Notice */}
        <div className="mt-14 rounded-2xl border border-white/10 bg-[#0d1424]/60 p-5 text-center max-w-2xl mx-auto backdrop-blur-md">
          <p className="text-xs text-slate-400">
            💡 All project data, screenshots, and repository links are centralized in <code className="text-cyan-400 font-mono bg-cyan-950/40 px-1.5 py-0.5 rounded">src/data/portfolioData.ts</code>. You can easily add real deployed links, update descriptions, or swap images at any time.
          </p>
        </div>
      </div>
    </section>
  );
};
