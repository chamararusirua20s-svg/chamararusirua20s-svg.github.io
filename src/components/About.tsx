import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  ArrowRight,
  GraduationCap,
  MapPin,
  FolderGit2,
  Code2,
  Compass,
  CheckCircle2
} from 'lucide-react';
import { personalInfo, factualHighlights } from '../data/portfolioData';
import { fadeInUp, staggerContainer } from '../utils/motion';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-12 space-y-3"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-indigo-50 border border-indigo-100 px-3.5 py-1 text-xs font-semibold text-[#4F46E5]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Profile & Journey</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black font-display tracking-tight text-[#0B1020]">
            About <span className="bg-gradient-to-r from-[#4F46E5] to-[#06B6D4] bg-clip-text text-transparent">Chamara Rusiru</span>
          </h1>
          <p className="text-sm sm:text-base text-[#5B6478] font-sans leading-relaxed">
            Software engineering undergraduate at SLIIT, specializing in full-stack web platforms, enterprise Java backends, and responsive mobile systems.
          </p>
        </motion.div>

        {/* Bento Grid Layout */}
        <motion.div
          variants={staggerContainer(0.08, 0.05)}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-12 gap-6"
        >
          {/* Card 1: Photo Card (Span 4) */}
          <motion.div
            variants={fadeInUp}
            className="md:col-span-5 lg:col-span-4 rounded-3xl border border-slate-200/90 bg-white p-5 shadow-sm hover:shadow-card transition-all flex flex-col justify-between"
          >
            <div className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden bg-slate-100 border border-slate-100 mb-4 group">
              <img
                src="/profile.jpg"
                alt={personalInfo.fullName}
                loading="lazy"
                className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent pointer-events-none" />

              <div className="absolute bottom-3 left-3 right-3 p-3 rounded-xl bg-white/95 backdrop-blur-md border border-slate-200 shadow-md">
                <span className="text-[10px] font-mono text-[#4F46E5] font-bold tracking-widest uppercase block">
                  CANDIDATE PROFILE
                </span>
                <p className="text-xs font-bold font-display text-[#0B1020]">{personalInfo.fullName}</p>
                <p className="text-[11px] text-[#5B6478]">SLIIT Specializing in IT (2023 – Present)</p>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs font-mono text-[#5B6478] px-1">
              <span className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#4F46E5]" />
                {personalInfo.location}
              </span>
              <span className="bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full border border-emerald-200 font-semibold text-[10px]">
                Available for Internships
              </span>
            </div>
          </motion.div>

          {/* Card 2: Editorial Story / Narrative (Span 8) */}
          <motion.div
            variants={fadeInUp}
            className="md:col-span-7 lg:col-span-8 rounded-3xl border border-slate-200/90 bg-white p-7 sm:p-9 shadow-sm hover:shadow-card transition-all flex flex-col justify-between space-y-6"
          >
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#4F46E5]" />
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#4F46E5]">
                  Academic Foundations & Practice
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-bold font-display text-[#0B1020] tracking-tight">
                Engineering Scalable Systems with Curiosity & Rigor
              </h2>

              <p className="text-sm text-[#5B6478] leading-relaxed font-sans">
                I am currently reading for a <strong className="text-[#0B1020] font-semibold">BSc (Hons) in Information Technology</strong> at the <em>Sri Lanka Institute of Information Technology (SLIIT)</em>. My journey is defined by deep curiosity, continuous hands-on experimentation, and a passion for crafting production-grade software solutions.
              </p>

              <p className="text-sm text-[#5B6478] leading-relaxed font-sans">
                Through academic projects and team collaborations, I have designed and deployed end-to-end architectures utilizing the <strong className="text-[#4F46E5] font-semibold">MERN Stack</strong>, enterprise <strong className="text-[#0891B2] font-semibold">Java Spring Boot</strong> with Spring Security and OAuth2, and native Android / React Native apps. My primary focus is on writing maintainable code, implementing robust authentication, and delivering clean user experiences.
              </p>
            </div>

            {/* Internship Callout Banner */}
            <div className="rounded-2xl border border-indigo-100 bg-indigo-50/60 p-5 space-y-1">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#4F46E5] block">
                Internship Objective
              </span>
              <p className="text-xs sm:text-sm text-[#0B1020] font-medium leading-relaxed">
                Actively seeking a Software Engineering, Full Stack Web Development, or Mobile Development internship where I can contribute to impactful production teams while expanding my engineering skills.
              </p>
            </div>
          </motion.div>

          {/* Card 3: Key Stats Mini Bento (Span 4) */}
          <motion.div
            variants={fadeInUp}
            className="md:col-span-6 lg:col-span-4 rounded-3xl border border-slate-200/90 bg-white p-7 shadow-sm hover:shadow-card transition-all space-y-5"
          >
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#5B6478] block">
              Core Milestones
            </span>

            <div className="space-y-4">
              {factualHighlights.slice(0, 3).map((item, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 border border-slate-100">
                  <div>
                    <span className="text-xs font-bold text-[#0B1020] block">{item.label}</span>
                    <span className="text-[11px] font-mono text-[#5B6478]">{item.subtext}</span>
                  </div>
                  <span className="text-xl font-black font-display text-[#4F46E5]">{item.value}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Card 4: What I'm Focused On (Span 4) */}
          <motion.div
            variants={fadeInUp}
            className="md:col-span-6 lg:col-span-4 rounded-3xl border border-slate-200/90 bg-white p-7 shadow-sm hover:shadow-card transition-all space-y-4"
          >
            <div className="flex items-center gap-2">
              <Code2 className="h-4 w-4 text-[#4F46E5]" />
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#0B1020]">
                Current Focus Areas
              </span>
            </div>

            <ul className="space-y-3 text-xs text-[#5B6478]">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-[#4F46E5] shrink-0 mt-0.5" />
                <span><strong className="text-[#0B1020]">Full-Stack Web Systems:</strong> Production MERN stack, state management, RESTful APIs</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-[#0891B2] shrink-0 mt-0.5" />
                <span><strong className="text-[#0B1020]">Java Enterprise Backends:</strong> Spring Boot, Spring Security, JWT, OAuth2</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-[#F97316] shrink-0 mt-0.5" />
                <span><strong className="text-[#0B1020]">Mobile Engineering:</strong> React Native, Expo, Android Kotlin native apps</span>
              </li>
            </ul>
          </motion.div>

          {/* Card 5: Currently Learning & Exploring (Span 4) */}
          <motion.div
            variants={fadeInUp}
            className="md:col-span-12 lg:col-span-4 rounded-3xl border border-slate-200/90 bg-white p-7 shadow-sm hover:shadow-card transition-all space-y-4"
          >
            <div className="flex items-center gap-2">
              <Compass className="h-4 w-4 text-[#06B6D4]" />
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#0B1020]">
                Currently Exploring
              </span>
            </div>

            <div className="space-y-2.5">
              {[
                { title: 'Docker & Containerization', desc: 'Containerizing multi-service web apps' },
                { title: 'Microservices Architecture', desc: 'Decoupled service communication and events' },
                { title: 'CI/CD Pipelines & Cloud', desc: 'Automating build, test and deployment workflows' },
              ].map((item, i) => (
                <div key={i} className="p-3 rounded-2xl bg-slate-50 border border-slate-100">
                  <p className="text-xs font-bold text-[#0B1020]">{item.title}</p>
                  <p className="text-[11px] text-[#5B6478] mt-0.5">{item.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Card 6: Quick Link Cards (Span 12) */}
          <motion.div
            variants={fadeInUp}
            className="md:col-span-12 grid grid-cols-1 sm:grid-cols-2 gap-5"
          >
            <Link
              to="/education"
              className="group p-6 rounded-3xl border border-slate-200/90 bg-white shadow-sm hover:shadow-card-hover hover:border-indigo-200 transition-all flex items-center justify-between"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-50 text-[#4F46E5] border border-indigo-100 group-hover:scale-105 transition-transform">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#0B1020] group-hover:text-[#4F46E5] transition-colors">
                    Explore Academic Education
                  </h3>
                  <p className="text-xs text-[#5B6478]">SLIIT Undergraduate degree curriculum and coursework</p>
                </div>
              </div>
              <ArrowRight className="h-4 w-4 text-[#4F46E5] group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              to="/projects"
              className="group p-6 rounded-3xl border border-slate-200/90 bg-white shadow-sm hover:shadow-card-hover hover:border-indigo-200 transition-all flex items-center justify-between"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-50 text-[#0891B2] border border-cyan-100 group-hover:scale-105 transition-transform">
                  <FolderGit2 className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#0B1020] group-hover:text-[#0891B2] transition-colors">
                    Browse 7 Engineering Projects
                  </h3>
                  <p className="text-xs text-[#5B6478]">Interactive case studies with architecture & source code</p>
                </div>
              </div>
              <ArrowRight className="h-4 w-4 text-[#0891B2] group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
