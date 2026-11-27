import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ExternalLink,
  Github,
  CheckCircle,
  Award,
  Code2,
  ShoppingCart,
  ShieldCheck,
  MailCheck,
  KeyRound,
  Search,
  CreditCard,
  Truck,
  LayoutDashboard,
  Package,
  ChartBar,
  Users,
  Settings,
  Layers,
  AlertCircle,
  CheckCircle2,
  Sparkles,
  Server,
  Database,
  ArrowRight,
  Monitor,
  ShoppingBag,
  Shirt,
  SlidersHorizontal,
  BrainCircuit,
  ClipboardList,
  UserRound,
  ListTodo,
  UsersRound,
  CalendarDays,
  ChartNoAxesCombined,
  BellRing,
  CircleCheck
} from 'lucide-react';
import { ProjectItem } from '../types';
import { TechBadge } from './TechBrandIcons';
import { ScreenshotGallery } from './ScreenshotGallery';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

const featureIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  ShoppingCart,
  ShieldCheck,
  MailCheck,
  KeyRound,
  Search,
  CreditCard,
  Truck,
  LayoutDashboard,
  Package,
  ChartBar,
  Users,
  Settings,
  ShoppingBag,
  Shirt,
  SlidersHorizontal,
  BrainCircuit,
  ClipboardList,
  UserRound,
  ListTodo,
  UsersRound,
  CalendarDays,
  ChartNoAxesCombined,
  BellRing,
  CircleCheck
};

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (project) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [project]);

  if (!project) return null;

  const isRichCaseStudy = Boolean(project.verifiedFeatures && project.verifiedFeatures.length > 0);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 md:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/85 backdrop-blur-md"
        />

        {/* Modal Dialog Container */}
        <motion.div
          initial={{ scale: 0.96, opacity: 0, y: 25 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.96, opacity: 0, y: 25 }}
          transition={{ type: 'spring', damping: 28, stiffness: 320 }}
          className={`relative z-10 my-4 sm:my-8 w-full rounded-3xl border border-white/10 bg-[#0c1220] text-slate-100 shadow-[0_25px_60px_rgba(0,0,0,0.8)] overflow-hidden max-h-[92vh] flex flex-col ${
            isRichCaseStudy ? 'max-w-5xl' : 'max-w-3xl'
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Top Sticky Header Bar */}
          <div className="sticky top-0 z-30 flex items-center justify-between px-6 py-4 bg-[#0c1220]/95 backdrop-blur-md border-b border-white/10">
            <div className="flex items-center gap-2 overflow-hidden">
              <span className="h-2 w-2 rounded-full bg-[#00F0FF] animate-pulse shrink-0" />
              <span className="text-xs sm:text-sm font-mono font-semibold text-slate-300 truncate">
                {isRichCaseStudy ? 'Comprehensive Case Study' : 'Project Details'}
              </span>
            </div>

            <div className="flex items-center gap-2">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-mono font-medium text-slate-300 hover:text-white hover:bg-white/10 hover:border-[#00F0FF]/40 transition-colors"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                </a>
              )}
              <button
                onClick={onClose}
                className="rounded-xl p-2 text-slate-400 hover:bg-white/10 hover:text-white transition-colors"
                aria-label="Close dialog"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Scrollable Content Area */}
          <div className="overflow-y-auto px-5 sm:px-8 py-6 space-y-8 flex-1">
            {/* HERO BANNER - 16:9 Aspect Ratio with Rounded Corners & Glow */}
            <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-white/10 bg-slate-950 shadow-2xl group">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0c1220] via-transparent to-transparent opacity-80" />

              {/* Badges on hero */}
              <div className="absolute top-4 left-4 flex flex-wrap gap-2 z-10 max-w-[90%]">
                {project.categories && project.categories.length > 0 ? (
                  project.categories.map((cat) => (
                    <span
                      key={cat}
                      className="rounded-full bg-slate-950/90 backdrop-blur-md px-3 py-1 text-xs font-mono font-semibold text-[#00F0FF] border border-[#00F0FF]/35 shadow-lg"
                    >
                      {cat}
                    </span>
                  ))
                ) : (
                  <span className="rounded-full bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-400 border border-cyan-500/20">
                    {project.category}
                  </span>
                )}
                <span className="rounded-full bg-purple-500/20 backdrop-blur-md px-3 py-1 text-xs font-mono font-semibold text-purple-300 border border-purple-500/30">
                  {project.typeBadge}
                </span>
              </div>
            </div>

            {/* Title & Quick Summary */}
            <div className="space-y-3">
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold font-display text-white tracking-tight leading-tight">
                {project.title}
              </h1>
              <p className="text-sm sm:text-base text-cyan-200/90 leading-relaxed font-sans">
                {project.shortDescription}
              </p>
            </div>

            {/* Personal Contribution Box */}
            {project.personalContribution && (
              <div className="rounded-2xl border border-[#00F0FF]/30 bg-gradient-to-br from-[#00F0FF]/10 via-[#0c1220] to-blue-950/20 p-5 sm:p-6 shadow-lg shadow-[#00F0FF]/5">
                <div className="flex items-center gap-2 text-[#00F0FF] font-bold text-base sm:text-lg mb-2.5 font-display">
                  <Award className="h-5 w-5 shrink-0" />
                  <span>Chamara's Direct Contributions:</span>
                </div>
                <p className="text-xs sm:text-sm text-cyan-100/95 leading-relaxed pl-7 font-sans">
                  {project.personalContribution}
                </p>

                {/* Detailed Contribution Breakdown if available */}
                {project.myRoleAndContributions && project.myRoleAndContributions.length > 0 && (
                  <div className="mt-4 pt-4 border-t border-[#00F0FF]/20 pl-7">
                    <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-cyan-300 mb-2.5">
                      Key Development Responsibilities:
                    </h4>
                    <ul className="space-y-2">
                      {project.myRoleAndContributions.map((resp, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-300">
                          <CheckCircle2 className="h-4 w-4 text-[#00F0FF] mt-0.5 shrink-0" />
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {/* Problem Statement & Proposed Solution */}
            {project.problemStatement && project.proposedSolution && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Problem Statement */}
                <div className="rounded-2xl border border-rose-500/25 bg-rose-950/15 p-5 space-y-2.5">
                  <div className="flex items-center gap-2 text-rose-400 font-bold font-display text-sm sm:text-base">
                    <AlertCircle className="h-5 w-5 shrink-0" />
                    <span>Problem Statement</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
                    {project.problemStatement}
                  </p>
                </div>

                {/* Proposed Solution */}
                <div className="rounded-2xl border border-emerald-500/25 bg-emerald-950/15 p-5 space-y-2.5">
                  <div className="flex items-center gap-2 text-emerald-400 font-bold font-display text-sm sm:text-base">
                    <Sparkles className="h-5 w-5 shrink-0" />
                    <span>Proposed Solution</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
                    {project.proposedSolution}
                  </p>
                </div>
              </div>
            )}

            {/* Project Overview */}
            <div className="rounded-2xl border border-white/10 bg-[#090d18] p-5 sm:p-6 space-y-3">
              <h3 className="text-xs sm:text-sm font-mono font-semibold uppercase tracking-wider text-cyan-400 flex items-center gap-2">
                <Monitor className="h-4 w-4" />
                <span>Project Overview & Architecture Summary</span>
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
                {project.fullDescription}
              </p>
            </div>

            {/* Key Features with Modern Lucide Icons (Verified against source code) */}
            {project.verifiedFeatures && project.verifiedFeatures.length > 0 && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-[#00F0FF]" />
                    <h3 className="text-base sm:text-lg font-bold font-display text-white">
                      Verified Key Features & Capabilities
                    </h3>
                  </div>
                  <span className="text-xs font-mono text-cyan-400 bg-[#00F0FF]/10 px-2.5 py-1 rounded-full border border-[#00F0FF]/20">
                    {project.verifiedFeatures.length} Core Modules
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {project.verifiedFeatures.map((feat, idx) => {
                    const IconComponent = featureIconMap[feat.icon] || CheckCircle;
                    return (
                      <div
                        key={idx}
                        className="group flex flex-col p-4 rounded-xl border border-white/10 bg-[#080c18] hover:border-[#00F0FF]/40 hover:bg-[#0c1220] transition-all duration-200"
                      >
                        <div className="flex items-center gap-3 mb-2">
                          <div className="flex items-center justify-center h-8 w-8 rounded-lg bg-[#00F0FF]/10 border border-[#00F0FF]/25 text-[#00F0FF] group-hover:scale-110 transition-transform">
                            <IconComponent className="h-4 w-4" />
                          </div>
                          <h4 className="text-xs sm:text-sm font-bold text-white group-hover:text-[#00F0FF] transition-colors line-clamp-1">
                            {feat.title}
                          </h4>
                        </div>
                        <p className="text-[11px] sm:text-xs text-slate-400 leading-relaxed font-sans">
                          {feat.description}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Standard Key Features (if verifiedFeatures not present) */}
            {(!project.verifiedFeatures || project.verifiedFeatures.length === 0) && (
              <div className="space-y-3">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
                  Key Features & Architectural Highlights
                </h3>
                <ul className="space-y-2">
                  {project.keyFeatures.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                      <CheckCircle className="h-4 w-4 text-emerald-400 mt-0.5 shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Official Technology Stack Badges */}
            <div className="rounded-2xl border border-white/10 bg-[#090d18] p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Code2 className="h-5 w-5 text-[#00F0FF]" />
                  <h3 className="text-sm sm:text-base font-bold font-display text-white">
                    Technologies & Tooling Ecosystem
                  </h3>
                </div>
                <span className="text-xs font-mono text-slate-400">
                  Official brand specifications
                </span>
              </div>

              <div className="flex flex-wrap gap-2 sm:gap-2.5">
                {project.technologies.map((tech) => (
                  <TechBadge key={tech} tech={tech} size="md" showCategory />
                ))}
              </div>
            </div>

            {/* System Architecture */}
            {project.systemArchitecture && project.systemArchitecture.length > 0 && (
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Layers className="h-5 w-5 text-[#00F0FF]" />
                  <h3 className="text-base sm:text-lg font-bold font-display text-white">
                    System Architecture & Data Flow
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {project.systemArchitecture.map((layer, idx) => (
                    <div
                      key={idx}
                      className="flex flex-col rounded-2xl border border-white/10 bg-[#090d18] p-5 space-y-3 hover:border-cyan-500/30 transition-colors"
                    >
                      <div className="flex items-center gap-2 text-cyan-400 font-bold font-mono text-xs sm:text-sm">
                        {idx === 0 ? (
                          <Monitor className="h-4 w-4" />
                        ) : idx === 1 ? (
                          <Server className="h-4 w-4" />
                        ) : (
                          <Database className="h-4 w-4" />
                        )}
                        <span>{layer.title}</span>
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed font-sans">
                        {layer.description}
                      </p>
                      <div className="mt-auto pt-3 border-t border-white/5 flex flex-wrap gap-1.5">
                        {layer.components.map((c, cIdx) => (
                          <span
                            key={cIdx}
                            className="rounded-md bg-white/5 px-2 py-0.5 text-[10px] font-mono text-cyan-200/90 border border-white/5"
                          >
                            {c}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Application Screenshots Gallery with Lightbox */}
            {project.screenshots && project.screenshots.length > 0 && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Monitor className="h-5 w-5 text-[#00F0FF]" />
                    <h3 className="text-base sm:text-lg font-bold font-display text-white">
                      Application Interface & Screenshots
                    </h3>
                  </div>
                  <span className="text-xs font-mono text-slate-400">
                    Click any image for interactive fullscreen lightbox
                  </span>
                </div>

                <ScreenshotGallery screenshots={project.screenshots} />
              </div>
            )}

            {/* Challenges & Solutions */}
            {project.challengesAndSolutions && project.challengesAndSolutions.length > 0 && (
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Award className="h-5 w-5 text-[#00F0FF]" />
                  <h3 className="text-base sm:text-lg font-bold font-display text-white">
                    Key Engineering Challenges & Architectural Solutions
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {project.challengesAndSolutions.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex flex-col rounded-2xl border border-white/10 bg-[#090d18] p-5 space-y-3"
                    >
                      <div className="space-y-1">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-rose-400 font-bold">
                          Challenge #{idx + 1}
                        </span>
                        <p className="text-xs sm:text-sm font-semibold text-white">
                          {item.challenge}
                        </p>
                      </div>

                      <div className="mt-2 pt-2 border-t border-white/10 space-y-1">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-400 font-bold flex items-center gap-1">
                          <CheckCircle2 className="h-3 w-3" />
                          <span>Implemented Solution</span>
                        </span>
                        <p className="text-xs text-slate-300 leading-relaxed font-sans">
                          {item.solution}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Action Links & Footer */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-white/10">
              <div className="flex flex-wrap items-center gap-3">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#00F0FF] px-6 py-3 text-sm font-bold font-display text-slate-950 transition-all hover:bg-cyan-300 hover:shadow-lg hover:shadow-[#00F0FF]/30"
                  >
                    <Github className="h-4 w-4" />
                    <span>View GitHub Repository</span>
                    <ArrowRight className="h-4 w-4 ml-1" />
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-5 py-3 text-sm font-medium text-slate-200 hover:bg-white/5 transition-colors"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>Live Demo</span>
                  </a>
                )}
              </div>

              <button
                onClick={onClose}
                className="inline-flex items-center rounded-xl border border-white/10 px-5 py-3 text-sm font-medium text-slate-400 hover:bg-white/5 hover:text-white transition-colors"
              >
                Close Case Study
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
