import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Projects } from '../components/Projects';
import { ArrowRight } from 'lucide-react';

const ProjectsPage: React.FC = () => {
  const navigate = useNavigate();
  useEffect(() => {
    document.title = 'Projects – Chamara Rusiru Saumya';
  }, []);
  return (
    <>
      <Projects onSelectProject={(p) => navigate(`/projects/${p.id}`)} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 flex justify-center">
        <Link
          to="/education"
          className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white hover:border-indigo-300 hover:text-[#4F46E5] text-[#0B1020] px-7 py-3.5 text-xs font-bold font-display shadow-sm transition-all group"
        >
          <span>View My Education</span>
          <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform text-[#4F46E5]" />
        </Link>
      </div>
    </>
  );
};

export default ProjectsPage;
