import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { useLanguage } from '../i18n/LanguageContext';

export default function Hero() {
  const { t } = useLanguage();

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1544027993-37dbfe43562a?w=1600&q=80)' }}
      >
        {/* Soft teal gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/95 via-brand-primary/85 to-brand-primary/30"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="max-w-2xl text-white pt-20"
        >
          <motion.div variants={itemVariants} className="mb-6 inline-block">
            <span className="px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-sm font-medium tracking-wide">
              {t.hero.badge}
            </span>
          </motion.div>

          <motion.h1 variants={itemVariants} className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6">
            {t.hero.title}
          </motion.h1>

          <motion.p variants={itemVariants} className="text-lg md:text-xl text-brand-light mb-10 max-w-lg leading-relaxed">
            {t.hero.subtitle}
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4">
            <Link 
              to="contact" 
              smooth={true} 
              duration={500}
              className="px-8 py-4 bg-white text-brand-dark font-bold rounded-full text-center cursor-pointer hover:bg-brand-light transition-colors shadow-xl"
            >
              {t.hero.cta1}
            </Link>
            <Link 
              to="services" 
              smooth={true} 
              duration={500}
              className="px-8 py-4 bg-transparent border-2 border-white/80 text-white font-bold rounded-full text-center cursor-pointer hover:bg-white/10 transition-colors"
            >
              {t.hero.cta2}
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
