import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Link } from 'react-scroll';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../i18n/LanguageContext';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { lang, setLang, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: t.nav.home, to: 'hero' },
    { name: t.nav.about, to: 'about' },
    { name: t.nav.services, to: 'services' },
    { name: t.nav.contact, to: 'contact' },
  ];

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        {/* Logo */}
        <Link to="hero" smooth={true} duration={500} className="cursor-pointer flex items-center group">
          <img src="/logoha.png" alt="" style={{ height: '85px', width: 'auto', borderRadius: '12px' }} />
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              smooth={true}
              duration={500}
              spy={true}
              activeClass="text-brand-primary font-semibold relative after:absolute after:-bottom-1 after:left-0 after:w-full after:h-0.5 after:bg-brand-primary"
              className={`cursor-pointer transition-colors relative hover:text-brand-primary ${
                isScrolled ? 'text-gray-700' : 'text-white/90'
              }`}
            >
              {link.name}
            </Link>
          ))}
          
          {/* Lang Toggle */}
           <div className={`flex items-center rounded-full border p-1 ${isScrolled ? 'border-gray-200' : 'border-white/30'}`}>
            <button 
              onClick={() => setLang('fr')}
              className={`px-3 py-1 text-sm rounded-full transition-colors font-medium ${
                lang === 'fr' 
                  ? 'bg-brand-primary text-white' 
                  : `${isScrolled ? 'text-gray-500 hover:text-gray-900' : 'text-white/70 hover:text-white'}`
              }`}
            >
              FR
            </button>
            <button 
              onClick={() => setLang('ar')}
              className={`px-3 py-1 text-sm rounded-full transition-colors font-medium ${
                lang === 'ar' 
                  ? 'bg-brand-primary text-white' 
                  : `${isScrolled ? 'text-gray-500 hover:text-gray-900' : 'text-white/70 hover:text-white'}`
              }`}
            >
              AR
            </button>
          </div>

          <Link
            to="contact"
            smooth={true}
            duration={500}
            className="bg-brand-primary text-white px-5 py-2 rounded-full font-medium hover:bg-brand-dark transition-colors cursor-pointer shadow-md hover:shadow-lg"
          >
            {t.nav.cta}
          </Link>
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden flex items-center space-x-4">
           {/* Mobile Lang Toggle */}
           <div className={`flex items-center rounded-full border p-0.5 ${isScrolled ? 'border-gray-200' : 'border-white/30'}`}>
            <button 
              onClick={() => setLang('fr')}
              className={`px-2 py-1 text-xs rounded-full transition-colors font-medium ${lang === 'fr' ? 'bg-brand-primary text-white' : `${isScrolled ? 'text-gray-500' : 'text-white/80'}`}`}
            >
              FR
            </button>
            <button 
              onClick={() => setLang('ar')}
              className={`px-2 py-1 text-xs rounded-full transition-colors font-medium ${lang === 'ar' ? 'bg-brand-primary text-white' : `${isScrolled ? 'text-gray-500' : 'text-white/80'}`}`}
            >
              AR
            </button>
          </div>
          <button
            className={`${isScrolled ? 'text-gray-900' : 'text-white'}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Slide in from right (in LTR) or left (in RTL) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: lang === 'ar' ? -50 : 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: lang === 'ar' ? -50 : 50 }}
            className="md:hidden absolute top-full left-0 right-0 bg-white border-t border-gray-100 shadow-xl"
          >
            <div className="px-4 py-6 flex flex-col space-y-6">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  smooth={true}
                  duration={500}
                  spy={true}
                  activeClass="text-brand-primary font-bold"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-gray-700 text-lg hover:text-brand-primary cursor-pointer border-b border-gray-50 pb-2"
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="contact"
                smooth={true}
                duration={500}
                onClick={() => setMobileMenuOpen(false)}
                className="bg-brand-primary text-white text-center px-4 py-3 rounded-xl font-medium shadow-md"
              >
                {t.nav.cta}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
