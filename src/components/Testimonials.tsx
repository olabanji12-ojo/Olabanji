import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { Star } from 'lucide-react';
import { testimonialsData } from '../data/portfolioData';

export const Testimonials: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Top row moves left on scroll down
  const topRawX = useTransform(scrollYProgress, [0, 1], [100, -250]);
  const topSmoothX = useSpring(topRawX, { stiffness: 70, damping: 20 });

  // Bottom row moves right on scroll down
  const bottomRawX = useTransform(scrollYProgress, [0, 1], [-250, 100]);
  const bottomSmoothX = useSpring(bottomRawX, { stiffness: 70, damping: 20 });

  const firstRow = testimonialsData.slice(0, 3);
  const secondRow = testimonialsData.slice(3, 6);

  return (
    <section ref={sectionRef} id="testimonials" className="py-16 sm:py-28 px-3 sm:px-6 relative overflow-x-clip">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] sm:w-[700px] h-[320px] sm:h-[700px] bg-fuchsia-600/10 rounded-full blur-[100px] sm:blur-[170px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-12 sm:mb-16 px-2">
          <span className="text-[11px] sm:text-xs font-mono font-bold tracking-widest text-fuchsia-400 uppercase">
            // SOCIAL PROOF & REVIEWS
          </span>
          <h2 className="font-display font-black text-3xl sm:text-6xl md:text-7xl tracking-tight text-white flex items-center justify-center gap-2 sm:gap-3 mt-2">
            <span>What People Are Saying</span>
            <span className="text-2xl sm:text-5xl">😍</span>
          </h2>
          <p className="text-neutral-400 text-xs sm:text-sm font-mono mt-3 max-w-lg mx-auto">
            Feedback from engineering leads, startup founders, and students I've mentored.
          </p>
        </div>

        {/* Dual Moving Rows */}
        <div className="space-y-4 sm:space-y-6">
          
          {/* Row 1: Moving to the Left */}
          <div className="overflow-hidden py-2 -mx-3 sm:-mx-4 px-3 sm:px-4">
            <motion.div
              style={{ x: topSmoothX }}
              className="flex gap-4 sm:gap-6 w-max cursor-grab active:cursor-grabbing will-change-transform"
            >
              {[...firstRow, ...firstRow].map((t, idx) => (
                <div
                  key={`${t.id}-${idx}`}
                  className="w-[280px] sm:w-[360px] md:w-[420px] p-5 sm:p-7 rounded-2xl sm:rounded-3xl bg-[#0E1018]/90 border border-white/10 hover:border-fuchsia-500/50 backdrop-blur-xl flex flex-col justify-between shadow-2xl transition-all duration-300 hover:scale-[1.02] flex-shrink-0"
                >
                  <div>
                    <div className="flex items-center gap-1 text-amber-400 mb-3 sm:mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                      ))}
                    </div>
                    <p className="text-neutral-200 text-xs sm:text-sm leading-relaxed italic line-clamp-4">
                      "{t.quote}"
                    </p>
                  </div>

                  <div className="flex items-center gap-3 sm:gap-4 mt-5 sm:mt-6 pt-4 sm:pt-5 border-t border-white/10">
                    <img
                      src={t.avatarUrl}
                      alt={t.name}
                      className="w-9 h-9 sm:w-11 sm:h-11 rounded-full object-cover border-2 border-fuchsia-500/40"
                    />
                    <div>
                      <h3 className="font-display font-bold text-xs sm:text-sm text-white">{t.name}</h3>
                      <p className="text-[11px] sm:text-xs text-neutral-400 font-mono">{t.role}</p>
                      <p className="text-[10px] sm:text-[11px] text-fuchsia-400 font-mono font-medium">{t.company}</p>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Row 2: Moving to the Right */}
          <div className="overflow-hidden py-2 -mx-3 sm:-mx-4 px-3 sm:px-4">
            <motion.div
              style={{ x: bottomSmoothX }}
              className="flex gap-4 sm:gap-6 w-max cursor-grab active:cursor-grabbing will-change-transform"
            >
              {[...secondRow, ...secondRow].map((t, idx) => (
                <div
                  key={`${t.id}-${idx}`}
                  className="w-[280px] sm:w-[360px] md:w-[420px] p-5 sm:p-7 rounded-2xl sm:rounded-3xl bg-[#0E1018]/90 border border-white/10 hover:border-cyan-500/50 backdrop-blur-xl flex flex-col justify-between shadow-2xl transition-all duration-300 hover:scale-[1.02] flex-shrink-0"
                >
                  <div>
                    <div className="flex items-center gap-1 text-amber-400 mb-3 sm:mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                      ))}
                    </div>
                    <p className="text-neutral-200 text-xs sm:text-sm leading-relaxed italic line-clamp-4">
                      "{t.quote}"
                    </p>
                  </div>

                  <div className="flex items-center gap-3 sm:gap-4 mt-5 sm:mt-6 pt-4 sm:pt-5 border-t border-white/10">
                    <img
                      src={t.avatarUrl}
                      alt={t.name}
                      className="w-9 h-9 sm:w-11 sm:h-11 rounded-full object-cover border-2 border-cyan-500/40"
                    />
                    <div>
                      <h3 className="font-display font-bold text-xs sm:text-sm text-white">{t.name}</h3>
                      <p className="text-[11px] sm:text-xs text-neutral-400 font-mono">{t.role}</p>
                      <p className="text-[10px] sm:text-[11px] text-cyan-400 font-mono font-medium">{t.company}</p>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};
