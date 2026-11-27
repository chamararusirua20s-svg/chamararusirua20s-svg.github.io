import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Code2,
  Layout,
  Server,
  Database,
  ShieldCheck,
  BellRing,
  Wrench,
  Sparkles,
  Globe2,
  Search,
  X,
  Layers,
  CheckCircle2
} from 'lucide-react';
import { skillCategories } from '../data/portfolioData';
import { TechBadge } from './TechBrandIcons';
import { SkillsMarquee } from './SkillsMarquee';
import { staggerContainer, fadeInUp } from '../utils/motion';

const iconComponents = {
  Code2,
  Layout,
  Server,
  Database,
  ShieldCheck,
  BellRing,
  Wrench,
  Sparkles,
  Globe2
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
        const matchesCategory = cat.title.toLowerCase().includes(query);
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

  const totalSkillsCount = useMemo(() => {
    return filteredCategories.reduce((acc, cat) => acc + cat.skills.length, 0);
  }, [filteredCategories]);

  return (
    <section id="skills" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-8 space-y-3"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-indigo-50 border border-indigo-100 px-3.5 py-1 text-xs font-semibold text-[#4F46E5]">
            <Layers className="h-3.5 w-3.5" />
            <span>Technologies & Tools</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black font-display tracking-tight text-[#0B1020]">
            Skills & <span className="bg-gradient-to-r from-[#4F46E5] to-[#06B6D4] bg-clip-text text-transparent">Tech Stack</span>
          </h1>
          <p className="text-sm sm:text-base text-[#5B6478] font-sans leading-relaxed">
            Hands-on technical stack verified through active development on production-style web platforms, native and cross-platform mobile apps, and enterprise backends.
          </p>
        </motion.div>

        {/* Two-Row Auto-Scrolling Marquee Ticker */}
        <div className="rounded-3xl border border-slate-200/90 bg-white p-4 shadow-sm mb-12 overflow-hidden">
          <div className="px-4 pt-2 pb-1">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#5B6478]">
              Continuous Technology Ticker
            </span>
          </div>
          <SkillsMarquee />
        </div>

        {/* Search & Animated Category Tabs */}
        <div className="max-w-4xl mx-auto mb-10 space-y-4">
          {/* Search Box */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#5B6478]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search technologies (e.g. React, Spring Boot, Docker, Kotlin, MongoDB, JWT)..."
              className="w-full rounded-2xl border border-slate-200 bg-white py-3 pl-11 pr-10 text-sm text-[#0B1020] placeholder:text-[#5B6478] focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all shadow-sm"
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

          {/* Animated Category Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
            <button
              onClick={() => setSelectedCategory('All')}
              className={`relative rounded-full px-4 py-2 text-xs font-semibold font-display transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                selectedCategory === 'All'
                  ? 'bg-[#4F46E5] text-white shadow-md shadow-indigo-500/25'
                  : 'bg-white text-[#5B6478] hover:text-[#0B1020] border border-slate-200 shadow-sm'
              }`}
            >
              All Categories
            </button>
            {skillCategories.map((cat) => (
              <button
                key={cat.title}
                onClick={() => setSelectedCategory(cat.title)}
                className={`relative rounded-full px-4 py-2 text-xs font-semibold font-display transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                  selectedCategory === cat.title
                    ? 'bg-[#4F46E5] text-white shadow-md shadow-indigo-500/25'
                    : 'bg-white text-[#5B6478] hover:text-[#0B1020] border border-slate-200 shadow-sm'
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>

          {/* Result Count */}
          <div className="text-center">
            <span className="text-xs font-mono text-[#5B6478]">
              Showing <strong className="text-[#0B1020]">{totalSkillsCount}</strong> verified technologies across {filteredCategories.length} categories
            </span>
          </div>
        </div>

        {/* Skills Cards Bento Grid with Staggered Entrance */}
        <motion.div
          layout
          variants={staggerContainer(0.08, 0.05)}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence>
            {filteredCategories.map((category) => {
              const Icon = iconComponents[category.icon as keyof typeof iconComponents] || Code2;
              return (
                <motion.div
                  layout
                  key={category.title}
                  variants={fadeInUp}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-7 shadow-sm hover:shadow-card hover:border-indigo-200 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    {/* Category Header */}
                    <div className="flex items-center gap-3 mb-5 pb-4 border-b border-slate-100">
                      <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-indigo-50 text-[#4F46E5] border border-indigo-100">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="text-base font-bold font-display text-[#0B1020]">
                          {category.title}
                        </h3>
                        <span className="text-[11px] font-mono text-[#5B6478]">
                          {category.skills.length} verified technologies
                        </span>
                      </div>
                    </div>

                    {/* Tech Badges with Brand Icons */}
                    <div className="flex flex-wrap gap-2">
                      {category.skills.map((skill) => (
                        <TechBadge key={skill} tech={skill} />
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-[11px] font-mono text-[#5B6478]">
                    <span className="flex items-center gap-1 text-emerald-600 font-semibold">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                      Verified
                    </span>
                    <span>Production Stack</span>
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
