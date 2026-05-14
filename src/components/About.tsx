import React, { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { motion, useAnimation } from 'framer-motion';
import { useLanguage } from '../i18n/LanguageContext';

const Counter = ({ end, duration = 2 }: { end: number, duration?: number }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const increment = end / (duration * 60);
    const timer = setInterval(() => {
      start += increment;
      if (start > end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 1000 / 60);
    return () => clearInterval(timer);
  }, [end, duration]);

  return <>{count}</>;
};

export default function About() {
  const { t, lang } = useLanguage();

  return (
    <section id="about" className="py-24 bg-brand-gray overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Image Side - Slides from the start direction (left if ltr, right if rtl) */}
          <motion.div 
            initial={{ opacity: 0, x: lang === 'ar' ? 50 : -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/5] max-w-md mx-auto lg:ml-0 lg:mr-0">
              <img 
                src="/about-image.png" 
                alt="Représentation symbolique de la psychologie" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/40 via-transparent to-transparent"></div>
            </div>
            
            {/* Patients badges */}
            <div className={`absolute -bottom-6 ${lang === 'ar' ? '-left-6 lg:-left-12' : '-right-6 lg:-right-12'} bg-white p-6 rounded-2xl shadow-xl max-w-xs border border-gray-100 hidden sm:block`}>
              <div className="flex flex-wrap gap-2 justify-center">
                {t.about.patients.map((patient: string, idx: number) => (
                  <span key={idx} className="bg-brand-light text-brand-dark text-sm font-bold px-4 py-1.5 rounded-full">
                    {patient}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Text Side - Slides from the end direction (right if ltr, left if rtl) */}
          <motion.div 
            initial={{ opacity: 0, x: lang === 'ar' ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full lg:w-1/2"
          >
            <h2 className="text-sm font-bold text-brand-primary uppercase tracking-wider mb-2">{t.about.label}</h2>
            <h3 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">{t.about.title}</h3>
            <h4 className="text-xl text-gray-500 font-medium mb-6">{t.about.subtitle}</h4>
            
            <div className={`w-20 h-1 bg-brand-primary mb-8 rounded-full ${lang === 'ar' ? 'ml-auto' : ''}`}></div>

            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              {t.about.bio}
            </p>

            <div className="grid grid-cols-1 gap-4 mb-10">
              {t.about.credentials.map((cred: string, idx: number) => (
                <div key={idx} className="flex items-center space-x-3 rtl:space-x-reverse">
                  <CheckCircle2 className="w-6 h-6 text-brand-primary flex-shrink-0" />
                  <span className="text-gray-800 font-medium text-lg">{cred}</span>
                </div>
              ))}
            </div>

            {/* Mobile patients badges */}
            <div className="flex sm:hidden flex-wrap gap-2 mb-10">
              {t.about.patients.map((patient: string, idx: number) => (
                <span key={idx} className="bg-brand-light text-brand-dark text-sm font-semibold px-4 py-1.5 rounded-full border border-brand-primary/20">
                  {patient}
                </span>
              ))}
            </div>

            {/* Counter Stats Section */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-gray-200">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-brand-primary mb-1">
                  <Counter end={5} />+
                </div>
                <div className="text-xs sm:text-sm text-gray-500 font-medium uppercase tracking-wide px-2">{t.about.stats.years}</div>
              </div>
              <div className="text-center border-l md:border-r border-gray-200 px-2 lg:px-4">
                <div className="text-3xl md:text-4xl font-bold text-brand-primary mb-1">
                  <Counter end={200} />+
                </div>
                <div className="text-xs sm:text-sm text-gray-500 font-medium uppercase tracking-wide">{t.about.stats.patients}</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-brand-primary mb-1">
                  <Counter end={9} />
                </div>
                <div className="text-xs sm:text-sm text-gray-500 font-medium uppercase tracking-wide">{t.about.stats.specialties}</div>
              </div>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}
