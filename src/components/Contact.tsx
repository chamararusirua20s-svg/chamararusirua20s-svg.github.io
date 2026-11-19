import React, { useState } from 'react';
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

export const Contact: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'success' | 'fallback'>('idle');

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard.writeText(personalInfo.email);
    setCopiedEmail(true);

    try {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.8 },
        colors: ['#06b6d4', '#8b5cf6', '#10b981']
      });
    } catch {
      // ignore if canvas not supported
    }

    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('sending');

    // Simulate clean dispatch or prepare client mailto
    setTimeout(() => {
      // Create mailto fallback payload to ensure 100% genuine message delivery
      const mailtoUrl = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
        formData.subject || `Inquiry from ${formData.name}`
      )}&body=${encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
      )}`;

      window.location.href = mailtoUrl;
      setFormStatus('success');
    }, 600);
  };

  return (
    <section id="contact" className="py-20 md:py-28 relative bg-[#080c16]/50 light:bg-slate-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 px-3.5 py-1 text-xs font-semibold text-cyan-400">
            <MessageSquare className="h-3.5 w-3.5" />
            <span>Get In Touch</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white light:text-slate-900">
            Let's Discuss <span className="bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">Internships & Opportunities</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-400 light:text-slate-600">
            Open for Software Engineering, Full-Stack Web (MERN / React), and Mobile Developer roles.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Info & Social Cards */}
          <div className="lg:col-span-5 space-y-6">
            {/* Quick Contact Card */}
            <div className="rounded-2xl border border-white/10 bg-[#0d1424]/90 light:bg-white light:border-slate-200 p-6 sm:p-7 backdrop-blur-sm shadow-xl shadow-black/10 space-y-6">
              <h3 className="text-lg font-bold text-white light:text-slate-900">
                Contact Information
              </h3>

              {/* Email item with Copy button */}
              <div className="space-y-2">
                <div className="text-xs font-semibold text-slate-400 light:text-slate-500">
                  Direct Email
                </div>
                <div className="flex items-center justify-between gap-2 p-3 rounded-xl bg-white/5 light:bg-slate-100 border border-white/5 light:border-slate-200">
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="text-xs sm:text-sm font-mono text-cyan-400 hover:underline truncate"
                  >
                    {personalInfo.email}
                  </a>
                  <button
                    onClick={handleCopyEmail}
                    className="shrink-0 flex items-center gap-1.5 rounded-lg bg-cyan-500/10 border border-cyan-500/20 px-2.5 py-1 text-xs font-semibold text-cyan-300 hover:bg-cyan-500 hover:text-slate-950 transition-all"
                    title="Copy email to clipboard"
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
                <div className="text-xs font-semibold text-slate-400 light:text-slate-500">
                  Phone / WhatsApp
                </div>
                <a
                  href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`}
                  className="flex items-center justify-between p-3 rounded-xl bg-white/5 light:bg-slate-100 border border-white/5 light:border-slate-200 text-xs sm:text-sm font-mono text-slate-200 light:text-slate-800 hover:border-cyan-500/30 transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-violet-400" />
                    <span>{personalInfo.phone}</span>
                  </span>
                  <span className="text-[11px] text-slate-500">Call / Message</span>
                </a>
              </div>

              {/* Location & Timezone */}
              <div className="space-y-2">
                <div className="text-xs font-semibold text-slate-400 light:text-slate-500">
                  Location & Timezone
                </div>
                <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 light:bg-slate-100 border border-white/5 light:border-slate-200 text-xs sm:text-sm text-slate-200 light:text-slate-800">
                  <span className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-emerald-400" />
                    <span>{personalInfo.location}</span>
                  </span>
                  <span className="flex items-center gap-1 text-[11px] font-mono text-slate-400">
                    <Clock className="h-3 w-3" />
                    <span>GMT+5:30</span>
                  </span>
                </div>
              </div>

              {/* Social Profiles */}
              <div className="pt-2 border-t border-white/5 light:border-slate-100 flex gap-3">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 p-3 rounded-xl bg-white/5 light:bg-slate-100 border border-white/10 light:border-slate-200 text-xs font-semibold text-slate-200 light:text-slate-800 hover:bg-cyan-500/10 hover:border-cyan-500/30 hover:text-cyan-400 transition-all"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                </a>

                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 p-3 rounded-xl bg-white/5 light:bg-slate-100 border border-white/10 light:border-slate-200 text-xs font-semibold text-slate-200 light:text-slate-800 hover:bg-blue-500/10 hover:border-blue-500/30 hover:text-blue-400 transition-all"
                >
                  <Linkedin className="h-4 w-4" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-white/10 bg-[#0d1424]/90 light:bg-white light:border-slate-200 p-6 sm:p-8 backdrop-blur-sm shadow-xl shadow-black/10">
              <h3 className="text-xl font-bold text-white light:text-slate-900 mb-2">
                Send a Message
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 light:text-slate-600 mb-6">
                Fill out the details below. This form triggers your default email client with all inputs pre-formatted, guaranteeing your message reaches Chamara without third-party email failures.
              </p>

              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 light:text-slate-700 mb-1.5">
                      Your Name <span className="text-cyan-400">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Alex Silva"
                      className="w-full rounded-xl border border-white/10 bg-white/5 light:bg-slate-50 light:border-slate-300 px-4 py-2.5 text-sm text-white light:text-slate-900 placeholder:text-slate-500 focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 light:text-slate-700 mb-1.5">
                      Your Email <span className="text-cyan-400">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. alex@company.com"
                      className="w-full rounded-xl border border-white/10 bg-white/5 light:bg-slate-50 light:border-slate-300 px-4 py-2.5 text-sm text-white light:text-slate-900 placeholder:text-slate-500 focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 light:text-slate-700 mb-1.5">
                    Subject <span className="text-cyan-400">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="e.g. Software Engineering Intern Opportunity"
                    className="w-full rounded-xl border border-white/10 bg-white/5 light:bg-slate-50 light:border-slate-300 px-4 py-2.5 text-sm text-white light:text-slate-900 placeholder:text-slate-500 focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 light:text-slate-700 mb-1.5">
                    Message <span className="text-cyan-400">*</span>
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Hi Chamara, we came across your portfolio and would love to speak regarding an internship opportunity..."
                    className="w-full rounded-xl border border-white/10 bg-white/5 light:bg-slate-50 light:border-slate-300 px-4 py-2.5 text-sm text-white light:text-slate-900 placeholder:text-slate-500 focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500 resize-none"
                  />
                </div>

                {formStatus === 'success' && (
                  <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-xs text-emerald-300 flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                    <span>Your mail client opened with pre-filled message! You can also email directly at {personalInfo.email}.</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={formStatus === 'sending'}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 px-6 py-3 font-bold text-slate-950 transition-all hover:shadow-lg hover:shadow-cyan-500/25 hover:opacity-95 active:scale-[0.99] disabled:opacity-50"
                >
                  <Send className="h-4 w-4" />
                  <span>
                    {formStatus === 'sending' ? 'Opening Mail Client...' : 'Send Message'}
                  </span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
