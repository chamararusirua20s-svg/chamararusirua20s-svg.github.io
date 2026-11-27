import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Code2,
  Monitor,
  Server,
  Smartphone,
  Database,
  ShieldCheck,
  Wrench,
  Palette,
  Search,
  X,
  Sparkles,
  Layers
} from 'lucide-react';
import { skillCategories } from '../data/portfolioData';
import { TechBadge } from './TechBrandIcons';
import { SkillsMarquee } from './SkillsMarquee';
import { staggerContainer, fadeInUp } from '../utils/motion';

const categoryIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Code2,
  Monitor,
  Server,
  Smartphone,
  Database,
  ShieldCheck,
  Wrench,
  Palette
};

export const Skills: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const filteredCategories = useMemo(() => {
    return skillCategories
      .map((cat) => {
        if (selectedCategory !== 'All' && cat.title !== selectedCategory) {
          return null;
        }

        if (!searchQuery.trim()) {
          return cat;
        }

        const query = searchQuery.toLowerCase();
        const matchesCategory =
          cat.title.toLowerCase().includes(query) ||
          (cat.description && cat.description.toLowerCase().includes(query));

        const matchingSkills = cat.skills.filter((skill) =>
          skill.toLowerCase().includes(query)
        );

        if (matchesCategory) {
          return cat;
        }

        if (matchingSkills.length > 0) {
          return {
            ...cat,
            skills: matchingSkills
          };
        }

        return null;
      })
      .filter((cat): cat is typeof skillCategories[0] => cat !== null);
  }, [searchQuery, selectedCategory]);

  return (
    <section id="skills" className="py-20 md:py-28 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-3"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-indigo-50 border border-indigo-100 px-3.5 py-1 text-xs font-semibold text-[#4F46E5] uppercase tracking-wider font-mono">
            <Sparkles className="h-3.5 w-3.5" />
            <span>TECHNICAL EXPERTISE</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight font-display text-[#0B1020]">
            Technical{' '}
            <span className="bg-gradient-to-r from-[#4F46E5] via-indigo-600 to-[#06B6D4] bg-clip-text text-transparent">
              Skills
            </span>
          </h2>

          <p className="text-sm sm:text-base text-[#5B6478] font-sans leading-relaxed">
            The languages, frameworks, databases, and development tools I use to build modern, scalable, and user-friendly software solutions.
          </p>
        </motion.div>

        {/* Continuous Technology Ticker */}
        <div className="rounded-3xl border border-[#E2E6EE] bg-white p-4 shadow-sm mb-12 overflow-hidden">
          <div className="px-4 pt-2 pb-1 flex items-center justify-between">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#5B6478] flex items-center gap-2">
              <Layers className="h-3.5 w-3.5 text-[#4F46E5]" />
              <span>Full-Stack Verified Ecosystem</span>
            </span>
            <span className="text-[11px] font-mono text-emerald-600 font-semibold hidden sm:inline-block">
              8 Core Disciplines
            </span>
          </div>
          <SkillsMarquee />
        </div>

        {/* Filter & Search Bar */}
        <div className="max-w-4xl mx-auto mb-10 space-y-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#5B6478]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search technologies (e.g. React, Spring Boot, Kotlin, Docker, MongoDB, Postman)..."
              className="w-full rounded-2xl border border-[#E2E6EE] bg-white py-3 pl-11 pr-10 text-sm text-[#0B1020] placeholder:text-[#5B6478] focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/15 transition-all shadow-sm"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-[#5B6478] hover:text-[#0B1020] transition-colors"
                aria-label="Clear search"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Quick Filter Category Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
            <button
              onClick={() => setSelectedCategory('All')}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold font-display transition-all duration-200 ${
                selectedCategory === 'All'
                  ? 'bg-gradient-to-r from-[#4F46E5] to-[#06B6D4] text-white shadow-md shadow-indigo-500/25'
                  : 'bg-white text-[#5B6478] hover:text-[#0B1020] border border-[#E2E6EE] shadow-sm'
              }`}
            >
              All Categories
            </button>
            {skillCategories.map((cat) => (
              <button
                key={cat.title}
                onClick={() => setSelectedCategory(cat.title)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold font-display transition-all duration-200 ${
                  selectedCategory === cat.title
                    ? 'bg-gradient-to-r from-[#4F46E5] to-[#06B6D4] text-white shadow-md shadow-indigo-500/25'
                    : 'bg-white text-[#5B6478] hover:text-[#0B1020] border border-[#E2E6EE] shadow-sm'
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>

        {/* Premium Two-Column Grid Layout (Matching Reference Screenshot) */}
        <motion.div
          layout
          variants={staggerContainer(0.08, 0.05)}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredCategories.map((category) => {
              const CategoryIcon = categoryIconMap[category.icon] || Code2;

              return (
                <motion.div
                  layout
                  key={category.title}
                  variants={fadeInUp}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  className="rounded-3xl border border-[#E2E6EE] bg-gradient-to-br from-white via-white to-slate-50/50 p-6 sm:p-7 shadow-card hover:shadow-card-hover hover:border-[#4F46E5]/40 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    {/* Header: Icon in rounded container + Category title + Short description */}
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-[#4F46E5] border border-indigo-100 shadow-sm shrink-0">
                        <CategoryIcon className="h-6 w-6" />
                      </div>

                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg font-bold font-display text-[#0B1020] leading-snug">
                          {category.title}
                        </h3>
                        <p className="text-xs text-[#5B6478] mt-1 leading-relaxed font-sans">
                          {category.description}
                        </p>
                      </div>
                    </div>

                    {/* Subtle Horizontal Divider */}
                    <div className="h-px bg-[#EDF1F7] my-4" />

                    {/* Technology Badges with Official Logos and Names */}
                    <div className="flex flex-wrap gap-2.5 pt-1">
                      {category.skills.map((skill) => (
                        <TechBadge key={skill} tech={skill} />
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
