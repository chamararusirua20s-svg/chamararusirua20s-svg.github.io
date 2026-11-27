import React, { useEffect } from 'react';
import { useOutletContext, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  FolderGit2,
  Sparkles,
  Layers,
  GraduationCap,
  MapPin,
  Github,
  Mail,
  FileText
} from 'lucide-react';
import { Hero } from '../components/Hero';
import { SkillsMarquee } from '../components/SkillsMarquee';
import { TechBadge } from '../components/TechBrandIcons';
import { projectsData, factualHighlights } from '../data/portfolioData';
import { ProjectItem } from '../types';
import { fadeInUp, staggerContainer } from '../utils/motion';

interface OutletCtx {
  onOpenCV: () => void;
  onSelectProject: (p: ProjectItem) => void;
}

const iconMap = {
  FolderGit2,
  Layers,
  GraduationCap,
  MapPin
};

const topTechSkills = [
  'React.js',
  'Vite',
  'Tailwind CSS',
  'Node.js',
  'Express.js',
  'Spring Boot',
  'MongoDB',
  'PostgreSQL',
  'React Native',
  'Expo',
  'Java',
  'Kotlin',
  'JWT',
  'Docker',
  'REST API'
];

export const HomePage: React.FC = () => {
  const { onOpenCV, onSelectProject } = useOutletContext<OutletCtx>();
  const navigate = useNavigate();

  useEffect(() => {
    document.title = 'Chamara Rusiru Saumya | Software Engineering & Full-Stack Developer';
  }, []);

  // 3 Standout Featured Projects
  const featuredProjects = projectsData.filter((p) => p.featured).slice(0, 3);

  return (
    <div className="space-y-16 sm:space-y-24">
      {/* 1. Hero Section */}
      <Hero onOpenCV={onOpenCV} onSelectProject={onSelectProject} />

      {/* 2. Infinite Tech Logo Marquee */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-1">
          <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#5B6478]">
            Core Tech Stack & Verified Tooling
          </span>
        </div>
        <SkillsMarquee />
      </div>

      {/* 3. Animated Stats Bento */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
          className="text-center max-w-2xl mx-auto mb-10 space-y-2"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-indigo-50 border border-indigo-100 px-3.5 py-1 text-xs font-semibold text-[#4F46E5]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>At a Glance</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold font-display tracking-tight text-[#0B1020]">
            Engineering Profile & Core Metrics
          </h2>
          <p className="text-xs sm:text-sm text-[#5B6478] font-sans">
            Undergraduate software engineer at SLIIT with practical full-stack and mobile expertise.
          </p>
        </motion.div>

        {/* 4-Card Bento Grid */}
        <motion.div
          variants={staggerContainer(0.08, 0.05)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8"
        >
          {factualHighlights.map((item, idx) => {
            const Icon = iconMap[item.icon as keyof typeof iconMap] || Layers;
            return (
              <motion.div
                key={idx}
                variants={fadeInUp}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                className="group relative rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm hover:shadow-card-hover hover:border-indigo-200 transition-all duration-300 flex flex-col justify-between"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-50 text-[#4F46E5] border border-indigo-100 group-hover:scale-110 group-hover:bg-[#4F46E5] group-hover:text-white transition-all duration-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-[10px] font-mono text-[#5B6478] uppercase font-bold tracking-wider">
                    Metric 0{idx + 1}
                  </span>
                </div>
                <div>
                  <div className="text-3xl sm:text-4xl font-black font-display text-[#0B1020] mb-1 tracking-tight">
                    {item.value}
                  </div>
                  <div className="text-sm font-bold text-[#0B1020]">
                    {item.label}
                  </div>
                  <div className="text-xs text-[#5B6478] mt-1 font-mono">
                    {item.subtext}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Short About Teaser Banner */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="rounded-3xl border border-slate-200/90 bg-white p-7 sm:p-9 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6 hover:shadow-card transition-shadow"
        >
          <div className="space-y-2 text-center md:text-left max-w-2xl">
            <h3 className="text-lg font-bold font-display text-[#0B1020]">
              Academic Foundations & Practical Engineering Focus
            </h3>
            <p className="text-xs sm:text-sm text-[#5B6478] leading-relaxed font-sans">
              Currently reading for a BSc (Hons) in Information Technology at SLIIT. Experienced with production MERN stack platforms, enterprise Java Spring Boot backends with Spring Security & OAuth2, and native Android / React Native apps.
            </p>
          </div>
          <Link
            to="/about"
            className="inline-flex items-center gap-2 rounded-full bg-slate-50 hover:bg-indigo-50 text-[#0B1020] hover:text-[#4F46E5] px-6 py-3 text-xs font-bold font-display border border-slate-200 hover:border-indigo-200 transition-all whitespace-nowrap shadow-sm group"
          >
            <span>Read Full Journey & Background</span>
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform text-[#4F46E5]" />
          </Link>
        </motion.div>
      </section>

      {/* 4. Featured 3 Project Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10"
        >
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-indigo-50 border border-indigo-100 px-3.5 py-1 text-xs font-semibold text-[#4F46E5] mb-2">
              <FolderGit2 className="h-3.5 w-3.5" />
              <span>Selected Work</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-display tracking-tight text-[#0B1020]">
              Featured Production Projects
            </h2>
            <p className="text-xs sm:text-sm text-[#5B6478] font-sans mt-1">
              Handpicked full-stack platforms and mobile systems engineered with clean architectures.
            </p>
          </div>

          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 text-xs font-bold font-display text-[#4F46E5] hover:text-indigo-700 transition-colors group whitespace-nowrap"
          >
            <span>View All 7 Projects</span>
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>

        {/* 3 Featured Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 mb-10">
          {featuredProjects.map((project) => (
            <motion.article
              key={project.id}
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-30px' }}
              whileHover={{ y: -6, transition: { duration: 0.25 } }}
              className="group relative flex flex-col rounded-3xl border border-slate-200/90 bg-white overflow-hidden shadow-sm hover:shadow-card-hover hover:border-indigo-200 transition-all duration-300"
            >
              {/* Cover Image Banner (16:9) with fallback */}
              <div className="relative aspect-video w-full overflow-hidden bg-slate-100 border-b border-slate-100">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  onError={(e) => {
                    // Fallback to stylized SVG placeholder if broken
                    (e.target as HTMLElement).style.display = 'none';
                    const parent = (e.target as HTMLElement).parentElement;
                    if (parent) {
                      const fallback = parent.querySelector('.fallback-banner');
                      if (fallback) fallback.classList.remove('hidden');
                    }
                  }}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Elegant fallback if image fails */}
                <div className="fallback-banner hidden absolute inset-0 bg-gradient-to-tr from-indigo-50 to-cyan-50 flex flex-col items-center justify-center p-4 text-center">
                  <div className="h-12 w-12 rounded-2xl bg-white shadow-sm border border-slate-200 flex items-center justify-center text-[#4F46E5] font-black text-xl font-display mb-1.5">
                    {project.title.charAt(0)}
                  </div>
                  <span className="text-xs font-bold text-[#0B1020] font-display line-clamp-1">
                    {project.title}
                  </span>
                </div>

                {/* Badges on banner */}
                <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10">
                  <span className="rounded-full bg-white/95 backdrop-blur-md px-3 py-1 text-[10px] font-mono font-bold text-[#4F46E5] border border-slate-200 shadow-sm">
                    {project.category}
                  </span>
                  {project.typeBadge && (
                    <span className="rounded-full bg-white/95 backdrop-blur-md px-3 py-1 text-[10px] font-mono font-medium text-[#5B6478] border border-slate-200 shadow-sm">
                      {project.typeBadge}
                    </span>
                  )}
                </div>
              </div>

              {/* Content Body */}
              <div className="p-6 flex flex-col flex-1 justify-between space-y-4">
                <div className="space-y-2">
                  {/* Two-line title: NO TRUNCATION */}
                  <h3 className="text-base sm:text-lg font-bold font-display text-[#0B1020] group-hover:text-[#4F46E5] transition-colors line-clamp-2 leading-snug">
                    {project.title}
                  </h3>
                  <p className="text-xs text-[#5B6478] line-clamp-2 leading-relaxed">
                    {project.shortDescription}
                  </p>
                </div>

                {/* Tech chips */}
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

                {/* Bottom Action Row */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <Link
                    to={`/projects/${project.id}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#4F46E5] hover:text-indigo-700 transition-colors"
                  >
                    <span>Full Case Study</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-mono text-[#5B6478] hover:text-[#0B1020] transition-colors"
                      aria-label={`View ${project.title} code on GitHub`}
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>Code</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* 5. Short Skills Teaser */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
          className="text-center max-w-2xl mx-auto mb-8 space-y-2"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-cyan-50 border border-cyan-100 px-3.5 py-1 text-xs font-semibold text-[#0891B2]">
            <Layers className="h-3.5 w-3.5" />
            <span>Technologies & Tools</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold font-display tracking-tight text-[#0B1020]">
            Core Technical Capabilities
          </h2>
          <p className="text-xs sm:text-sm text-[#5B6478] font-sans">
            Languages, frameworks, and database architectures utilized in active engineering projects.
          </p>
        </motion.div>

        {/* Tech Badges Container */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="rounded-3xl border border-slate-200/90 bg-white p-7 sm:p-9 shadow-sm mb-6"
        >
          <div className="flex flex-wrap justify-center gap-2.5 sm:gap-3">
            {topTechSkills.map((tech) => (
              <TechBadge key={tech} tech={tech} />
            ))}
          </div>
        </motion.div>

        <div className="flex justify-center">
          <Link
            to="/skills"
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white hover:border-indigo-300 hover:text-[#4F46E5] text-[#0B1020] px-6 py-3 text-xs font-bold font-display shadow-sm transition-all group"
          >
            <span>Explore Complete Skill Set & Tooling</span>
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform text-[#4F46E5]" />
          </Link>
        </div>
      </section>

      {/* 6. Final CTA Band */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="rounded-3xl border border-indigo-200/80 bg-gradient-to-br from-indigo-50/70 via-white to-cyan-50/70 p-8 sm:p-12 text-center relative overflow-hidden shadow-card"
        >
          <div className="relative z-10 max-w-2xl mx-auto space-y-4">
            <span className="text-xs font-mono font-bold text-[#4F46E5] uppercase tracking-wider block">
              Available For Opportunities
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold font-display text-[#0B1020] tracking-tight">
              Looking for a Driven Software Engineering Intern?
            </h2>
            <p className="text-xs sm:text-sm text-[#5B6478] leading-relaxed font-sans">
              I am actively seeking internship opportunities in Software Engineering, Full Stack Web Development, or Mobile Application Engineering. Let's build something exceptional together.
            </p>

            <div className="flex flex-wrap justify-center gap-3.5 pt-3">
              <button
                onClick={() => navigate('/contact')}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#4F46E5] via-indigo-600 to-[#06B6D4] px-7 py-3.5 text-xs font-bold font-display text-white shadow-md shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:scale-[1.02] transition-all"
              >
                <Mail className="h-4 w-4" />
                <span>Let's Talk</span>
              </button>

              <button
                onClick={onOpenCV}
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3.5 text-xs font-bold font-display text-[#0B1020] hover:border-indigo-300 hover:text-[#4F46E5] hover:shadow-sm transition-all"
              >
                <FileText className="h-4 w-4 text-[#4F46E5]" />
                <span>Download CV</span>
              </button>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default HomePage;
