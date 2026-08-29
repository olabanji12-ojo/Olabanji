import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id="about" className="relative py-20 sm:py-32 px-4 sm:px-6 overflow-x-clip">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[550px] h-[300px] sm:h-[550px] bg-fuchsia-600/15 rounded-full blur-[90px] sm:blur-[140px] pointer-events-none -z-10" />
      <div className="absolute top-1/3 left-1/4 w-[200px] sm:w-[350px] h-[200px] sm:h-[350px] bg-violet-600/15 rounded-full blur-[80px] sm:blur-[130px] pointer-events-none -z-10" />

      {/* 3D Floating Elements Container */}
      <div className="absolute inset-0 max-w-5xl mx-auto pointer-events-none z-20">
        
        {/* 1. Chrome 4-Point Star (Top Left) */}
        <motion.div
          initial={{ opacity: 0, scale: 0, x: -30, y: -30 }}
          whileInView={{ opacity: 1, scale: 1, x: 0, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="absolute top-4 left-2 sm:top-14 sm:left-8"
        >
          <motion.div
            animate={{
              y: [-6, 6, -6],
              rotate: [0, 8, 0],
            }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="w-10 h-10 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-xl sm:rounded-2xl bg-gradient-to-tr from-slate-200 via-white to-slate-400 p-0.5 shadow-[0_8px_25px_rgba(255,255,255,0.2)] flex items-center justify-center"
          >
            <div className="w-full h-full rounded-[10px] sm:rounded-[14px] bg-gradient-to-b from-[#1c2030] to-[#0d101a] border border-white/40 flex items-center justify-center relative overflow-hidden">
              <span className="text-base sm:text-2xl md:text-3xl select-none filter drop-shadow-[0_0_10px_rgba(255,255,255,0.8)]">
                ✦
              </span>
              <div className="absolute -top-4 -left-4 w-8 h-8 bg-white/30 rounded-full blur-md" />
            </div>
          </motion.div>
        </motion.div>

        {/* 2. Glossy Purple Crystal Cube (Top Right) */}
        <motion.div
          initial={{ opacity: 0, scale: 0, x: 30, y: -30 }}
          whileInView={{ opacity: 1, scale: 1, x: 0, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="absolute top-4 right-2 sm:top-16 sm:right-8"
        >
          <motion.div
            animate={{
              y: [6, -6, 6],
              rotate: [0, -10, 0],
            }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="w-10 h-10 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-xl sm:rounded-2xl bg-gradient-to-tr from-fuchsia-600 via-purple-500 to-indigo-400 p-0.5 shadow-[0_8px_25px_rgba(192,38,211,0.35)] flex items-center justify-center"
          >
            <div className="w-full h-full rounded-[10px] sm:rounded-[14px] bg-gradient-to-br from-[#2e1065] via-[#4c1d95] to-[#1e1b4b] border border-fuchsia-400/40 flex items-center justify-center relative overflow-hidden">
              <span className="text-base sm:text-2xl md:text-3xl select-none filter drop-shadow-[0_0_10px_rgba(217,70,239,0.9)]">
                🧊
              </span>
              <div className="absolute -bottom-3 -right-3 w-8 h-8 bg-fuchsia-400/40 rounded-full blur-md" />
            </div>
          </motion.div>
        </motion.div>

        {/* 3. Glossy 3D Red Heart (Bottom Left) */}
        <motion.div
          initial={{ opacity: 0, scale: 0, x: -30, y: 30 }}
          whileInView={{ opacity: 1, scale: 1, x: 0, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="absolute bottom-4 left-2 sm:bottom-12 sm:left-10"
        >
          <motion.div
            animate={{
              y: [-6, 6, -6],
              rotate: [0, -6, 0],
            }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
            className="w-10 h-10 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-xl sm:rounded-2xl bg-gradient-to-tr from-rose-600 via-red-500 to-pink-400 p-0.5 shadow-[0_8px_25px_rgba(244,63,94,0.35)] flex items-center justify-center"
          >
            <div className="w-full h-full rounded-[10px] sm:rounded-[14px] bg-gradient-to-br from-[#4c0519] via-[#881337] to-[#1f030a] border border-rose-400/40 flex items-center justify-center relative overflow-hidden">
              <span className="text-base sm:text-2xl md:text-3xl select-none filter drop-shadow-[0_0_10px_rgba(244,63,94,0.9)]">
                ❤️
              </span>
            </div>
          </motion.div>
        </motion.div>

        {/* 4. 3D Clay Flower (Bottom Right) */}
        <motion.div
          initial={{ opacity: 0, scale: 0, x: 30, y: 30 }}
          whileInView={{ opacity: 1, scale: 1, x: 0, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="absolute bottom-4 right-2 sm:bottom-14 sm:right-10"
        >
          <motion.div
            animate={{
              y: [6, -6, 6],
              rotate: [0, 10, 0],
            }}
            transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
            className="w-10 h-10 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-xl sm:rounded-2xl bg-gradient-to-tr from-purple-600 via-fuchsia-500 to-amber-300 p-0.5 shadow-[0_8px_25px_rgba(168,85,247,0.35)] flex items-center justify-center"
          >
            <div className="w-full h-full rounded-[10px] sm:rounded-[14px] bg-gradient-to-br from-[#3b0764] via-[#581c87] to-[#1f032e] border border-fuchsia-300/40 flex items-center justify-center relative overflow-hidden">
              <span className="text-base sm:text-2xl md:text-3xl select-none filter drop-shadow-[0_0_10px_rgba(217,70,239,0.9)]">
                🌸
              </span>
            </div>
          </motion.div>
        </motion.div>

      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto text-center relative z-10 px-2 sm:px-4">
        
        {/* Outlined Section Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="font-display font-black text-4xl sm:text-6xl md:text-8xl tracking-tight uppercase text-stroke mb-6 sm:mb-8 drop-shadow-[0_0_20px_rgba(255,255,255,0.15)]"
        >
          ABOUT ME
        </motion.h2>

        {/* Bio Copy */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="space-y-4 sm:space-y-6 text-neutral-300 text-sm sm:text-lg md:text-xl font-normal leading-relaxed max-w-2xl mx-auto px-2 sm:px-4"
        >
          <p>
            With a core focus on{' '}
            <span className="text-white font-semibold underline decoration-fuchsia-500 underline-offset-4">
              scalable backend architecture
            </span>{' '}
            and intuitive full-stack applications, I turn complex business challenges into resilient digital products.
          </p>
          <p className="text-neutral-400 text-xs sm:text-base">
            As a final year Computer Science engineer at Osun State University, I believe in Alex Hormozi’s mantra:{' '}
            <span className="italic text-neutral-200">"If you don't know what to do, build capacity."</span> I dedicate every day to mastering concurrency (Go), robust backend logic (Python/Django), and mentoring the next generation of builders.
          </p>
          <p className="text-white font-medium text-sm sm:text-lg">
            Let's create something extraordinary together! 🚀
          </p>
        </motion.div>

        {/* Action Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="mt-8 sm:mt-10 flex justify-center"
        >
          <a
            href="#contact"
            className="group relative inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-3.5 rounded-full text-xs sm:text-sm font-bold tracking-wider text-white bg-gradient-to-r from-fuchsia-600 via-purple-600 to-indigo-600 shadow-[0_0_30px_rgba(217,70,239,0.5)] hover:shadow-[0_0_45px_rgba(217,70,239,0.8)] hover:scale-105 active:scale-95 transition-all duration-300 pointer-events-auto"
          >
            <span>CONTACT ME</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};
