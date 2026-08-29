import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { servicesData } from '../data/portfolioData';

export const Services: React.FC = () => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <section id="services" className="py-16 sm:py-24 px-3.5 sm:px-6 relative">
      <div className="max-w-6xl mx-auto rounded-[28px] sm:rounded-[36px] bg-[#f8f9fc] text-[#0f1117] p-5 sm:p-10 lg:p-16 shadow-[0_25px_70px_rgba(0,0,0,0.5)] border border-white/20 relative overflow-hidden">
        <div className="absolute -top-6 -right-6 sm:-top-10 sm:-right-10 font-display font-black text-7xl sm:text-9xl text-neutral-200/50 select-none pointer-events-none">
          04
        </div>

        {/* Section Heading */}
        <div className="mb-8 sm:mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-neutral-300 pb-6 sm:pb-8">
          <div>
            <span className="text-[11px] sm:text-xs font-mono font-bold tracking-widest text-fuchsia-600 uppercase">
              // WHAT I BRING TO THE TABLE
            </span>
            <h2 className="font-display font-black text-3xl sm:text-5xl md:text-7xl uppercase tracking-tight text-[#08090C] mt-2">
              SERVICES
            </h2>
          </div>
          <p className="text-neutral-600 text-xs sm:text-sm max-w-xs font-mono">
            High-leverage engineering & architectural execution for scalable web systems.
          </p>
        </div>

        {/* Numbered Services Accordion List */}
        <div className="divide-y divide-neutral-200">
          {servicesData.map((service, index) => {
            const isExpanded = expandedIndex === index;
            return (
              <motion.div
                key={service.num}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="py-5 sm:py-8 group cursor-pointer transition-colors"
                onClick={() => toggleAccordion(index)}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex flex-col sm:flex-row items-start sm:items-baseline gap-2 sm:gap-8 flex-1">
                    <span className="font-display font-black text-2xl sm:text-4xl text-fuchsia-600 sm:text-neutral-400 group-hover:text-fuchsia-600 transition-colors">
                      {service.num}
                    </span>
                    <div>
                      <h3 className="font-display font-bold text-lg sm:text-2xl md:text-3xl text-neutral-900 tracking-tight group-hover:text-fuchsia-600 transition-colors leading-snug">
                        {service.title}
                      </h3>
                      <p className="text-neutral-600 text-xs sm:text-base mt-2 max-w-2xl font-sans leading-relaxed">
                        {service.shortDesc}
                      </p>
                    </div>
                  </div>

                  <button
                    className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex-shrink-0 flex items-center justify-center border transition-all duration-300 ${
                      isExpanded
                        ? 'bg-fuchsia-600 text-white border-fuchsia-600 rotate-180'
                        : 'bg-white border-neutral-300 text-neutral-700 group-hover:border-neutral-900'
                    }`}
                    aria-label="Expand service"
                  >
                    <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5" />
                  </button>
                </div>

                {/* Expanded Details */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="overflow-hidden sm:pl-16 pt-4 sm:pt-6"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 pb-4">
                        {service.details.map((detail, dIdx) => (
                          <div key={dIdx} className="flex items-start gap-2 text-xs sm:text-sm font-medium text-neutral-700">
                            <span className="w-1.5 h-1.5 rounded-full bg-fuchsia-600 mt-1.5 flex-shrink-0" />
                            <span>{detail}</span>
                          </div>
                        ))}
                      </div>

                      <div className="flex flex-wrap gap-1.5 sm:gap-2 pt-3 border-t border-neutral-200">
                        {service.techPills.map((pill) => (
                          <span
                            key={pill}
                            className="px-2.5 sm:px-3 py-1 rounded-full bg-neutral-200 text-neutral-800 text-[10px] sm:text-[11px] font-mono font-semibold"
                          >
                            {pill}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
