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
  Check,
  X
} from 'lucide-react';
import { skillCategories } from '../data/portfolioData';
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

  return (
    <section id="skills" className="py-20 md:py-28 relative bg-[#080c16]/60 light:bg-slate-50/60 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-12 space-y-3"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 px-3.5 py-1 text-xs font-semibold text-cyan-400">
            <Code2 className="h-3.5 w-3.5" />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white light:text-slate-900">
            Skills & <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400 bg-clip-text text-transparent">Tech Stack</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-400 light:text-slate-600">
            Practical skills verified through full-stack projects, mobile apps, and academic coursework.
          </p>
        </motion.div>

        {/* Search & Category Filter Controls */}
        <div className="max-w-4xl mx-auto mb-10 space-y-4">
          {/* Search Box */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search skills (e.g. React, Spring Boot, Docker, Kotlin, MongoDB)..."
              className="w-full rounded-2xl border border-white/10 bg-[#0d1424] light:bg-white light:border-slate-300 py-3 pl-11 pr-10 text-sm text-white light:text-slate-900 placeholder:text-slate-500 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 transition-all shadow-inner"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Clear search"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Category Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
            <button
              onClick={() => setSelectedCategory('All')}
              className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 ${
                selectedCategory === 'All'
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-slate-950 shadow-[0_0_15px_rgba(6,182,212,0.3)]'
                  : 'bg-white/5 light:bg-white text-slate-400 light:text-slate-600 hover:text-white light:hover:text-slate-900 border border-white/5 light:border-slate-200'
              }`}
            >
              All Categories
            </button>
            {skillCategories.map((cat) => (
              <button
                key={cat.title}
                onClick={() => setSelectedCategory(cat.title)}
                className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-all duration-200 ${
                  selectedCategory === cat.title
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-slate-950 shadow-[0_0_15px_rgba(6,182,212,0.3)]'
                    : 'bg-white/5 light:bg-white text-slate-400 light:text-slate-600 hover:text-white light:hover:text-slate-900 border border-white/5 light:border-slate-200'
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>

        {/* Skills Cards Grid with Staggered Entrance */}
        <motion.div
          layout
          variants={staggerContainer(0.08, 0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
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
                  whileHover={{ y: -5, transition: { duration: 0.25 } }}
                  className="group relative rounded-2xl border border-white/10 bg-[#0d1424]/85 light:bg-white light:border-slate-200 p-6 backdrop-blur-md transition-colors hover:border-cyan-500/40 hover:shadow-[0_10px_30px_rgba(6,182,212,0.1)] flex flex-col justify-between overflow-hidden"
                >
                  {/* Subtle top edge gradient bar */}
                  <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <div>
                    {/* Category Header */}
                    <div className="flex items-center gap-3 mb-5">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 group-hover:scale-110 group-hover:bg-cyan-500 group-hover:text-slate-950 transition-all duration-300">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-white light:text-slate-900">
                          {category.title}
                        </h3>
                        <span className="text-[11px] text-slate-500 light:text-slate-400 font-mono">
                          {category.skills.length} competencies
                        </span>
                      </div>
                    </div>

                    {/* Skills Chips */}
                    <div className="flex flex-wrap gap-2">
                      {category.skills.map((skill) => (
                        <motion.span
                          key={skill}
                          whileHover={{ scale: 1.05 }}
                          transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-white/5 bg-white/[0.04] light:bg-slate-100 light:border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-200 light:text-slate-800 transition-colors hover:border-cyan-500/40 hover:bg-cyan-500/10 hover:text-cyan-300 cursor-default"
                        >
                          <Check className="h-3 w-3 text-cyan-400/80" />
                          <span>{skill}</span>
                        </motion.span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 pt-3 border-t border-white/5 light:border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                    <span className="font-mono">Coursework & Project Tested</span>
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 shadow-[0_0_6px_rgba(16,185,129,0.8)]" />
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {filteredCategories.length === 0 && (
          <div className="text-center py-12 rounded-2xl border border-white/10 bg-[#0d1424]/40 p-8">
            <p className="text-slate-400 text-sm">No skills found matching "{searchQuery}".</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="mt-3 text-xs text-cyan-400 underline font-semibold"
            >
              Reset filters
            </button>
          </div>
        )}

        {/* Factual Disclaimer */}
        <div className="mt-12 text-center">
          <p className="text-xs text-slate-500 light:text-slate-400 max-w-xl mx-auto">
            Skills are demonstrated through academic coursework and functional projects. No arbitrary percentage ratings or exaggerated years of experience are listed.
          </p>
        </div>
      </div>
    </section>
  );
};
