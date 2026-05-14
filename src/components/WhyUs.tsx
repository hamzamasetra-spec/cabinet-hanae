import React from 'react';
import { ShieldCheck, HeartHandshake, UserPlus } from 'lucide-react';
import { motion } from 'framer-motion';
import { useLanguage } from '../i18n/LanguageContext';

export default function WhyUs() {
  const { t } = useLanguage();

  const iconMapping = [HeartHandshake, ShieldCheck, UserPlus];

  return (
    <section className="py-20 bg-brand-primary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          {t.whyus.items.map((feature: any, idx: number) => {
            const Icon = iconMapping[idx];
            return (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.2 }}
                className="flex flex-col items-center"
              >
                <div className="bg-white/10 w-20 h-20 rounded-full flex items-center justify-center mb-6 backdrop-blur-sm border border-white/20">
                  <Icon className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                <p className="text-brand-light/90 font-medium leading-relaxed max-w-xs mx-auto">
                  {feature.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
