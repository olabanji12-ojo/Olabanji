import React, { useState, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { Sparkles, Code2, Database, ArrowDown } from 'lucide-react';
import { marqueeBrands } from '../data/portfolioData';

export const Hero: React.FC = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollY } = useScroll();
  const rawX = useTransform(scrollY, [0, 1200], [0, -450]);
  const smoothX = useSpring(rawX, { stiffness: 80, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { clientX, clientY, currentTarget } = e;
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    const x = ((clientX - left) / width - 0.5) * 20;
    const y = ((clientY - top) / height - 0.5) * 20;
    setMousePosition({ x, y });
  };

  const resetMouse = () => {
    setMousePosition({ x: 0, y: 0 });
  };

  return (
    <section
      id="hero"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetMouse}
      className="relative min-h-screen pt-24 sm:pt-28 pb-12 sm:pb-16 px-4 sm:px-6 flex flex-col justify-between items-center overflow-x-clip"
    >
      {/* Ambient background glow effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] sm:w-[550px] h-[320px] sm:h-[550px] bg-fuchsia-600/15 rounded-full blur-[100px] sm:blur-[140px] pointer-events-none -z-10" />
      <div className="absolute top-1/3 left-1/4 w-[250px] sm:w-[350px] h-[250px] sm:h-[350px] bg-violet-600/15 rounded-full blur-[90px] sm:blur-[120px] pointer-events-none -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-[280px] sm:w-[400px] h-[280px] sm:h-[400px] bg-cyan-500/10 rounded-full blur-[100px] sm:blur-[130px] pointer-events-none -z-10" />

      {/* Top Banner Tag */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-md text-[10px] sm:text-xs font-mono text-neutral-300 mb-6 text-center"
      >
        <span className="w-2 h-2 rounded-full bg-fuchsia-400 animate-pulse flex-shrink-0" />
        <span className="tracking-wider">FULL-STACK ARCHITECT & BUILDER</span>
      </motion.div>

      {/* Main Massive Display Headline */}
      <div className="w-full max-w-6xl mx-auto text-center relative z-10 px-2">
        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="font-display font-extrabold text-4xl sm:text-6xl md:text-8xl lg:text-[106px] tracking-tight uppercase leading-[1.05] sm:leading-[0.95] text-white drop-shadow-[0_10px_35px_rgba(0,0,0,0.8)] break-words"
        >
          HI, I'M OLABANJI
        </motion.h1>

        {/* Sub-bar / Description */}
        <div className="mt-8 sm:mt-10 max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 items-center px-2 sm:px-4">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center md:text-left text-xs sm:text-sm font-semibold tracking-wider text-neutral-400 uppercase leading-relaxed"
          >
            A BUILDER & FULL-STACK ENGINEER HELPING BUSINESSES SCALE THROUGH AUTOMATIONS, VIDEO WORKFLOWS & HIGH-SPEED WEB APPS ⚡
          </motion.div>

          {/* Center 3D Stylized Avatar Container */}
          <motion.div
            animate={{
              x: mousePosition.x,
              y: mousePosition.y,
              rotateY: mousePosition.x * 0.8,
              rotateX: -mousePosition.y * 0.8,
            }}
            transition={{ type: 'spring', stiffness: 120, damping: 15 }}
            className="relative flex justify-center items-center py-4 sm:py-2"
          >
            <div className="absolute inset-0 m-auto w-40 h-40 sm:w-56 sm:h-56 rounded-full bg-gradient-to-tr from-fuchsia-500/30 to-violet-500/30 blur-2xl animate-pulse-glow" />

            {/* 3D Character / Avatar Wrapper */}
            <div className="relative w-40 h-40 sm:w-52 sm:h-52 rounded-3xl p-1 bg-gradient-to-b from-white/20 via-white/5 to-transparent border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.7)] group">
              <div className="w-full h-full rounded-[22px] overflow-hidden bg-neutral-900 flex items-center justify-center relative">
                <img
                  src="/portfolio-image.jpg"
                  alt="Olabanji Ojo"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => {
                    (e.target as HTMLElement).style.display = 'none';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-2 left-2 right-2 flex justify-between items-center text-[9px] sm:text-[10px] font-mono text-neutral-300 px-2 py-1 bg-black/60 backdrop-blur-md rounded-lg border border-white/10">
                  <span className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                    Online
                  </span>
                  <span>@olabanji</span>
                </div>
              </div>

              {/* Floating Pill Badges around avatar */}
              <motion.div
                animate={{ y: [-4, 4, -4] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-2 sm:-top-3 -right-2 sm:-right-6 px-2.5 sm:px-3 py-1 rounded-full bg-[#181a24] border border-white/20 shadow-lg text-[9px] sm:text-[10px] font-mono text-fuchsia-300 flex items-center gap-1 z-10"
              >
                <Code2 className="w-3 h-3 text-fuchsia-400" />
                Go • Python
              </motion.div>

              <motion.div
                animate={{ y: [4, -4, 4] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-2 sm:-bottom-3 -left-2 sm:-left-6 px-2.5 sm:px-3 py-1 rounded-full bg-[#181a24] border border-white/20 shadow-lg text-[9px] sm:text-[10px] font-mono text-cyan-300 flex items-center gap-1 z-10"
              >
                <Database className="w-3 h-3 text-cyan-400" />
                React • APIs
              </motion.div>
            </div>
          </motion.div>

          {/* Right Action / Contact Hook */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col items-center md:items-end gap-3 text-center md:text-right"
          >
            <div className="text-xs font-mono text-neutral-400">
              <span className="text-white font-bold">5+</span> PRODUCTION PROJECTS
              <br />
              <span className="text-white font-bold">100%</span> CODE RIGOR
            </div>
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-bold tracking-wider text-white transition-all duration-300 hover:scale-105"
            >
              <span>EXPLORE WORK</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </a>
          </motion.div>
        </div>
      </div>

      {/* Dynamic Scroll-Linked Ticker Strip */}
      <div className="w-full mt-10 sm:mt-14 pt-6 sm:pt-8 border-t border-white/10">
        <div className="max-w-7xl mx-auto overflow-hidden relative">
          <div className="absolute left-0 top-0 bottom-0 w-12 sm:w-20 bg-gradient-to-r from-[#08090C] to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-12 sm:w-20 bg-gradient-to-l from-[#08090C] to-transparent z-10 pointer-events-none" />

          <motion.div
            style={{ x: smoothX }}
            className="flex gap-4 sm:gap-6 items-center whitespace-nowrap cursor-default will-change-transform"
          >
            {[...marqueeBrands, ...marqueeBrands, ...marqueeBrands].map((item, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2.5 sm:gap-3 px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-xl sm:rounded-2xl bg-white/[0.03] border border-white/8 text-neutral-300 text-[11px] sm:text-xs font-mono tracking-widest uppercase hover:border-fuchsia-500/40 hover:bg-white/[0.06] transition-colors flex-shrink-0"
              >
                <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-fuchsia-400" />
                <span className="font-bold text-white">{item.name}</span>
                <span className="text-neutral-500">•</span>
                <span className="text-neutral-400">{item.role}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
