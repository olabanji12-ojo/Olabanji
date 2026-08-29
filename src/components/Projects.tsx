import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, ArrowUpRight, ChevronDown } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { projectsData } from '../data/portfolioData';

export const Projects: React.FC = () => {
  const [activeProjectId, setActiveProjectId] = useState<string | null>(projectsData[0].id);

  const toggleProject = (id: string) => {
    setActiveProjectId(activeProjectId === id ? null : id);
  };

  return (
    <section id="projects" className="py-28 px-4 sm:px-6 relative">
      <div className="max-w-6xl mx-auto">
        {/* Outlined Section Title matching video */}
        <div className="text-center mb-16">
          <span className="text-xs font-mono font-bold tracking-widest text-fuchsia-400 uppercase">
            // SELECTED CASE STUDIES
          </span>
          <h2 className="font-display font-black text-6xl sm:text-7xl md:text-8xl tracking-tight uppercase text-stroke mt-2">
            PROJECTS
          </h2>
        </div>

        {/* Project Accordion Rows List */}
        <div className="flex flex-col gap-5">
          {projectsData.map((proj, idx) => {
            const isActive = activeProjectId === proj.id;
            return (
              <motion.div
                key={proj.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className={`rounded-3xl border transition-all duration-400 overflow-hidden ${isActive
                  ? 'bg-[#12141F] border-fuchsia-500/40 shadow-[0_15px_40px_rgba(0,0,0,0.6)]'
                  : 'bg-[#0E1018]/60 border-white/8 hover:border-white/20 hover:bg-[#12141F]/60'
                  }`}
              >
                {/* Header Row Bar */}
                <div
                  onClick={() => toggleProject(proj.id)}
                  className="p-6 sm:p-8 flex items-center justify-between gap-4 cursor-pointer select-none"
                >
                  <div className="flex items-center gap-4 sm:gap-8">
                    <span className="font-display font-black text-2xl sm:text-4xl text-neutral-400 group-hover:text-white">
                      {proj.num}
                    </span>
                    <div>
                      <div className="flex items-center gap-3">
                        <h3 className="font-display font-bold text-xl sm:text-3xl text-white tracking-tight">
                          {proj.title}
                        </h3>
                        <span className="hidden sm:inline-block text-[10px] font-mono uppercase px-2.5 py-1 rounded-full bg-white/10 text-fuchsia-300 border border-white/10">
                          {proj.category}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-neutral-400 font-mono mt-1 hidden md:block">
                        {proj.tech.slice(0, 4).join(' • ')}
                      </p>
                    </div>
                  </div>

                  {/* Actions on right */}
                  <div className="flex items-center gap-3">
                    {proj.liveUrl && proj.liveUrl !== '#' && (
                      <a
                        href={proj.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold font-mono tracking-wider text-white bg-white/10 hover:bg-fuchsia-600 hover:shadow-[0_0_20px_rgba(217,70,239,0.5)] border border-white/15 transition-all"
                      >
                        <span>LIVE PROJECT</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                    <button
                      className={`w-9 h-9 rounded-full flex items-center justify-center border border-white/15 text-white transition-transform duration-300 ${isActive ? 'rotate-180 bg-white/10' : 'bg-transparent'
                        }`}
                      aria-label="Toggle preview"
                    >
                      <ChevronDown className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Expanded Multi-Image Gallery & Project Info */}
                <AnimatePresence>
                  {isActive && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.35, ease: 'easeInOut' }}
                      className="border-t border-white/10 px-6 sm:px-8 pb-8 pt-6"
                    >
                      {/* Description & Links */}
                      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                        <div className="lg:col-span-2">
                          <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
                            {proj.desc}
                          </p>
                          <div className="flex flex-wrap gap-2 mt-4">
                            {proj.tech.map((t) => (
                              <span
                                key={t}
                                className="px-3 py-1 rounded-lg bg-black/40 border border-white/10 text-neutral-300 text-xs font-mono"
                              >
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="flex flex-col sm:flex-row lg:flex-col justify-end gap-3">
                          {proj.githubUrl && (
                            <a
                              href={proj.githubUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-xs font-semibold text-white transition-colors border border-white/10"
                            >
                              <FaGithub className="w-4 h-4" />
                              <span>View Source Code</span>
                            </a>
                          )}
                          {proj.liveUrl && proj.liveUrl !== '#' && (
                            <a
                              href={proj.liveUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-fuchsia-600 to-violet-600 text-xs font-bold text-white shadow-lg transition-all hover:scale-102"
                            >
                              <ExternalLink className="w-4 h-4" />
                              <span>Open Live Preview</span>
                            </a>
                          )}
                        </div>
                      </div>

                      {/* Multi-image preview cards matching video */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 pt-2">
                        {proj.images.map((imgUrl, imgIdx) => (
                          <div
                            key={imgIdx}
                            className="group/img relative rounded-2xl overflow-hidden aspect-video bg-neutral-900 border border-white/10 shadow-lg"
                          >
                            <img
                              src={imgUrl}
                              alt={`${proj.title} screenshot ${imgIdx + 1}`}
                              className="w-full h-full object-cover group-hover/img:scale-105 transition-transform duration-500"
                              onError={(e) => {
                                (e.target as HTMLElement).style.display = 'none';
                              }}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover/img:opacity-100 transition-opacity flex items-end p-3">
                              <span className="text-[11px] font-mono text-white font-medium">
                                Preview {imgIdx + 1}
                              </span>
                            </div>
                          </div>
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
