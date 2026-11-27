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
            className="group relative flex flex-col rounded-2xl border border-[#E2E6EE] bg-white overflow-hidden cursor-pointer hover:border-[#4F46E5]/50 hover:shadow-card-hover transition-all duration-300"
          >
            {/* Image container */}
            <div className="relative aspect-video w-full overflow-hidden bg-slate-100">
              <img
                src={shot.url}
                alt={shot.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

              {/* View Fullscreen overlay hint */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-slate-950/30 backdrop-blur-[2px]">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#4F46E5] text-white px-3.5 py-1.5 text-xs font-bold font-display shadow-lg shadow-indigo-500/40">
                  <Maximize2 className="h-3.5 w-3.5" />
                  <span>Enlarge Preview</span>
                </span>
              </div>

              {/* Index counter pill */}
              <div className="absolute top-2.5 right-2.5 rounded-md bg-white/90 backdrop-blur-md px-2 py-0.5 text-[10px] font-mono text-[#0B1020] border border-[#E2E6EE] shadow-sm">
                {idx + 1} / {screenshots.length}
              </div>
            </div>

            {/* Caption */}
            <div className="p-3.5 flex flex-col flex-1 justify-between bg-white">
              <h4 className="text-xs font-bold text-[#0B1020] group-hover:text-[#4F46E5] transition-colors line-clamp-1 font-display">
                {shot.title}
              </h4>
              <p className="text-[11px] text-[#5B6478] mt-1 line-clamp-2 leading-relaxed font-sans">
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
              className="fixed inset-0 bg-slate-950/85 backdrop-blur-md"
            />

            {/* Lightbox Container */}
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="relative z-10 flex flex-col max-w-6xl w-full max-h-[95vh] rounded-3xl border border-white/20 bg-slate-950/90 shadow-2xl overflow-hidden backdrop-blur-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header bar */}
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10 bg-white/5">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
                    <ImageIcon className="h-3.5 w-3.5" />
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-white font-display">
                      {screenshots[lightboxIndex]?.title}
                    </h3>
                    <p className="text-[11px] font-mono text-slate-400">
                      Screenshot {lightboxIndex + 1} of {screenshots.length}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="hidden sm:inline-block text-[11px] font-mono text-slate-400 mr-2">
                    ESC to close • Arrows to navigate
                  </span>
                  <button
                    onClick={closeLightbox}
                    className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/10 text-white hover:bg-white/20 transition-colors"
                    aria-label="Close preview"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Main Image View */}
              <div className="relative flex-1 flex items-center justify-center bg-black/60 min-h-[300px] max-h-[70vh] p-4 sm:p-6 overflow-hidden">
                <img
                  src={screenshots[lightboxIndex]?.url}
                  alt={screenshots[lightboxIndex]?.title}
                  className="max-h-[65vh] w-auto max-w-full object-contain rounded-xl shadow-2xl"
                />

                {/* Navigation arrows */}
                {screenshots.length > 1 && (
                  <>
                    <button
                      onClick={showPrev}
                      className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-900/80 hover:bg-slate-900 text-white border border-white/15 backdrop-blur-md transition-all shadow-lg hover:scale-105"
                      aria-label="Previous screenshot"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      onClick={showNext}
                      className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-900/80 hover:bg-slate-900 text-white border border-white/15 backdrop-blur-md transition-all shadow-lg hover:scale-105"
                      aria-label="Next screenshot"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              {/* Footer Caption */}
              <div className="px-5 py-3 border-t border-white/10 bg-white/5 flex items-center justify-between text-xs text-slate-300">
                <p className="line-clamp-2 max-w-2xl font-sans">
                  {screenshots[lightboxIndex]?.caption}
                </p>
                <span className="font-mono text-[11px] text-indigo-300 shrink-0 ml-4">
                  Full Resolution Preview
                </span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
