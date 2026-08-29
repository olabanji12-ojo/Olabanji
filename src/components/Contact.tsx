import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle2, Copy, MessageSquare } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
    window.location.href = `mailto:${personalInfo.email}?subject=Project inquiry from ${formData.name}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\n\nMessage:\n${formData.message}`
    )}`;
  };

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 relative">
      <div className="max-w-6xl mx-auto rounded-[36px] bg-[#f8f9fc] text-[#0f1117] p-8 sm:p-14 lg:p-16 shadow-[0_25px_70px_rgba(0,0,0,0.5)] border border-white/20 relative overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Heading & 3D Elements */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <span className="text-xs font-mono font-bold tracking-widest text-fuchsia-600 uppercase">
                // START A CONVERSATION
              </span>
              <h2 className="font-display font-black text-5xl sm:text-6xl md:text-7xl uppercase tracking-tight text-[#08090C] mt-3 leading-[0.95]">
                LET'S GET<br />IN TOUCH
              </h2>

              <div className="mt-8 flex items-center gap-3">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="font-mono text-sm sm:text-base font-semibold text-neutral-800 hover:text-fuchsia-600 transition-colors"
                >
                  {personalInfo.email}
                </a>
                <button
                  onClick={handleCopyEmail}
                  className="p-2 rounded-full bg-neutral-200 hover:bg-neutral-300 transition-colors text-neutral-700"
                  title="Copy email to clipboard"
                >
                  {copied ? <CheckCircle2 className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* 3D Visual Object */}
            <div className="mt-10 relative flex items-center justify-center lg:justify-start">
              <motion.div
                animate={{ y: [-8, 8, -8], rotate: [0, 5, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="w-32 h-32 rounded-3xl bg-gradient-to-tr from-fuchsia-600 to-indigo-600 p-1 shadow-[0_15px_35px_rgba(217,70,239,0.35)] flex items-center justify-center text-white"
              >
                <div className="w-full h-full rounded-[22px] bg-gradient-to-br from-fuchsia-500 to-purple-700 flex items-center justify-center">
                  <MessageSquare className="w-14 h-14 text-white" />
                </div>
              </motion.div>
            </div>
          </div>

          {/* Right Column: Clean Form */}
          <div className="lg:col-span-6">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-8 rounded-2xl bg-emerald-50 border border-emerald-200 text-center"
              >
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto mb-3" />
                <h3 className="font-display font-bold text-xl text-emerald-900">Message Received!</h3>
                <p className="text-emerald-700 text-sm mt-1">
                  Thank you for reaching out. I'll get back to you shortly.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-mono font-bold text-neutral-600 uppercase mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Alex Turner"
                    className="w-full px-4 py-3 rounded-xl bg-white border border-neutral-300 text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:border-fuchsia-600 focus:ring-1 focus:ring-fuchsia-600 font-sans text-sm transition-colors"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono font-bold text-neutral-600 uppercase mb-1">
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="alex@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-white border border-neutral-300 text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:border-fuchsia-600 focus:ring-1 focus:ring-fuchsia-600 font-sans text-sm transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono font-bold text-neutral-600 uppercase mb-1">
                      Phone / Subject
                    </label>
                    <input
                      type="text"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+1 (555) 000-0000"
                      className="w-full px-4 py-3 rounded-xl bg-white border border-neutral-300 text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:border-fuchsia-600 focus:ring-1 focus:ring-fuchsia-600 font-sans text-sm transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono font-bold text-neutral-600 uppercase mb-1">
                    Message *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell me about your project or inquiry..."
                    className="w-full px-4 py-3 rounded-xl bg-white border border-neutral-300 text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:border-fuchsia-600 focus:ring-1 focus:ring-fuchsia-600 font-sans text-sm transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-full bg-gradient-to-r from-fuchsia-600 via-purple-600 to-indigo-600 text-white font-mono font-bold text-xs uppercase tracking-widest shadow-[0_0_25px_rgba(217,70,239,0.4)] hover:shadow-[0_0_35px_rgba(217,70,239,0.7)] hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2"
                >
                  <span>SEND MESSAGE</span>
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
