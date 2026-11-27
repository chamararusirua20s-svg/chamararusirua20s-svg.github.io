import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Skills } from '../components/Skills';
import { ArrowRight } from 'lucide-react';

const SkillsPage: React.FC = () => {
  useEffect(() => {
    document.title = 'Skills – Chamara Rusiru Saumya';
  }, []);
  return (
    <>
      <Skills />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 flex justify-center">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white hover:border-indigo-300 hover:text-[#4F46E5] text-[#0B1020] px-7 py-3.5 text-xs font-bold font-display shadow-sm transition-all group"
        >
          <span>View My Projects</span>
          <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform text-[#4F46E5]" />
        </Link>
      </div>
    </>
  );
};

export default SkillsPage;
