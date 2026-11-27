import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Certifications } from '../components/Certifications';
import { ArrowRight } from 'lucide-react';

const CertificationsPage: React.FC = () => {
  useEffect(() => {
    document.title = 'Certifications – Chamara Rusiru Saumya';
  }, []);
  return (
    <>
      <Certifications />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 flex justify-center">
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#4F46E5] to-[#06B6D4] px-6 py-3.5 text-sm font-bold text-white shadow-md hover:shadow-xl hover:shadow-indigo-500/20 hover:scale-[1.02] transition-all duration-300"
        >
          <span>Initiate Contact</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </>
  );
};

export default CertificationsPage;
