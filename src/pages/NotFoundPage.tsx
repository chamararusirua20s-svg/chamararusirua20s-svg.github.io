import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, ArrowLeft } from 'lucide-react';

const NotFoundPage: React.FC = () => {
  useEffect(() => {
    document.title = '404 – Page Not Found';
  }, []);

  return (
    <section className="min-h-[80vh] flex items-center justify-center px-4 py-20">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="text-center space-y-6 max-w-md"
      >
        <div className="text-[120px] font-black font-display leading-none bg-gradient-to-r from-[#4F46E5] via-indigo-600 to-[#06B6D4] bg-clip-text text-transparent select-none">
          404
        </div>
        <h1 className="text-3xl font-extrabold font-display text-[#0B1020]">
          Page Not Found
        </h1>
        <p className="text-sm text-[#5B6478] font-sans">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="flex flex-wrap gap-3 justify-center pt-2">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#4F46E5] via-indigo-600 to-[#06B6D4] px-6 py-3.5 font-bold font-display text-white shadow-md hover:shadow-xl hover:shadow-indigo-500/20 hover:scale-[1.02] transition-all"
          >
            <Home className="h-4 w-4" />
            <span>Go Home</span>
          </Link>
          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center gap-2 rounded-2xl border border-[#E2E6EE] bg-white px-6 py-3.5 font-semibold text-[#0B1020] shadow-sm hover:bg-slate-50 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Go Back</span>
          </button>
        </div>
      </motion.div>
    </section>
  );
};

export default NotFoundPage;
