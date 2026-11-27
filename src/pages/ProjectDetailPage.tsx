import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Github,
  CheckCircle2,
  Layers,
  AlertCircle,
  Sparkles,
  Server,
  Database,
  Monitor,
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
  CircleCheck,
  Award
} from 'lucide-react';
import { projectsData } from '../data/portfolioData';
import { TechBadge } from '../components/TechBrandIcons';
import { ScreenshotGallery } from '../components/ScreenshotGallery';
import { fadeInUp, staggerContainer } from '../utils/motion';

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

export const ProjectDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [imageError, setImageError] = useState(false);

  const projectIndex = projectsData.findIndex((p) => p.id === slug);
  const project = projectIndex !== -1 ? projectsData[projectIndex] : null;

  const prevProject = projectIndex > 0 ? projectsData[projectIndex - 1] : null;
  const nextProject = projectIndex !== -1 && projectIndex < projectsData.length - 1 ? projectsData[projectIndex + 1] : null;

  useEffect(() => {
    if (project) {
      document.title = `${project.title} – Case Study | Chamara Rusiru Saumya`;
    } else {
      document.title = 'Project Not Found – Chamara Rusiru Saumya';
    }
  }, [project]);

  if (!project) {
    return (
      <section className="min-h-[75vh] pt-32 pb-20 px-4 flex items-center justify-center">
        <div className="text-center space-y-4 max-w-md bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
          <div className="h-14 w-14 mx-auto rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-500">
            <AlertCircle className="h-7 w-7" />
          </div>
          <h1 className="text-2xl font-bold font-display text-[#0B1020]">
            Project Not Found
          </h1>
          <p className="text-xs text-[#5B6478]">
            The requested project case study "{slug}" does not exist in the catalog.
          </p>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#4F46E5] to-[#06B6D4] px-6 py-3 font-bold text-white text-xs shadow-md hover:opacity-95"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to All Projects</span>
          </Link>
        </div>
      </section>
    );
  }

  const isRichCaseStudy = Boolean(project.verifiedFeatures && project.verifiedFeatures.length > 0);

  return (
    <article className="min-h-screen pt-24 sm:pt-28 pb-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      {/* Top Breadcrumb Navigation */}
      <motion.div
        variants={fadeInUp}
        initial="hidden"
        animate="visible"
        className="flex flex-wrap items-center justify-between gap-4 mb-8 pt-3 border-b border-slate-200 pb-4"
      >
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-[#5B6478] hover:text-[#4F46E5] transition-colors group"
        >
          <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform text-[#4F46E5]" />
          <span>Back to Projects</span>
        </Link>

        {/* Breadcrumb path */}
        <div className="hidden sm:flex items-center gap-2 text-xs font-mono text-[#5B6478]">
          <Link to="/" className="hover:text-[#0B1020] transition-colors">Home</Link>
          <span>/</span>
          <Link to="/projects" className="hover:text-[#0B1020] transition-colors">Projects</Link>
          <span>/</span>
          <span className="text-[#4F46E5] font-bold truncate max-w-[220px]">{project.title}</span>
        </div>
      </motion.div>

      {/* Hero Showcase Banner in 16:9 */}
      <motion.div
        variants={fadeInUp}
        initial="hidden"
        animate="visible"
        className="relative rounded-3xl overflow-hidden border border-slate-200 shadow-card mb-8 group bg-slate-100 aspect-video max-h-[520px] w-full"
      >
        {!imageError ? (
          <img
            src={project.image}
            alt={project.title}
            onError={() => setImageError(true)}
            className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.01]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-tr from-indigo-50 via-white to-cyan-50 p-8 text-center">
            <Layers className="h-16 w-16 text-[#4F46E5]/40 mb-3" />
            <h3 className="text-xl font-bold font-display text-[#0B1020]">{project.title}</h3>
          </div>
        )}

        {/* Subtle overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent pointer-events-none" />

        {/* Floating Badges */}
        <div className="absolute top-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
          <div className="flex flex-wrap gap-2">
            <span className="rounded-full bg-white/95 backdrop-blur-md px-3.5 py-1 text-xs font-mono font-bold text-[#4F46E5] border border-slate-200 shadow-md">
              {project.category}
            </span>
            {project.typeBadge && (
              <span className="rounded-full bg-white/95 backdrop-blur-md px-3.5 py-1 text-xs font-mono font-medium text-[#5B6478] border border-slate-200 shadow-md">
                {project.typeBadge}
              </span>
            )}
          </div>
          {project.featured && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/90 text-white backdrop-blur-md px-3.5 py-1 text-xs font-semibold shadow-md">
              <Award className="h-3.5 w-3.5 text-white" />
              <span>Featured Project</span>
            </span>
          )}
        </div>

        {/* Floating Title on Hero */}
        <div className="absolute bottom-6 left-6 right-6 pointer-events-none">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold font-display text-white tracking-tight drop-shadow-md">
            {project.title}
          </h1>
          <p className="text-xs sm:text-sm text-slate-200 font-sans mt-1 line-clamp-2 max-w-3xl">
            {project.shortDescription}
          </p>
        </div>
      </motion.div>

      {/* Action Bar (Code, Live Demo, Contact) */}
      <motion.div
        variants={fadeInUp}
        initial="hidden"
        animate="visible"
        className="flex flex-wrap items-center gap-3 mb-10 p-4 rounded-3xl border border-slate-200/90 bg-white shadow-sm"
      >
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-2xl bg-slate-50 hover:bg-slate-100 text-[#0B1020] px-5 py-2.5 text-xs font-bold font-display border border-slate-200 transition-colors shadow-sm"
          >
            <Github className="h-4 w-4" />
            <span>GitHub Repository</span>
            <ExternalLink className="h-3.5 w-3.5 opacity-60" />
          </a>
        )}

        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#4F46E5] via-indigo-600 to-[#06B6D4] text-white px-5 py-2.5 text-xs font-bold font-display shadow-md shadow-indigo-500/20 hover:opacity-95 transition-opacity"
          >
            <span>Live Demonstration</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        )}

        <button
          onClick={() => navigate('/contact')}
          className="inline-flex items-center gap-2 rounded-2xl border border-indigo-200 bg-indigo-50/70 text-[#4F46E5] hover:bg-[#4F46E5] hover:text-white px-5 py-2.5 text-xs font-bold transition-all ml-auto"
        >
          <span>Inquire About This Project</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </motion.div>

      {/* Main Narrative & Details */}
      <motion.div
        variants={staggerContainer(0.08, 0.05)}
        initial="hidden"
        animate="visible"
        className="space-y-10"
      >
        {/* Chamara's Key Contribution Banner */}
        {project.personalContribution && (
          <motion.section
            variants={fadeInUp}
            className="rounded-3xl border border-indigo-200/90 bg-gradient-to-br from-indigo-50/80 via-white to-cyan-50/60 p-7 sm:p-9 shadow-sm relative overflow-hidden"
          >
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#4F46E5] text-white shadow-md shadow-indigo-500/25">
                <Sparkles className="h-5 w-5" />
              </div>
              <div className="space-y-2">
                <span className="text-[11px] font-mono font-bold tracking-widest text-[#4F46E5] uppercase block">
                  Author Contribution & Scope
                </span>
                <h2 className="text-xl font-bold font-display text-[#0B1020]">
                  Chamara's Key Responsibilities
                </h2>
                <p className="text-sm text-[#5B6478] leading-relaxed font-sans">
                  {project.personalContribution}
                </p>

                {project.myRoleAndContributions && project.myRoleAndContributions.length > 0 && (
                  <ul className="mt-4 space-y-2.5 pt-3 border-t border-slate-200/80">
                    {project.myRoleAndContributions.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-xs text-[#0B1020]">
                        <CheckCircle2 className="h-4 w-4 text-[#4F46E5] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </motion.section>
        )}

        {/* Project Overview */}
        <motion.section variants={fadeInUp} className="space-y-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-[#4F46E5] font-bold tracking-wider uppercase">01 / OVERVIEW</span>
          </div>
          <h2 className="text-2xl font-bold font-display text-[#0B1020]">
            Project Overview & Scope
          </h2>
          <div className="rounded-3xl border border-slate-200/90 bg-white p-7 sm:p-8 shadow-sm text-sm sm:text-base text-[#5B6478] leading-relaxed space-y-4 font-sans">
            <p>{project.fullDescription}</p>
          </div>
        </motion.section>

        {/* Problem Statement & Proposed Solution */}
        {(project.problemStatement || project.proposedSolution) && (
          <motion.section variants={fadeInUp} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {project.problemStatement && (
              <div className="rounded-3xl border border-amber-200 bg-amber-50/60 p-7 space-y-3">
                <span className="text-xs font-mono font-bold text-amber-700 tracking-wider uppercase block">
                  The Problem
                </span>
                <h3 className="text-lg font-bold font-display text-[#0B1020]">
                  Problem Statement
                </h3>
                <p className="text-xs sm:text-sm text-[#5B6478] leading-relaxed">
                  {project.problemStatement}
                </p>
              </div>
            )}

            {project.proposedSolution && (
              <div className="rounded-3xl border border-emerald-200 bg-emerald-50/60 p-7 space-y-3">
                <span className="text-xs font-mono font-bold text-emerald-700 tracking-wider uppercase block">
                  The Solution
                </span>
                <h3 className="text-lg font-bold font-display text-[#0B1020]">
                  Proposed Solution
                </h3>
                <p className="text-xs sm:text-sm text-[#5B6478] leading-relaxed">
                  {project.proposedSolution}
                </p>
              </div>
            )}
          </motion.section>
        )}

        {/* Verified Key Features Grid */}
        {isRichCaseStudy && project.verifiedFeatures && (
          <motion.section variants={fadeInUp} className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-[#4F46E5] font-bold tracking-wider uppercase">02 / CAPABILITIES</span>
            </div>
            <h2 className="text-2xl font-bold font-display text-[#0B1020]">
              Key Verified Features
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {project.verifiedFeatures.map((feat, i) => {
                const IconComponent = featureIconMap[feat.icon] || CheckCircle2;
                return (
                  <div
                    key={i}
                    className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-sm hover:shadow-card hover:border-indigo-200 transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-indigo-50 text-[#4F46E5] border border-indigo-100 mb-3">
                        <IconComponent className="h-5 w-5" />
                      </div>
                      <h4 className="text-sm font-bold font-display text-[#0B1020] mb-1">
                        {feat.title}
                      </h4>
                      <p className="text-xs text-[#5B6478] leading-relaxed">
                        {feat.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.section>
        )}

        {/* Technology Stack Badges */}
        <motion.section variants={fadeInUp} className="space-y-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-[#4F46E5] font-bold tracking-wider uppercase">03 / TECH STACK</span>
          </div>
          <h2 className="text-2xl font-bold font-display text-[#0B1020]">
            Verified Technologies & Tools
          </h2>

          <div className="rounded-3xl border border-slate-200/90 bg-white p-7 shadow-sm">
            <div className="flex flex-wrap gap-2.5">
              {project.technologies.map((tech) => (
                <TechBadge key={tech} tech={tech} />
              ))}
            </div>
          </div>
        </motion.section>

        {/* System Architecture */}
        {project.systemArchitecture && project.systemArchitecture.length > 0 && (
          <motion.section variants={fadeInUp} className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-[#4F46E5] font-bold tracking-wider uppercase">04 / ARCHITECTURE</span>
            </div>
            <h2 className="text-2xl font-bold font-display text-[#0B1020]">
              System Architecture & Layers
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {project.systemArchitecture.map((arch, i) => (
                <div
                  key={i}
                  className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm hover:shadow-card transition-all flex flex-col justify-between space-y-3"
                >
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#4F46E5]">
                      {i === 0 ? <Monitor className="h-4 w-4" /> : i === 1 ? <Server className="h-4 w-4" /> : <Database className="h-4 w-4" />}
                      <span>Layer 0{i + 1}</span>
                    </div>
                    <h4 className="text-base font-bold font-display text-[#0B1020]">
                      {arch.title}
                    </h4>
                    <p className="text-xs text-[#5B6478] leading-relaxed">
                      {arch.description}
                    </p>
                  </div>

                  {arch.components && arch.components.length > 0 && (
                    <div className="pt-3 border-t border-slate-100">
                      <div className="flex flex-wrap gap-1.5">
                        {arch.components.map((comp, j) => (
                          <span
                            key={j}
                            className="rounded-md bg-slate-50 px-2 py-0.5 text-[10px] font-mono text-[#5B6478] border border-slate-200"
                          >
                            {comp}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </motion.section>
        )}

        {/* Screenshot Gallery */}
        {project.screenshots && project.screenshots.length > 0 && (
          <motion.section variants={fadeInUp} className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-[#4F46E5] font-bold tracking-wider uppercase">05 / GALLERY</span>
            </div>
            <h2 className="text-2xl font-bold font-display text-[#0B1020]">
              Application Screenshots
            </h2>
            <ScreenshotGallery screenshots={project.screenshots} />
          </motion.section>
        )}

        {/* Challenges and Solutions */}
        {project.challengesAndSolutions && project.challengesAndSolutions.length > 0 && (
          <motion.section variants={fadeInUp} className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-[#4F46E5] font-bold tracking-wider uppercase">06 / ENGINEERING</span>
            </div>
            <h2 className="text-2xl font-bold font-display text-[#0B1020]">
              Technical Challenges & Applied Solutions
            </h2>

            <div className="space-y-4">
              {project.challengesAndSolutions.map((item, i) => (
                <div
                  key={i}
                  className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-7 shadow-sm space-y-3"
                >
                  <div className="flex items-start gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-rose-50 text-rose-600 font-mono text-xs font-bold border border-rose-200">
                      !
                    </span>
                    <div>
                      <h4 className="text-xs font-mono font-bold text-rose-600 uppercase tracking-wide">
                        Challenge
                      </h4>
                      <p className="text-sm font-semibold text-[#0B1020] mt-0.5">
                        {item.challenge}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 pt-3 border-t border-slate-100">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600 font-mono text-xs font-bold border border-emerald-200">
                      ✓
                    </span>
                    <div>
                      <h4 className="text-xs font-mono font-bold text-emerald-600 uppercase tracking-wide">
                        Applied Solution
                      </h4>
                      <p className="text-xs sm:text-sm text-[#5B6478] mt-0.5 leading-relaxed">
                        {item.solution}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.section>
        )}

        {/* Bottom Next/Prev Project Navigation */}
        <motion.div
          variants={fadeInUp}
          className="pt-10 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          {prevProject ? (
            <Link
              to={`/projects/${prevProject.id}`}
              className="p-5 rounded-3xl border border-slate-200/90 bg-white hover:border-indigo-200 shadow-sm hover:shadow-card transition-all text-left group"
            >
              <span className="text-[11px] font-mono text-[#5B6478] flex items-center gap-1 group-hover:text-[#4F46E5]">
                <ArrowLeft className="h-3.5 w-3.5" /> Previous Project
              </span>
              <p className="text-sm font-bold font-display text-[#0B1020] mt-1 truncate">
                {prevProject.title}
              </p>
            </Link>
          ) : <div />}

          {nextProject ? (
            <Link
              to={`/projects/${nextProject.id}`}
              className="p-5 rounded-3xl border border-slate-200/90 bg-white hover:border-indigo-200 shadow-sm hover:shadow-card transition-all text-right group ml-auto w-full sm:w-auto"
            >
              <span className="text-[11px] font-mono text-[#5B6478] flex items-center justify-end gap-1 group-hover:text-[#4F46E5]">
                Next Project <ArrowRight className="h-3.5 w-3.5" />
              </span>
              <p className="text-sm font-bold font-display text-[#0B1020] mt-1 truncate">
                {nextProject.title}
              </p>
            </Link>
          ) : <div />}
        </motion.div>
      </motion.div>
    </article>
  );
};

export default ProjectDetailPage;
