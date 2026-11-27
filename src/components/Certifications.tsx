import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Award,
  Calendar,
  Eye,
  CheckCircle2,
  GraduationCap,
  Languages,
  X,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  ExternalLink,
  ShieldCheck
} from 'lucide-react';
import { certificationsData } from '../data/portfolioData';
import { CertificationItem } from '../types';
import { TechLogoSVG } from './TechBrandIcons';
import { ReferencesCarousel } from './ReferencesCarousel';
import { staggerContainer, fadeInUp } from '../utils/motion';

export const Certifications: React.FC = () => {
  const [activeCert, setActiveCert] = useState<CertificationItem | null>(null);
  const [zoomLevel, setZoomLevel] = useState<number>(1);

  const openLightbox = (cert: CertificationItem) => {
    setActiveCert(cert);
    setZoomLevel(1);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = useCallback(() => {
    setActiveCert(null);
    setZoomLevel(1);
    document.body.style.overflow = '';
  }, []);

  const handleZoomIn = () => {
    setZoomLevel((prev) => Math.min(prev + 0.25, 2.5));
  };

  const handleZoomOut = () => {
    setZoomLevel((prev) => Math.max(prev - 0.25, 0.75));
  };

  const handleResetZoom = () => {
    setZoomLevel(1);
  };

  // Keyboard accessibility
  useEffect(() => {
    if (!activeCert) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === '+' || e.key === '=') handleZoomIn();
      if (e.key === '-') handleZoomOut();
      if (e.key === '0') handleResetZoom();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeCert, closeLightbox]);

  // Helper to render official brand or contextual icon
  const renderCertIcon = (cert: CertificationItem) => {
    if (cert.id === 'mongodb-shell' || cert.issuer.includes('MongoDB')) {
      return (
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-200/60 shadow-sm shrink-0">
          <TechLogoSVG tech="MongoDB" className="h-6 w-6" color="#00ED64" />
        </div>
      );
    }
    if (cert.id === 'python-beginners' || cert.title.includes('Python')) {
      return (
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 border border-blue-200/60 shadow-sm shrink-0">
          <TechLogoSVG tech="Python" className="h-6 w-6" color="#3776AB" />
        </div>
      );
    }
    if (cert.id === 'diploma-it' || cert.title.includes('Information Technology')) {
      return (
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-50 text-[#4F46E5] border border-indigo-200/60 shadow-sm shrink-0">
          <GraduationCap className="h-6 w-6 text-[#4F46E5]" />
        </div>
      );
    }
    return (
      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-purple-50 text-purple-600 border border-purple-200/60 shadow-sm shrink-0">
        <Languages className="h-6 w-6 text-purple-600" />
      </div>
    );
  };

  return (
    <section id="certifications" className="py-20 md:py-28 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16 space-y-3"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-indigo-50 border border-indigo-100 px-3.5 py-1 text-xs font-semibold text-[#4F46E5]">
            <Award className="h-3.5 w-3.5" />
            <span>Credentials & Endorsements</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-display tracking-tight text-[#0B1020]">
            Certifications &{' '}
            <span className="bg-gradient-to-r from-[#4F46E5] via-indigo-600 to-[#06B6D4] bg-clip-text text-transparent">
              Verified Diplomas
            </span>
          </h2>
          <p className="text-sm sm:text-base text-[#5B6478] font-sans">
            Professional diplomas, technical course certifications, and verified credentials from accredited academic institutions.
          </p>
        </motion.div>

        {/* Certifications Grid with Staggered Entrance - Responsive 2-column layout */}
        <motion.div
          variants={staggerContainer(0.1, 0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-7 mb-20 items-stretch"
        >
          {certificationsData.map((cert, idx) => (
            <motion.div
              key={cert.id || idx}
              variants={fadeInUp}
              whileHover={{ y: -5, transition: { duration: 0.25 } }}
              className="group relative rounded-3xl border border-[#E2E6EE] bg-white p-5 sm:p-6 shadow-card hover:shadow-card-hover hover:border-[#4F46E5]/40 transition-all duration-300 flex flex-col justify-between overflow-hidden"
              data-cursor="CERT"
            >
              <div>
                {/* 1. ACTUAL CERTIFICATE IMAGE PREVIEW (Contain aspect ratio, preserves entire certificate) */}
                <div
                  onClick={() => openLightbox(cert)}
                  className="relative w-full aspect-[16/10] sm:aspect-[16/9] bg-gradient-to-br from-slate-50 to-slate-100/70 rounded-2xl overflow-hidden border border-[#E2E6EE] group-hover:border-indigo-300 transition-all cursor-pointer flex items-center justify-center p-3 mb-5"
                >
                  {cert.image ? (
                    <img
                      src={cert.image}
                      alt={cert.title}
                      loading="lazy"
                      className="w-full h-full object-contain drop-shadow-sm transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center text-slate-400 gap-2">
                      <Award className="h-10 w-10 text-slate-300" />
                      <span className="text-xs font-mono">Certificate Document</span>
                    </div>
                  )}

                  {/* Type / Category Tag overlay */}
                  {cert.type && (
                    <span className="absolute top-2.5 right-2.5 rounded-lg bg-white/95 backdrop-blur-md px-2.5 py-1 text-[11px] font-mono font-semibold text-[#0B1020] border border-[#E2E6EE] shadow-sm">
                      {cert.type}
                    </span>
                  )}

                  {/* Hover Quick-Preview Pill */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-slate-950/25 backdrop-blur-[2px]">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white text-[#0B1020] px-3.5 py-1.5 text-xs font-bold font-display shadow-lg border border-[#E2E6EE] hover:bg-slate-50 transition-colors">
                      <Eye className="h-3.5 w-3.5 text-[#4F46E5]" />
                      <span>Click to View Full Size</span>
                    </span>
                  </div>
                </div>

                {/* 2. CARD CONTENT: Header with Tech/Academic Icon & Title */}
                <div className="flex items-start gap-3.5 mb-3">
                  {renderCertIcon(cert)}

                  <div className="flex-1 min-w-0">
                    <h3 className="text-base sm:text-lg font-bold font-display text-[#0B1020] leading-snug group-hover:text-[#4F46E5] transition-colors line-clamp-2">
                      {cert.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#4F46E5] font-semibold font-mono mt-1">
                      {cert.issuer}
                    </p>
                  </div>
                </div>

                {/* Completion Date & Credential Metadata */}
                <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#5B6478] mb-4 pt-1">
                  {cert.date && (
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-50 px-2.5 py-1 text-xs font-mono font-medium text-[#5B6478] border border-[#E2E6EE]">
                      <Calendar className="h-3 w-3 text-[#4F46E5]" />
                      <span>{cert.date}</span>
                    </span>
                  )}

                  {cert.credentialId && (
                    <span className="inline-flex items-center gap-1 rounded-lg bg-slate-50 px-2.5 py-1 text-[11px] font-mono text-slate-500 border border-[#E2E6EE]">
                      <ShieldCheck className="h-3 w-3 text-slate-400" />
                      <span className="truncate max-w-[150px]">{cert.credentialId}</span>
                    </span>
                  )}

                  {cert.verificationCode && (
                    <span className="inline-flex items-center gap-1 rounded-lg bg-slate-50 px-2.5 py-1 text-[11px] font-mono text-slate-500 border border-[#E2E6EE]">
                      <span>Code: {cert.verificationCode}</span>
                    </span>
                  )}
                </div>
              </div>

              {/* 3. CARD FOOTER: Actions & Verification */}
              <div className="pt-4 border-t border-[#EDF1F7] flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => openLightbox(cert)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#4F46E5] to-[#06B6D4] px-3.5 py-2 text-xs font-bold font-display text-white transition-all shadow-sm hover:shadow-md hover:scale-[1.02] active:scale-[0.98]"
                    title="View Certificate"
                    data-cursor="VIEW"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    <span>View Certificate</span>
                  </button>

                  {cert.verificationUrl && (
                    <a
                      href={cert.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-xl border border-[#E2E6EE] bg-slate-50 px-3 py-2 text-xs font-medium text-[#5B6478] hover:bg-slate-100 hover:text-[#0B1020] transition-colors"
                      title="Verify at official portal"
                    >
                      <ExternalLink className="h-3 w-3" />
                      <span>Verify Portal</span>
                    </a>
                  )}
                </div>

                <span className="inline-flex items-center gap-1 text-[11px] text-emerald-700 font-semibold bg-emerald-50 px-2 py-1 rounded-full border border-emerald-200">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                  <span>Verified Credential</span>
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* References & Testimonials Carousel */}
        <ReferencesCarousel />
      </div>

      {/* FULLSCREEN LIGHTBOX MODAL WITH ZOOM CONTROLS */}
      <AnimatePresence>
        {activeCert && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-2 sm:p-4 md:p-6">
            {/* Backdrop with click-to-close */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeLightbox}
              className="fixed inset-0 bg-slate-950/80 backdrop-blur-md"
            />

            {/* Lightbox Container */}
            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 15 }}
              transition={{ type: 'spring', damping: 26, stiffness: 320 }}
              className="relative z-10 flex flex-col max-w-5xl w-full max-h-[95vh] rounded-3xl border border-white/20 bg-slate-950/95 shadow-2xl overflow-hidden backdrop-blur-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header Bar */}
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10 bg-white/5">
                <div className="flex items-center gap-3 min-w-0 pr-4">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 shrink-0">
                    <Award className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-sm font-bold text-white font-display truncate">
                      {activeCert.title}
                    </h3>
                    <p className="text-[11px] font-mono text-slate-400 truncate">
                      {activeCert.issuer} • {activeCert.date || 'Verified Program'}
                    </p>
                  </div>
                </div>

                {/* Lightbox Control Tools */}
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    onClick={handleZoomIn}
                    className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/10 text-white hover:bg-white/20 transition-colors"
                    title="Zoom in (+)"
                  >
                    <ZoomIn className="h-4 w-4" />
                  </button>
                  <button
                    onClick={handleZoomOut}
                    className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/10 text-white hover:bg-white/20 transition-colors"
                    title="Zoom out (-)"
                  >
                    <ZoomOut className="h-4 w-4" />
                  </button>
                  <button
                    onClick={handleResetZoom}
                    className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/10 text-white hover:bg-white/20 transition-colors"
                    title="Reset zoom (0)"
                  >
                    <RotateCcw className="h-4 w-4" />
                  </button>

                  {activeCert.image && (
                    <a
                      href={activeCert.image}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hidden sm:flex h-8 w-8 items-center justify-center rounded-xl bg-white/10 text-white hover:bg-white/20 transition-colors"
                      title="Open full resolution in new tab"
                    >
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  )}

                  <div className="h-5 w-px bg-white/15 mx-1" />

                  <button
                    onClick={closeLightbox}
                    className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/15 text-white hover:bg-rose-500/80 transition-colors"
                    aria-label="Close certificate lightbox"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Viewport Area with Interactive Zoom */}
              <div className="relative flex-1 flex items-center justify-center bg-black/70 min-h-[360px] max-h-[72vh] p-4 sm:p-6 overflow-auto">
                {activeCert.image ? (
                  <div
                    style={{
                      transform: `scale(${zoomLevel})`,
                      transition: 'transform 0.2s cubic-bezier(0.2, 0, 0, 1)'
                    }}
                    className="max-h-[66vh] max-w-full flex items-center justify-center origin-center"
                  >
                    <img
                      src={activeCert.image}
                      alt={activeCert.title}
                      className="max-h-[65vh] w-auto max-w-full object-contain rounded-xl shadow-2xl border border-white/10"
                    />
                  </div>
                ) : (
                  <div className="text-slate-400 text-sm">Image preview unavailable</div>
                )}
              </div>

              {/* Bottom Info Bar */}
              <div className="px-5 py-3 border-t border-white/10 bg-white/5 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-300">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[11px] text-emerald-400 flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>Official Verified Certificate</span>
                  </span>

                  {activeCert.verificationCode && (
                    <span className="font-mono text-[11px] text-slate-400">
                      Code: <strong className="text-white">{activeCert.verificationCode}</strong>
                    </span>
                  )}
                  {activeCert.credentialId && (
                    <span className="font-mono text-[11px] text-slate-400">
                      Ref: <strong className="text-white">{activeCert.credentialId}</strong>
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-3 font-mono text-[11px] text-slate-400">
                  <span className="hidden md:inline">
                    Use <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-white">+</kbd> /{' '}
                    <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-white">-</kbd> to zoom •{' '}
                    <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-white">ESC</kbd> to exit
                  </span>
                  <span className="text-indigo-300 font-semibold">{Math.round(zoomLevel * 100)}%</span>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
