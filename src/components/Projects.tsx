import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import {
  FolderGit2,
  Github,
  ArrowRight,
  ExternalLink,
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

// Modern Light Project Card
const ProjectCard: React.FC<{
  project: ProjectItem;
  onSelect?: () => void;
}> = ({ project }) => {
  const navigate = useNavigate();
  const [imageFailed, setImageFailed] = useState(false);

  const handleCardClick = () => {
    navigate(`/projects/${project.id}`);
  };

  return (
    <motion.article
      layout
      variants={fadeInUp}
      whileHover={{ y: -6, transition: { duration: 0.25 } }}
      onClick={handleCardClick}
      className="group relative flex flex-col rounded-3xl border border-slate-200/90 bg-white overflow-hidden shadow-sm hover:shadow-card-hover hover:border-indigo-200 transition-all duration-300 cursor-pointer"
      data-cursor="CASE STUDY"
    >
      {/* 16:9 Image Banner with Robust Fallback */}
      <div className="relative aspect-video w-full overflow-hidden bg-slate-100 border-b border-slate-100">
        {!imageFailed ? (
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            onError={() => setImageFailed(true)}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-tr from-indigo-50 via-white to-cyan-50 flex flex-col items-center justify-center p-6 text-center">
            <div className="h-14 w-14 rounded-2xl bg-white shadow-sm border border-slate-200 flex items-center justify-center text-[#4F46E5] font-black text-2xl font-display mb-2">
              {project.title.charAt(0)}
            </div>
            <span className="text-xs font-bold text-[#0B1020] font-display line-clamp-1 max-w-[80%]">
              {project.title}
            </span>
          </div>
        )}

        {/* Category & Type Badges */}
        <div className="absolute top-3.5 left-3.5 flex flex-wrap gap-1.5 z-10 max-w-[85%]">
          {project.categories && project.categories.length > 0 ? (
            project.categories.slice(0, 2).map((cat) => (
              <span
                key={cat}
                className="rounded-full bg-white/95 backdrop-blur-md px-3 py-1 text-[10px] font-mono font-bold text-[#4F46E5] border border-slate-200 shadow-sm"
              >
                {cat}
              </span>
            ))
          ) : (
            <span className="rounded-full bg-white/95 backdrop-blur-md px-3 py-1 text-[10px] font-mono font-bold text-[#4F46E5] border border-slate-200 shadow-sm">
              {project.category}
            </span>
          )}

          {project.typeBadge && (
            <span className="rounded-full bg-white/95 backdrop-blur-md px-3 py-1 text-[10px] font-mono font-medium text-[#5B6478] border border-slate-200 shadow-sm">
              {project.typeBadge}
            </span>
          )}
        </div>

        {/* Hover quick badge */}
        <div className="absolute bottom-3.5 right-3.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#4F46E5] text-white px-3.5 py-1.5 text-[11px] font-bold font-display shadow-md shadow-indigo-500/30">
            <span>Case Study</span>
            <ArrowRight className="h-3 w-3" />
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-col flex-1 p-6 sm:p-7 justify-between space-y-4">
        <div className="space-y-2">
          {/* Unclipped 2-line Title */}
          <h3 className="text-lg sm:text-xl font-bold font-display text-[#0B1020] group-hover:text-[#4F46E5] transition-colors line-clamp-2 leading-snug">
            {project.title}
          </h3>

          {/* 2-line Short Description */}
          <p className="text-xs text-[#5B6478] line-clamp-2 leading-relaxed">
            {project.shortDescription}
          </p>
        </div>

        {/* Tech Chips */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.technologies.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="rounded-md bg-slate-50 px-2 py-0.5 text-[10px] font-mono text-[#5B6478] border border-slate-200"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 4 && (
            <span className="rounded-md bg-indigo-50 px-1.5 py-0.5 text-[10px] font-mono text-[#4F46E5] font-semibold">
              +{project.technologies.length - 4}
            </span>
          )}
        </div>

        {/* Action Row */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-100">
          <Link
            to={`/projects/${project.id}`}
            onClick={(e) => {
              e.stopPropagation();
            }}
            className="inline-flex items-center gap-1.5 text-xs font-bold font-display text-[#4F46E5] hover:text-indigo-700 transition-colors"
          >
            <Info className="h-3.5 w-3.5" />
            <span>Full Case Study</span>
          </Link>

          <div className="flex items-center gap-2">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-mono font-medium text-[#5B6478] hover:text-[#0B1020] hover:bg-white transition-all shadow-sm"
                aria-label={`Live demo for ${project.title}`}
              >
                <ExternalLink className="h-3 w-3" />
                <span>Live</span>
              </a>
            )}

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-mono font-medium text-[#5B6478] hover:text-[#0B1020] hover:bg-white transition-all shadow-sm"
                aria-label={`View ${project.title} on GitHub`}
                data-cursor="CODE"
              >
                <Github className="h-3 w-3" />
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
    <section id="projects" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-12 space-y-3"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-indigo-50 border border-indigo-100 px-3.5 py-1 text-xs font-semibold text-[#4F46E5]">
            <FolderGit2 className="h-3.5 w-3.5" />
            <span>Project Portfolio</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black font-display tracking-tight text-[#0B1020]">
            Selected <span className="bg-gradient-to-r from-[#4F46E5] to-[#06B6D4] bg-clip-text text-transparent">Projects & Systems</span>
          </h1>
          <p className="text-sm sm:text-base text-[#5B6478] font-sans leading-relaxed">
            All 7 functional systems spanning full-stack web platforms, Java enterprise architectures, and native mobile apps. Each with an in-depth case study and repository links.
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-start sm:justify-center gap-2 mb-12">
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
                className={`relative flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold font-display transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                  isActive
                    ? 'bg-[#4F46E5] text-white shadow-md shadow-indigo-500/25'
                    : 'bg-white text-[#5B6478] hover:text-[#0B1020] border border-slate-200 shadow-sm'
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`rounded-full px-1.5 py-0.2 text-[10px] font-mono ${
                    isActive ? 'bg-white/20 text-white' : 'bg-slate-100 text-[#5B6478]'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          variants={staggerContainer(0.08, 0.05)}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7"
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
      </div>
    </section>
  );
};
