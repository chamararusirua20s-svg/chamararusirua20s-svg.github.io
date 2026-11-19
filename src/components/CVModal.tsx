import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, FileText, CheckCircle2, Copy, Mail, ExternalLink, AlertCircle } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

interface CVModalProps {
  isOpen: boolean;
  onClose: () => void;
  fileExists: boolean;
}

export const CVModal: React.FC<CVModalProps> = ({ isOpen, onClose, fileExists }) => {
  const [copied, setCopied] = React.useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          />

          {/* Modal Dialog */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 w-full max-w-lg rounded-2xl border border-white/10 bg-[#0c1220] p-6 text-slate-100 shadow-2xl dark:border-white/10 dark:bg-[#0c1220] light:border-slate-200 light:bg-white light:text-slate-900"
          >
            <button
              onClick={onClose}
              className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white transition-colors"
              aria-label="Close dialog"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                <FileText className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold">Curriculum Vitae</h3>
                <p className="text-xs text-slate-400">Chamara Rusiru Saumya • SLIIT Undergraduate</p>
              </div>
            </div>

            {fileExists ? (
              <div className="space-y-4">
                <p className="text-sm text-slate-300 light:text-slate-600">
                  You can download the verified CV directly or preview it in your browser.
                </p>
                <div className="flex gap-3">
                  <a
                    href={personalInfo.cvFileName}
                    download="Chamara_Rusiru_Saumya_CV.pdf"
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-500 px-4 py-3 font-semibold text-slate-950 transition-all hover:bg-cyan-400 hover:shadow-lg hover:shadow-cyan-500/25"
                  >
                    <FileText className="h-4 w-4" />
                    Download PDF
                  </a>
                  <a
                    href={personalInfo.cvFileName}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 px-4 py-3 font-medium text-slate-200 hover:bg-white/5 transition-colors"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Preview
                  </a>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="rounded-xl border border-amber-500/20 bg-amber-500/10 p-4 text-amber-300 text-xs leading-relaxed flex items-start gap-2.5">
                  <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold block mb-0.5">CV File Setup Notice</span>
                    To enable immediate 1-click downloads for recruiters, place your compiled PDF in the project's public folder at:
                    <code className="block mt-1 font-mono text-[11px] text-amber-200 bg-amber-950/40 p-1.5 rounded">
                      public/Chamara_Rusiru_Saumya_CV.pdf
                    </code>
                  </div>
                </div>

                <p className="text-sm text-slate-300 light:text-slate-600">
                  In the meantime, you can request the official CV directly via email:
                </p>

                <div className="flex flex-col sm:flex-row gap-2.5">
                  <a
                    href={`mailto:${personalInfo.email}?subject=CV%20Request%20-%20Chamara%20Rusiru%20Saumya`}
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition-all hover:bg-cyan-400 shadow-md shadow-cyan-500/20"
                  >
                    <Mail className="h-4 w-4" />
                    Email Chamara Directly
                  </a>

                  <button
                    onClick={handleCopyEmail}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 px-4 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/5 transition-colors"
                  >
                    {copied ? (
                      <>
                        <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                        <span className="text-emerald-400">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
