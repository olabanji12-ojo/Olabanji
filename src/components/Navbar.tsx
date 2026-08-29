import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Menu, X, Sparkles } from 'lucide-react';

interface NavbarProps {
  onContactClick?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onContactClick }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

      const sections = ['hero', 'about', 'services', 'projects', 'testimonials', 'contact'];
      const current = sections.find((section) => {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          return rect.top <= 200 && rect.bottom >= 200;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'ABOUT', href: '#about' },
    { name: 'SERVICES', href: '#services' },
    { name: 'PROJECTS', href: '#projects' },
    { name: 'REVIEWS', href: '#testimonials' },
    { name: 'CONTACT', href: '#contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 flex justify-center px-3 sm:px-4 pt-3 sm:pt-6 pointer-events-none">
        <motion.nav
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className={`pointer-events-auto w-full max-w-5xl rounded-full transition-all duration-300 ${
            scrolled
              ? 'bg-[#0e1017]/90 backdrop-blur-xl border border-white/12 shadow-[0_10px_35px_rgba(0,0,0,0.6)] py-2 sm:py-2.5 px-3.5 sm:px-6'
              : 'bg-[#121520]/75 backdrop-blur-md border border-white/10 py-2.5 sm:py-3 px-4 sm:px-7'
          }`}
        >
          <div className="flex items-center justify-between">
            {/* Logo / Brand Tag */}
            <a
              href="#hero"
              onClick={(e) => handleNavClick(e, '#hero')}
              className="flex items-center gap-2 group"
            >
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full overflow-hidden border border-fuchsia-500/40 shadow-[0_0_15px_rgba(217,70,239,0.5)] group-hover:scale-105 transition-transform flex items-center justify-center bg-black flex-shrink-0">
                <img src="/favicon.png" alt="Banji Logo" className="w-full h-full object-cover" />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-xs sm:text-base tracking-wider text-white group-hover:text-fuchsia-400 transition-colors">
                  BANJI.DEV
                </span>
                <span className="text-[8px] sm:text-[9px] uppercase tracking-widest text-emerald-400 flex items-center gap-1 font-mono font-medium -mt-0.5">
                  <span className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-emerald-400 animate-ping inline-block" />
                  Available to Build
                </span>
              </div>
            </a>

            {/* Desktop Nav Items */}
            <div className="hidden md:flex items-center gap-1 lg:gap-2">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.replace('#', '');
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`relative px-3.5 py-1.5 text-xs font-semibold tracking-wider transition-all duration-200 rounded-full ${
                      isActive
                        ? 'text-white font-bold'
                        : 'text-neutral-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {link.name}
                    {isActive && (
                      <motion.div
                        layoutId="activeNavPill"
                        className="absolute inset-0 bg-white/10 rounded-full border border-white/15 -z-10"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </a>
                );
              })}
            </div>

            {/* Right Action / CTA Button */}
            <div className="hidden sm:flex items-center gap-3">
              <a
                href="#contact"
                onClick={(e) => {
                  if (onContactClick) onContactClick();
                  handleNavClick(e, '#contact');
                }}
                className="group relative inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold tracking-wider text-white bg-gradient-to-r from-fuchsia-600 via-purple-600 to-indigo-600 shadow-[0_0_20px_rgba(192,38,211,0.4)] hover:shadow-[0_0_30px_rgba(192,38,211,0.7)] hover:scale-105 active:scale-95 transition-all duration-300"
              >
                <span>CONTACT ME</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>

            {/* Mobile Menu Toggle */}
            <div className="md:hidden flex items-center gap-2">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-1.5 rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-colors"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </motion.nav>

        {/* Mobile Drawer Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <>
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setMobileMenuOpen(false)}
                className="pointer-events-auto fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"
              />

              {/* Drawer Modal */}
              <motion.div
                initial={{ opacity: 0, y: -20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                className="pointer-events-auto absolute top-16 left-3 right-3 max-w-sm mx-auto p-4 rounded-2xl bg-[#0e1017]/98 backdrop-blur-2xl border border-white/15 shadow-2xl flex flex-col gap-2 md:hidden z-50"
              >
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold tracking-wider text-neutral-200 hover:text-white hover:bg-white/10 transition-colors"
                  >
                    <span>{link.name}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-50" />
                  </a>
                ))}
                <div className="pt-2 border-t border-white/10">
                  <a
                    href="#contact"
                    onClick={(e) => {
                      if (onContactClick) onContactClick();
                      handleNavClick(e, '#contact');
                    }}
                    className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-[11px] font-bold tracking-wider text-white bg-gradient-to-r from-fuchsia-600 to-purple-600 shadow-[0_0_20px_rgba(192,38,211,0.5)]"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>LET'S TALK / CONTACT</span>
                  </a>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};
