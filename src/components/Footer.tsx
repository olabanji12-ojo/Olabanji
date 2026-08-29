import React from 'react';
import { personalInfo } from '../data/portfolioData';
import { ArrowUp } from 'lucide-react';
import { FaGithub, FaLinkedin, FaTwitter, FaReact, FaPython, FaDocker } from 'react-icons/fa';
import { SiGo, SiTypescript, SiPostgresql, SiMongodb, SiDjango, SiTailwindcss } from 'react-icons/si';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const techStackIcons = [
    { name: 'Golang', icon: SiGo, color: 'text-cyan-400 border-cyan-500/30 bg-cyan-500/10' },
    { name: 'Python', icon: FaPython, color: 'text-amber-400 border-amber-500/30 bg-amber-500/10' },
    { name: 'Django', icon: SiDjango, color: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10' },
    { name: 'React', icon: FaReact, color: 'text-sky-400 border-sky-500/30 bg-sky-500/10' },
    { name: 'TypeScript', icon: SiTypescript, color: 'text-blue-400 border-blue-500/30 bg-blue-500/10' },
    { name: 'PostgreSQL', icon: SiPostgresql, color: 'text-indigo-400 border-indigo-500/30 bg-indigo-500/10' },
    { name: 'MongoDB', icon: SiMongodb, color: 'text-emerald-500 border-emerald-500/30 bg-emerald-500/10' },
    { name: 'Docker', icon: FaDocker, color: 'text-blue-500 border-blue-500/30 bg-blue-500/10' },
    { name: 'Tailwind CSS', icon: SiTailwindcss, color: 'text-teal-400 border-teal-500/30 bg-teal-500/10' },
  ];

  return (
    <footer className="pt-14 sm:pt-20 pb-8 sm:pb-12 px-4 sm:px-6 border-t border-white/10 relative overflow-x-clip bg-[#06070a]">
      <div className="max-w-6xl mx-auto">
        {/* Main Footer Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-8 sm:gap-12 pb-10 sm:pb-16 border-b border-white/10 items-start">
          
          {/* Left: Giant Name Display */}
          <div className="sm:col-span-2 md:col-span-6">
            <h2 className="font-display font-black text-3xl sm:text-5xl md:text-6xl text-white tracking-tight uppercase leading-none">
              OLABANJI<br />OJO
            </h2>
            <p className="font-mono text-xs text-neutral-400 mt-3 sm:mt-4 max-w-sm">
              Full Stack Engineer & Educator crafting scalable systems and high-capacity digital products.
            </p>
          </div>

          {/* Middle: Socials */}
          <div className="md:col-span-3">
            <h4 className="text-[11px] sm:text-xs font-mono font-bold tracking-widest text-neutral-400 uppercase mb-3 sm:mb-4">
              // SOCIAL
            </h4>
            <ul className="space-y-2.5 font-mono text-xs sm:text-sm">
              <li>
                <a
                  href="https://github.com/olabanji12-ojo"
                  target="_blank"
                  rel="noreferrer"
                  className="text-neutral-300 hover:text-fuchsia-400 transition-colors flex items-center gap-2"
                >
                  <FaGithub className="w-4 h-4" />
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href="https://linkedin.com/in/emmanuel-ojo-656406295"
                  target="_blank"
                  rel="noreferrer"
                  className="text-neutral-300 hover:text-fuchsia-400 transition-colors flex items-center gap-2"
                >
                  <FaLinkedin className="w-4 h-4" />
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noreferrer"
                  className="text-neutral-300 hover:text-fuchsia-400 transition-colors flex items-center gap-2"
                >
                  <FaTwitter className="w-4 h-4" />
                  Twitter / X
                </a>
              </li>
            </ul>
          </div>

          {/* Right: Contact details */}
          <div className="md:col-span-3">
            <h4 className="text-[11px] sm:text-xs font-mono font-bold tracking-widest text-neutral-400 uppercase mb-3 sm:mb-4">
              // CONTACT
            </h4>
            <div className="space-y-2 font-mono text-xs sm:text-sm text-neutral-300">
              <p>
                <a href={`mailto:${personalInfo.email}`} className="hover:text-fuchsia-400 transition-colors break-all">
                  {personalInfo.email}
                </a>
              </p>
              <p className="text-neutral-400 text-xs">Lagos, Nigeria • Remote Global</p>
              <button
                onClick={scrollToTop}
                className="mt-3 sm:mt-4 inline-flex items-center gap-2 text-xs font-mono text-neutral-400 hover:text-white transition-colors"
              >
                <ArrowUp className="w-3.5 h-3.5" />
                Back to Top
              </button>
            </div>
          </div>
        </div>

        {/* Real Tech Stack Badges Strip */}
        <div className="pt-8 sm:pt-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {techStackIcons.map((tech) => {
              const IconComp = tech.icon;
              return (
                <div
                  key={tech.name}
                  className={`flex items-center gap-1.5 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-lg sm:rounded-xl border backdrop-blur-md transition-all duration-300 hover:scale-105 ${tech.color}`}
                  title={tech.name}
                >
                  <IconComp className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  <span className="font-mono text-[10px] sm:text-xs font-semibold">{tech.name}</span>
                </div>
              );
            })}
          </div>

          <div className="text-[11px] sm:text-xs font-mono text-neutral-500 text-center sm:text-right">
            © {new Date().getFullYear()} Olabanji Ojo. Crafted with precision & capacity.
          </div>
        </div>
      </div>
    </footer>
  );
};
