import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { LanguageSwitcher } from './LanguageSwitcher';
import { useNewsBadge } from './useNewsBadge';

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const [activeSection, setActiveSection] = useState('home');
  const { count: newsCount, markSeen: markNewsSeen } = useNewsBadge();

  // La pastille disparaît dès que le visiteur consulte les actualités
  useEffect(() => {
    if (activeSection === 'actualites') markNewsSeen();
  }, [activeSection, markNewsSeen]);

  const newsBadge = newsCount > 0 && (
    <span
      className="absolute -top-2.5 -right-5 min-w-[22px] h-[18px] px-1.5 flex items-center justify-center text-[10px] font-bold leading-none text-white bg-[#E11D48] rounded-full! shadow-sm animate-pulse"
      aria-label={`${newsCount} nouvelle actualité`}
    >
      +{newsCount}
    </span>
  );

  const handleNav = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  useEffect(() => {
    const sections = ['home', 'about', 'courses', 'actualites', 'contact'];
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -60% 0px',
      threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, observerOptions);

    sections.forEach(sectionId => {
      const element = document.getElementById(sectionId);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <motion.header
      initial={reduceMotion ? false : { y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-8 h-24">
          
          {/* Logo & Signature */}
          <button
            onClick={() => handleNav('home')}
            className="flex items-center text-left cursor-pointer shrink-0 py-2"
            aria-label="Accueil WSA"
          >
            <img
              src="/logo.png"
              alt="WSA - We Engine the Future"
              className="h-16 sm:h-20 w-auto object-contain transition-transform hover:scale-105"
            />
          </button>

          {/* Navigation Links: Accueil, À propos, Formations, Contact */}
          <nav className="hidden md:flex items-center gap-8 text-[15px] font-medium text-slate-700">
            <button
              onClick={() => handleNav('home')}
              className={`transition-colors cursor-pointer relative group ${
                activeSection === 'home' ? 'text-[#29245B]' : 'hover:text-[#29245B]'
              }`}
            >
              Accueil
              <span className={`absolute bottom-0 left-0 h-0.5 bg-[#29245B] transition-all duration-300 ${
                activeSection === 'home' ? 'w-full' : 'w-0 group-hover:w-full'
              }`} />
            </button>

            <button
              onClick={() => handleNav('about')}
              className={`transition-colors cursor-pointer relative group ${
                activeSection === 'about' ? 'text-[#29245B]' : 'hover:text-[#29245B]'
              }`}
            >
              À propos
              <span className={`absolute bottom-0 left-0 h-0.5 bg-[#29245B] transition-all duration-300 ${
                activeSection === 'about' ? 'w-full' : 'w-0 group-hover:w-full'
              }`} />
            </button>

            <button
              onClick={() => handleNav('courses')}
              className={`transition-colors cursor-pointer relative group ${
                activeSection === 'courses' ? 'text-[#29245B]' : 'hover:text-[#29245B]'
              }`}
            >
              Formations
              <span className={`absolute bottom-0 left-0 h-0.5 bg-[#29245B] transition-all duration-300 ${
                activeSection === 'courses' ? 'w-full' : 'w-0 group-hover:w-full'
              }`} />
            </button>

            <button
              onClick={() => handleNav('actualites')}
              className={`transition-colors cursor-pointer relative group ${
                activeSection === 'actualites' ? 'text-[#29245B]' : 'hover:text-[#29245B]'
              }`}
            >
              Actualités
              {newsBadge}
              <span className={`absolute bottom-0 left-0 h-0.5 bg-[#29245B] transition-all duration-300 ${
                activeSection === 'actualites' ? 'w-full' : 'w-0 group-hover:w-full'
              }`} />
            </button>

            <button
              onClick={() => handleNav('contact')}
              className={`transition-colors cursor-pointer relative group ${
                activeSection === 'contact' ? 'text-[#29245B]' : 'hover:text-[#29245B]'
              }`}
            >
              Contact
              <span className={`absolute bottom-0 left-0 h-0.5 bg-[#29245B] transition-all duration-300 ${
                activeSection === 'contact' ? 'w-full' : 'w-0 group-hover:w-full'
              }`} />
            </button>
          </nav>

          {/* Primary CTA */}
          <div className="flex items-center gap-3">
            <LanguageSwitcher />
            <button
              onClick={() => handleNav('contact')}
              className="btn-cta hidden sm:inline-flex px-5 py-2.5 text-sm font-semibold text-[#171717] bg-[#FFE600] hover:bg-[#ebd300] active:scale-[0.98] rounded-[16px] shadow-xs transition-all whitespace-nowrap cursor-pointer"
            >
              S'inscrire
            </button>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-slate-700 hover:text-[#29245B] cursor-pointer"
              aria-label="Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 py-4 space-y-2">
          <button
            onClick={() => handleNav('home')}
            className="w-full text-left px-3 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50 rounded-none"
          >
            Accueil
          </button>
          <button
            onClick={() => handleNav('about')}
            className="w-full text-left px-3 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50 rounded-none"
          >
            À propos
          </button>
          <button
            onClick={() => handleNav('courses')}
            className="w-full text-left px-3 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50 rounded-none"
          >
            Formations
          </button>
          <button
            onClick={() => handleNav('actualites')}
            className="w-full text-left px-3 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50 rounded-none"
          >
            <span className="relative inline-block">
              Actualités
              {newsBadge}
            </span>
          </button>
          <button
            onClick={() => handleNav('contact')}
            className="w-full text-left px-3 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50 rounded-none"
          >
            Contact
          </button>
          <div className="pt-2">
            <button
              onClick={() => handleNav('contact')}
              className="btn-cta w-full py-2.5 text-center text-sm font-semibold text-[#171717] bg-[#FFE600] rounded-[16px]"
            >
              S'inscrire
            </button>
          </div>
        </div>
      )}
    </motion.header>
  );
};
