import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Maximize2, X, ChevronLeft, ChevronRight, Image as ImageIcon } from 'lucide-react';
import { ProjectScreenshot } from '../types';

interface ScreenshotGalleryProps {
  screenshots: ProjectScreenshot[];
}

export const ScreenshotGallery: React.FC<ScreenshotGalleryProps> = ({ screenshots }) => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
    document.body.style.overflow = '';
  }, []);

  const showNext = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev !== null ? (prev + 1) % screenshots.length : 0));
  }, [lightboxIndex, screenshots.length]);

  const showPrev = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) =>
      prev !== null ? (prev - 1 + screenshots.length) % screenshots.length : 0
    );
  }, [lightboxIndex, screenshots.length]);

  // Keyboard navigation
  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') showNext();
      if (e.key === 'ArrowLeft') showPrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, closeLightbox, showNext, showPrev]);

  if (!screenshots || screenshots.length === 0) return null;

  return (
    <div className="space-y-4">
      {/* Gallery Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {screenshots.map((shot, idx) => (
          <motion.div
            key={shot.url}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.2 }}
            onClick={() => openLightbox(idx)}
            className="group relative flex flex-col rounded-2xl border border-white/10 bg-[#090d18] overflow-hidden cursor-pointer hover:border-[#00F0FF]/50 hover:shadow-[0_8px_25px_rgba(0,240,255,0.18)] transition-all duration-300"
          >
            {/* Image container */}
            <div className="relative aspect-video w-full overflow-hidden bg-slate-950">
              <img
                src={shot.url}
                alt={shot.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090d18] via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity" />

              {/* View Fullscreen overlay hint */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-slate-950/40 backdrop-blur-[2px]">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#00F0FF] text-slate-950 px-3.5 py-1.5 text-xs font-bold font-display shadow-lg shadow-[#00F0FF]/40">
                  <Maximize2 className="h-3.5 w-3.5" />
                  <span>Enlarge Preview</span>
                </span>
              </div>

              {/* Index counter pill */}
              <div className="absolute top-2.5 right-2.5 rounded-md bg-slate-950/80 backdrop-blur-md px-2 py-0.5 text-[10px] font-mono text-cyan-300 border border-white/10">
                {idx + 1} / {screenshots.length}
              </div>
            </div>

            {/* Caption */}
            <div className="p-3.5 flex flex-col flex-1 justify-between bg-[#090d18]/90">
              <h4 className="text-xs font-bold text-white group-hover:text-[#00F0FF] transition-colors line-clamp-1">
                {shot.title}
              </h4>
              <p className="text-[11px] text-slate-400 mt-1 line-clamp-2 leading-relaxed font-sans">
                {shot.caption}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-2 sm:p-4 md:p-6">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeLightbox}
              className="fixed inset-0 bg-black/90 backdrop-blur-xl"
            />

            {/* Lightbox Container */}
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="relative z-10 flex flex-col max-w-6xl w-full max-h-[95vh] rounded-2xl border border-white/15 bg-[#0a0f1d] shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Top Bar */}
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10 bg-[#080c18]">
                <div className="flex items-center gap-2.5">
                  <ImageIcon className="h-4 w-4 text-[#00F0FF]" />
                  <span className="text-sm font-semibold text-white font-display">
                    {screenshots[lightboxIndex].title}
                  </span>
                  <span className="text-xs font-mono text-slate-400 bg-white/5 px-2 py-0.5 rounded-full border border-white/5">
                    {lightboxIndex + 1} of {screenshots.length}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={closeLightbox}
                    className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
                    aria-label="Close Lightbox"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>

              {/* Main Image Stage */}
              <div className="relative flex-1 flex items-center justify-center p-2 sm:p-6 bg-slate-950/80 overflow-hidden min-h-[300px] sm:min-h-[480px]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={lightboxIndex}
                    src={screenshots[lightboxIndex].url}
                    alt={screenshots[lightboxIndex].title}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.2 }}
                    className="max-h-[70vh] w-auto max-w-full object-contain rounded-lg shadow-2xl border border-white/10"
                  />
                </AnimatePresence>

                {/* Prev Button */}
                <button
                  onClick={showPrev}
                  className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 p-2.5 sm:p-3 rounded-full bg-slate-900/80 text-white border border-white/15 hover:bg-[#00F0FF] hover:text-slate-950 hover:border-[#00F0FF] transition-all shadow-xl backdrop-blur-md"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>

                {/* Next Button */}
                <button
                  onClick={showNext}
                  className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 p-2.5 sm:p-3 rounded-full bg-slate-900/80 text-white border border-white/15 hover:bg-[#00F0FF] hover:text-slate-950 hover:border-[#00F0FF] transition-all shadow-xl backdrop-blur-md"
                  aria-label="Next image"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              {/* Bottom Caption Bar */}
              <div className="px-5 py-3 border-t border-white/10 bg-[#080c18] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <p className="text-xs sm:text-sm text-slate-300 font-sans leading-relaxed">
                  {screenshots[lightboxIndex].caption}
                </p>
                <span className="text-[11px] font-mono text-cyan-400 shrink-0">
                  Use ← → keys to navigate • Esc to exit
                </span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
