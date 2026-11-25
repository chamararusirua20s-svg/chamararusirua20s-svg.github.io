import React, { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  Phone,
  MapPin,
  Copy,
  CheckCircle2,
  Send,
  Github,
  Linkedin,
  MessageSquare,
  Clock,
  ArrowUpRight
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { MagneticButton } from './MagneticButton';

export const Contact: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'success'>('idle');

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard.writeText(personalInfo.email);
    setCopiedEmail(true);

    try {
      confetti({
        particleCount: 65,
        spread: 80,
        origin: { y: 0.8 },
        colors: ['#00F0FF', '#3b82f6', '#8b5cf6', '#10b981']
      });
    } catch {
      // fallback
    }

    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('sending');

    setTimeout(() => {
      const mailtoUrl = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
        formData.subject || `Internship Inquiry from ${formData.name}`
      )}&body=${encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
      )}`;

      window.location.href = mailtoUrl;
      setFormStatus('success');
    }, 600);
  };

  return (
    <section id="contact" className="py-24 md:py-32 relative bg-[#04060a]/80 light:bg-slate-50/80 overflow-hidden">
      {/* Background Gradient Mesh */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[750px] h-[750px] bg-gradient-to-tr from-[#00F0FF]/10 via-blue-600/5 to-violet-600/10 blur-[160px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Big Animated CTA Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16 space-y-4"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-[#00F0FF]/10 border border-[#00F0FF]/20 px-3.5 py-1 text-xs font-semibold text-[#00F0FF]">
            <MessageSquare className="h-3.5 w-3.5" />
            <span>Initiate Collaboration</span>
          </div>

          <h2 className="text-3xl sm:text-5xl md:text-6xl font-black font-display tracking-tight text-white light:text-slate-900 leading-tight">
            Ready to Build <br />
            <span className="bg-gradient-to-r from-[#00F0FF] via-cyan-300 to-violet-400 bg-clip-text text-transparent">
              Something Extraordinary?
            </span>
          </h2>

          <p className="text-sm sm:text-base text-slate-400 light:text-slate-600 font-sans max-w-xl mx-auto">
            Actively exploring Software Engineering, Full-Stack Web Development, and Mobile Development internship roles. Let's start a conversation.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Info & Magnetic Socials */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="rounded-3xl border border-white/10 bg-[#0c1220]/90 light:bg-white light:border-slate-200 p-6 sm:p-8 backdrop-blur-md shadow-2xl space-y-6">
              <h3 className="text-xl font-bold font-display text-white light:text-slate-900">
                Direct Channels
              </h3>

              {/* Email item with Copy button */}
              <div className="space-y-2">
                <div className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-400 light:text-slate-500">
                  Direct Email
                </div>
                <div className="flex items-center justify-between gap-2 p-3.5 rounded-2xl bg-white/[0.04] light:bg-slate-100 border border-white/5 light:border-slate-200">
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="text-xs sm:text-sm font-mono text-[#00F0FF] hover:underline truncate"
                    data-cursor="EMAIL"
                  >
                    {personalInfo.email}
                  </a>
                  <button
                    onClick={handleCopyEmail}
                    className="shrink-0 flex items-center gap-1.5 rounded-xl bg-[#00F0FF]/10 border border-[#00F0FF]/25 px-3 py-1.5 text-xs font-mono font-semibold text-[#00F0FF] hover:bg-[#00F0FF] hover:text-slate-950 transition-all duration-200 shadow-sm"
                    title="Copy email to clipboard"
                    data-cursor="COPY"
                  >
                    {copiedEmail ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                        <span className="text-emerald-400">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Phone item */}
              <div className="space-y-2">
                <div className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-400 light:text-slate-500">
                  Phone / WhatsApp
                </div>
                <a
                  href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`}
                  className="group flex items-center justify-between p-3.5 rounded-2xl bg-white/[0.04] light:bg-slate-100 border border-white/5 light:border-slate-200 text-xs sm:text-sm font-mono text-slate-200 light:text-slate-800 hover:border-violet-500/40 hover:bg-violet-500/5 transition-all"
                  data-cursor="CALL"
                >
                  <span className="flex items-center gap-2.5">
                    <Phone className="h-4 w-4 text-violet-400 group-hover:scale-110 transition-transform" />
                    <span>{personalInfo.phone}</span>
                  </span>
                  <span className="text-[11px] text-slate-500 font-sans">Direct Call</span>
                </a>
              </div>

              {/* Location & Timezone */}
              <div className="space-y-2">
                <div className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-400 light:text-slate-500">
                  Location & Timezone
                </div>
                <div className="flex items-center justify-between p-3.5 rounded-2xl bg-white/[0.04] light:bg-slate-100 border border-white/5 light:border-slate-200 text-xs sm:text-sm text-slate-200 light:text-slate-800">
                  <span className="flex items-center gap-2.5">
                    <MapPin className="h-4 w-4 text-emerald-400" />
                    <span>{personalInfo.location}</span>
                  </span>
                  <span className="flex items-center gap-1 text-[11px] font-mono text-slate-400">
                    <Clock className="h-3.5 w-3.5" />
                    <span>GMT+5:30 (Sri Lanka)</span>
                  </span>
                </div>
              </div>

              {/* Magnetic Socials */}
              <div className="pt-3 border-t border-white/5 light:border-slate-100 flex gap-3">
                <MagneticButton className="flex-1" strength={0.25}>
                  <a
                    href={personalInfo.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 p-3.5 rounded-2xl bg-white/[0.04] light:bg-slate-100 border border-white/10 light:border-slate-200 text-xs font-mono font-semibold text-slate-200 light:text-slate-800 hover:bg-[#00F0FF]/10 hover:border-[#00F0FF]/40 hover:text-[#00F0FF] transition-all shadow-sm"
                    data-cursor="GITHUB"
                  >
                    <Github className="h-4 w-4" />
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                  </a>
                </MagneticButton>

                <MagneticButton className="flex-1" strength={0.25}>
                  <a
                    href={personalInfo.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 p-3.5 rounded-2xl bg-white/[0.04] light:bg-slate-100 border border-white/10 light:border-slate-200 text-xs font-mono font-semibold text-slate-200 light:text-slate-800 hover:bg-blue-500/10 hover:border-blue-500/40 hover:text-blue-400 transition-all shadow-sm"
                    data-cursor="LINKEDIN"
                  >
                    <Linkedin className="h-4 w-4" />
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                  </a>
                </MagneticButton>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <div className="rounded-3xl border border-white/10 bg-[#0c1220]/90 light:bg-white light:border-slate-200 p-6 sm:p-8 md:p-10 backdrop-blur-md shadow-2xl">
              <h3 className="text-2xl font-bold font-display text-white light:text-slate-900 mb-2">
                Send an Inquiry
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 light:text-slate-600 mb-6 font-sans">
                Enter your details below to dispatch a message directly. Guaranteed delivery straight to Chamara's verified email.
              </p>

              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono font-semibold text-slate-300 light:text-slate-700 mb-1.5 uppercase">
                      Your Name <span className="text-[#00F0FF]">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Alex Silva"
                      className="w-full rounded-2xl border border-white/10 bg-white/5 light:bg-slate-50 light:border-slate-300 px-4 py-3 text-sm text-white light:text-slate-900 placeholder:text-slate-500 focus:border-[#00F0FF] focus:outline-none focus:ring-1 focus:ring-[#00F0FF] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono font-semibold text-slate-300 light:text-slate-700 mb-1.5 uppercase">
                      Your Email <span className="text-[#00F0FF]">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. alex@company.com"
                      className="w-full rounded-2xl border border-white/10 bg-white/5 light:bg-slate-50 light:border-slate-300 px-4 py-3 text-sm text-white light:text-slate-900 placeholder:text-slate-500 focus:border-[#00F0FF] focus:outline-none focus:ring-1 focus:ring-[#00F0FF] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono font-semibold text-slate-300 light:text-slate-700 mb-1.5 uppercase">
                    Subject / Role Type <span className="text-[#00F0FF]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="e.g. Software Engineering Intern Opportunity"
                    className="w-full rounded-2xl border border-white/10 bg-white/5 light:bg-slate-50 light:border-slate-300 px-4 py-3 text-sm text-white light:text-slate-900 placeholder:text-slate-500 focus:border-[#00F0FF] focus:outline-none focus:ring-1 focus:ring-[#00F0FF] transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono font-semibold text-slate-300 light:text-slate-700 mb-1.5 uppercase">
                    Message <span className="text-[#00F0FF]">*</span>
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Hi Chamara, we reviewed your projects and would love to speak with you regarding an internship role..."
                    className="w-full rounded-2xl border border-white/10 bg-white/5 light:bg-slate-50 light:border-slate-300 px-4 py-3 text-sm text-white light:text-slate-900 placeholder:text-slate-500 focus:border-[#00F0FF] focus:outline-none focus:ring-1 focus:ring-[#00F0FF] resize-none transition-colors"
                  />
                </div>

                {formStatus === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-xs text-emerald-300 flex items-center gap-2.5 font-mono"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                    <span>Your mail client opened with pre-filled message! You can also email directly at {personalInfo.email}.</span>
                  </motion.div>
                )}

                <button
                  type="submit"
                  disabled={formStatus === 'sending'}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#00F0FF] via-cyan-400 to-blue-500 px-7 py-4 font-bold font-display text-slate-950 transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,240,255,0.4)] hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50"
                  data-cursor="SEND"
                >
                  <Send className="h-4 w-4" />
                  <span>
                    {formStatus === 'sending' ? 'Opening Mail Client...' : 'Send Message Now'}
                  </span>
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
