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
            className="absolute inset-0 bg-slate-950/40 backdrop-blur-sm"
          />

          {/* Modal Dialog */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 w-full max-w-lg rounded-3xl border border-[#E2E6EE] bg-white p-6 sm:p-7 text-[#0B1020] shadow-2xl"
          >
            <button
              onClick={onClose}
              className="absolute right-4 top-4 rounded-xl p-2 text-slate-400 hover:bg-slate-100 hover:text-[#0B1020] transition-colors"
              aria-label="Close dialog"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-3 mb-5">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-[#4F46E5] border border-indigo-100">
                <FileText className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold font-display text-[#0B1020]">Curriculum Vitae</h3>
                <p className="text-xs text-[#5B6478]">Chamara Rusiru Saumya • SLIIT Undergraduate</p>
              </div>
            </div>

            {fileExists ? (
              <div className="space-y-4">
                <p className="text-sm text-[#5B6478]">
                  You can download the verified CV directly or preview it in your browser.
                </p>
                <div className="flex gap-3">
                  <a
                    href={personalInfo.cvFileName}
                    download="Chamara_Rusiru_Saumya_CV.pdf"
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#4F46E5] to-[#06B6D4] px-4 py-3 font-bold text-white transition-all shadow-md hover:shadow-xl hover:shadow-indigo-500/20"
                  >
                    <FileText className="h-4 w-4" />
                    Download PDF
                  </a>
                  <a
                    href={personalInfo.cvFileName}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[#E2E6EE] bg-slate-50 px-4 py-3 font-semibold text-[#0B1020] hover:bg-slate-100 transition-colors"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Preview
                  </a>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-amber-800 text-xs leading-relaxed flex items-start gap-2.5">
                  <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-amber-600" />
                  <div>
                    <span className="font-semibold block mb-0.5">CV File Setup Notice</span>
                    To enable immediate 1-click downloads for recruiters, place your compiled PDF in the project's public folder at:
                    <code className="block mt-1 font-mono text-[11px] text-amber-900 bg-amber-100/70 p-1.5 rounded">
                      public/Chamara_Rusiru_Saumya_CV.pdf
                    </code>
                  </div>
                </div>

                <p className="text-sm text-[#5B6478]">
                  In the meantime, you can request the official CV directly via email:
                </p>
                <div className="flex items-center justify-between gap-2 p-3.5 rounded-2xl bg-slate-50 border border-[#E2E6EE]">
                  <span className="text-xs font-mono text-[#4F46E5] truncate font-semibold">
                    {personalInfo.email}
                  </span>
                  <button
                    onClick={handleCopyEmail}
                    className="shrink-0 flex items-center gap-1 rounded-xl bg-indigo-50 border border-indigo-200 px-3 py-1.5 text-xs font-mono font-semibold text-[#4F46E5] hover:bg-[#4F46E5] hover:text-white transition-colors"
                  >
                    {copied ? (
                      <>
                        <CheckCircle2 className="h-3 w-3 text-emerald-600" />
                        <span className="text-emerald-700">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <a
                  href={`mailto:${personalInfo.email}?subject=CV%20Request%20-%20Chamara%20Rusiru`}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#4F46E5] to-[#06B6D4] px-4 py-3 text-sm font-bold text-white shadow-md hover:shadow-xl hover:shadow-indigo-500/20 transition-all"
                >
                  <Mail className="h-4 w-4" />
                  <span>Request CV via Email</span>
                </a>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
