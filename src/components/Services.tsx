import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Heart, GraduationCap, Palette, HandHeart, Users, Puzzle, Activity, ClipboardList } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export default function Services() {
  const { t } = useLanguage();

  const serviceMedia = [
    // 1. Bilans Neuro — brain scan / MRI abstract blue
    { icon: Brain, img: "https://images.unsplash.com/photo-1507413245164-6160d8298b31?w=600&q=90" },
    // 2. Psychothérapie — calm zen stones / water reflection
    { icon: Heart, img: "https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?w=600&q=90" },
    // 3. Remédiation Cognitive — colorful pencils / books
    { icon: GraduationCap, img: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&q=90" },
    // 4. Art-Thérapie — paint brushes / colorful art
    { icon: Palette, img: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600&q=90" },
    // 5. Soutien Psychologique — calm nature / peaceful path
    { icon: HandHeart, img: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=600&q=90" },
    // 6. Guidance Parentale — warm hands / connected
    { icon: Users, img: "https://images.unsplash.com/photo-1516321497487-e288fb19713f?w=600&q=90" },
    // 7. Autisme — colorful puzzle pieces
    { icon: Puzzle, img: "https://images.unsplash.com/photo-1609220136736-443140cffec6?w=600&q=90" },
    // 8. Neurofeedback — brain waves / EEG abstract
    { icon: Activity, img: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&q=90" },
    // 9. Tests Projectifs — ink blot / writing / pen notebook
    { icon: ClipboardList, img: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=600&q=90" }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } }
  };

  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-brand-primary uppercase tracking-wider mb-2">{t.services.label}</h2>
          <h3 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">{t.services.title}</h3>
          <div className="w-20 h-1 bg-brand-primary mx-auto rounded-full"></div>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {t.serviceItems.map((service: any, idx: number) => {
            const media = serviceMedia[idx];
            const Icon = media.icon;
            
            return (
              <motion.div 
                key={idx}
                variants={itemVariants}
                whileHover={{ y: -8 }}
                itemScope 
                itemType="https://schema.org/MedicalProcedure"
                aria-label={service.ariaLabel}
                className="service-card bg-brand-light/30 rounded-2xl shadow-sm hover:shadow-2xl transition-all duration-300 border border-gray-100 flex flex-col relative overflow-hidden group"
              >
                {/* Top Image Object */}
                <div className="service-card-image-wrapper h-[220px] w-full overflow-hidden shrink-0 relative bg-brand-primary">
                  <img 
                    src={media.img} 
                    alt={service.title} 
                    className="w-full h-full object-cover object-center rounded-t-2xl group-hover:scale-105 transition-transform duration-500 ease-out" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                     <div className="bg-white/20 backdrop-blur-md p-2.5 rounded-xl border border-white/20 text-white">
                        <Icon className="w-6 h-6" />
                     </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-8 flex flex-col grow">
                  <h4 itemProp="name" className="text-xl font-bold text-gray-900 mb-1">{service.title}</h4>
                  
                  {/* Subtle Subtitle */}
                  <p 
                    className="text-sm text-brand-primary font-bold mb-4 opacity-80"
                  >
                    {service.subtitle}
                  </p>
                  
                  <p itemProp="description" className="text-gray-600 font-medium leading-relaxed mt-auto">
                    {service.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
