import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id="about" className="relative py-24 sm:py-32 px-4 sm:px-6 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-fuchsia-600/15 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute top-1/3 left-1/4 w-[350px] h-[350px] bg-violet-600/15 rounded-full blur-[130px] pointer-events-none -z-10" />

      {/* 3D Floating Elements Container */}
      <div className="absolute inset-0 max-w-5xl mx-auto pointer-events-none z-20">
        
        {/* 1. Chrome 4-Point Star (Top Left - matching video) */}
        <motion.div
          initial={{ opacity: 0, scale: 0, x: -60, y: -60 }}
          whileInView={{ opacity: 1, scale: 1, x: 0, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="absolute top-8 left-4 sm:top-14 sm:left-10 lg:left-8"
        >
          <motion.div
            animate={{
              y: [-8, 8, -8],
              rotate: [0, 8, 0],
            }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="w-14 h-14 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-tr from-slate-200 via-white to-slate-400 p-0.5 shadow-[0_10px_35px_rgba(255,255,255,0.25)] flex items-center justify-center"
          >
            <div className="w-full h-full rounded-[14px] bg-gradient-to-b from-[#1c2030] to-[#0d101a] border border-white/40 flex items-center justify-center relative overflow-hidden">
              <span className="text-2xl sm:text-4xl select-none filter drop-shadow-[0_0_12px_rgba(255,255,255,0.8)]">
                ✦
              </span>
              <div className="absolute -top-6 -left-6 w-10 h-10 bg-white/30 rounded-full blur-md" />
            </div>
          </motion.div>
        </motion.div>

        {/* 2. Glossy Purple Crystal Cube (Top Right - matching video) */}
        <motion.div
          initial={{ opacity: 0, scale: 0, x: 60, y: -60 }}
          whileInView={{ opacity: 1, scale: 1, x: 0, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="absolute top-10 right-4 sm:top-16 sm:right-10 lg:right-8"
        >
          <motion.div
            animate={{
              y: [8, -8, 8],
              rotate: [0, -10, 0],
            }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="w-14 h-14 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-tr from-fuchsia-600 via-purple-500 to-indigo-400 p-0.5 shadow-[0_10px_35px_rgba(192,38,211,0.45)] flex items-center justify-center"
          >
            <div className="w-full h-full rounded-[14px] bg-gradient-to-br from-[#2e1065] via-[#4c1d95] to-[#1e1b4b] border border-fuchsia-400/40 flex items-center justify-center relative overflow-hidden">
              <span className="text-2xl sm:text-4xl select-none filter drop-shadow-[0_0_14px_rgba(217,70,239,0.9)]">
                🧊
              </span>
              <div className="absolute -bottom-4 -right-4 w-10 h-10 bg-fuchsia-400/40 rounded-full blur-md" />
            </div>
          </motion.div>
        </motion.div>

        {/* 3. Glossy 3D Red Heart (Bottom Left - matching video) */}
        <motion.div
          initial={{ opacity: 0, scale: 0, x: -60, y: 60 }}
          whileInView={{ opacity: 1, scale: 1, x: 0, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="absolute bottom-6 left-4 sm:bottom-12 sm:left-12 lg:left-10"
        >
          <motion.div
            animate={{
              y: [-10, 8, -10],
              rotate: [0, -6, 0],
            }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
            className="w-14 h-14 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-tr from-rose-600 via-red-500 to-pink-400 p-0.5 shadow-[0_10px_35px_rgba(244,63,94,0.45)] flex items-center justify-center"
          >
            <div className="w-full h-full rounded-[14px] bg-gradient-to-br from-[#4c0519] via-[#881337] to-[#1f030a] border border-rose-400/40 flex items-center justify-center relative overflow-hidden">
              <span className="text-2xl sm:text-4xl select-none filter drop-shadow-[0_0_12px_rgba(244,63,94,0.9)]">
                ❤️
              </span>
              <div className="absolute top-0 left-0 w-8 h-8 bg-white/20 rounded-full blur-sm" />
            </div>
          </motion.div>
        </motion.div>

        {/* 4. 3D Clay Flower (Middle/Bottom Right - matching video) */}
        <motion.div
          initial={{ opacity: 0, scale: 0, x: 60, y: 60 }}
          whileInView={{ opacity: 1, scale: 1, x: 0, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="absolute bottom-8 right-4 sm:bottom-14 sm:right-12 lg:right-10"
        >
          <motion.div
            animate={{
              y: [8, -10, 8],
              rotate: [0, 10, 0],
            }}
            transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
            className="w-14 h-14 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-tr from-purple-600 via-fuchsia-500 to-amber-300 p-0.5 shadow-[0_10px_35px_rgba(168,85,247,0.45)] flex items-center justify-center"
          >
            <div className="w-full h-full rounded-[14px] bg-gradient-to-br from-[#3b0764] via-[#581c87] to-[#1f032e] border border-fuchsia-300/40 flex items-center justify-center relative overflow-hidden">
              <span className="text-2xl sm:text-4xl select-none filter drop-shadow-[0_0_14px_rgba(217,70,239,0.9)]">
                🌸
              </span>
              <div className="absolute bottom-0 right-0 w-8 h-8 bg-amber-300/20 rounded-full blur-sm" />
            </div>
          </motion.div>
        </motion.div>

      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto text-center relative z-10">
        
        {/* Outlined Section Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          className="font-display font-black text-5xl sm:text-7xl md:text-8xl tracking-tight uppercase text-stroke mb-8 drop-shadow-[0_0_20px_rgba(255,255,255,0.15)]"
        >
          ABOUT ME
        </motion.h2>

        {/* Bio Copy */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="space-y-6 text-neutral-300 text-base sm:text-lg md:text-xl font-normal leading-relaxed max-w-2xl mx-auto px-4"
        >
          <p>
            With a core focus on{' '}
            <span className="text-white font-semibold underline decoration-fuchsia-500 underline-offset-4">
              scalable backend architecture
            </span>{' '}
            and intuitive full-stack applications, I turn complex business challenges into resilient digital products.
          </p>
          <p className="text-neutral-400 text-sm sm:text-base">
            As a final year Computer Science engineer at Osun State University, I believe in Alex Hormozi’s mantra:{' '}
            <span className="italic text-neutral-200">"If you don't know what to do, build capacity."</span> I dedicate every day to mastering concurrency (Go), robust backend logic (Python/Django), and mentoring the next generation of builders.
          </p>
          <p className="text-white font-medium text-base sm:text-lg">
            Let's create something extraordinary together! 🚀
          </p>
        </motion.div>

        {/* Action Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="mt-10 flex justify-center"
        >
          <a
            href="#contact"
            className="group relative inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-sm font-bold tracking-wider text-white bg-gradient-to-r from-fuchsia-600 via-purple-600 to-indigo-600 shadow-[0_0_30px_rgba(217,70,239,0.5)] hover:shadow-[0_0_45px_rgba(217,70,239,0.8)] hover:scale-105 active:scale-95 transition-all duration-300 pointer-events-auto"
          >
            <span>CONTACT ME</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};
