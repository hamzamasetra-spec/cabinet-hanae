import React, { useState } from 'react';
import { MapPin, Phone, Mail, Instagram, Send } from 'lucide-react';
import { motion } from 'framer-motion';
import { useLanguage } from '../i18n/LanguageContext';

export default function Contact() {
  const { t, lang } = useLanguage();
  const [formData, setFormData] = useState({ name: '', phone: '', service: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(t.contact.formSuccess);
  };

  return (
    <section id="contact" className="py-24 bg-brand-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-brand-primary uppercase tracking-wider mb-2">{t.contact.label}</h2>
          <h3 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">{t.contact.title}</h3>
          <div className="w-20 h-1 bg-brand-primary mx-auto rounded-full"></div>
        </div>

        <div className="flex flex-col lg:flex-row gap-16">
          
          {/* Contact Details & Map */}
          <div className="w-full lg:w-1/2 space-y-8">
            <motion.div 
              initial={{ opacity: 0, x: lang === 'ar' ? 20 : -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="flex items-start space-x-4 rtl:space-x-reverse">
                <div className="bg-white p-3 rounded-xl text-brand-primary shadow-sm border border-gray-100 flex-shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div className="pt-1 text-start">
                  <h4 className="font-bold text-gray-900 text-xl mb-1">{t.contact.addressLabel}</h4>
                  <p className="text-gray-600 font-medium">
                    {t.contact.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4 rtl:space-x-reverse">
                <div className="bg-white p-3 rounded-xl text-brand-primary shadow-sm border border-gray-100 flex-shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div className="pt-1 text-start">
                  <h4 className="font-bold text-gray-900 text-xl mb-1">{t.contact.phoneLabel}</h4>
                  <p className="text-gray-600 font-medium" dir="ltr">05 39 43 47 09</p>
                  <p className="text-gray-600 font-medium" dir="ltr">06 63 35 05 18</p>
                </div>
              </div>

              <div className="flex items-start space-x-4 rtl:space-x-reverse">
                <div className="bg-white p-3 rounded-xl text-brand-primary shadow-sm border border-gray-100 flex-shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div className="pt-1 text-start">
                  <h4 className="font-bold text-gray-900 text-xl mb-1">{t.contact.emailLabel}</h4>
                  <p className="text-gray-600 font-medium">Hanaetiar.psy@gmail.com</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <a 
                  href="https://www.instagram.com/hanae.tiar" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center space-x-3 rtl:space-x-reverse text-brand-primary hover:text-brand-dark transition-colors font-bold group"
                >
                  <div className="bg-white p-3 rounded-xl shadow-sm border border-gray-100 group-hover:border-brand-primary/30 group-hover:shadow-md transition-all">
                    <Instagram className="w-6 h-6" />
                  </div>
                  <span className="text-lg">@Hanae.tiar</span>
                </a>
              </div>
            </motion.div>

            {/* Google Map */}
            <motion.div 
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               className="w-full h-80 rounded-3xl overflow-hidden shadow-lg border border-gray-100"
            >
              <iframe 
                src="https://www.openstreetmap.org/export/embed.html?bbox=-5.8450%2C35.7600%2C-5.8050%2C35.7900&layer=mapnik&marker=35.7738%2C-5.8248" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                title="Cabinet Psycho-Essence - Avenue Moulay Rachid, Tanger"
              ></iframe>
            </motion.div>
          </div>

          {/* Form Side */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/2 bg-white p-8 md:p-10 rounded-[2rem] shadow-xl border border-gray-100"
          >
            <h4 className="text-3xl font-bold text-gray-900 mb-8">{t.contact.formTitle}</h4>
            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">{t.contact.formName}</label>
                <input 
                  type="text" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-5 py-4 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-brand-primary focus:border-brand-primary outline-none transition-all"
                  placeholder={t.contact.formNamePlaceholder}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">{t.contact.formPhone}</label>
                <input 
                  type="tel" 
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className="w-full px-5 py-4 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-brand-primary focus:border-brand-primary outline-none transition-all text-start"
                  placeholder={t.contact.formPhonePlaceholder}
                  dir={lang === 'ar' ? 'rtl' : 'ltr'}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">{t.contact.formService}</label>
                <select 
                  value={formData.service}
                  onChange={(e) => setFormData({...formData, service: e.target.value})}
                  className={`w-full px-5 py-4 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-brand-primary focus:border-brand-primary outline-none transition-all ${formData.service ? 'text-gray-900' : 'text-gray-500'}`}
                  required
                >
                  <option value="" disabled>{t.contact.formServicePlaceholder}</option>
                  <option value="psychotherapie">{t.contact.formServiceOptions.psy}</option>
                  <option value="bilan">{t.contact.formServiceOptions.neuro}</option>
                  <option value="enfant">{t.contact.formServiceOptions.enfant}</option>
                  <option value="autre">{t.contact.formServiceOptions.autre}</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">{t.contact.formMessage}</label>
                <textarea 
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="w-full px-5 py-4 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-brand-primary focus:border-brand-primary outline-none transition-all resize-none"
                  placeholder={t.contact.formMessagePlaceholder}
                ></textarea>
              </div>

              <button 
                type="submit"
                className="w-full bg-brand-primary text-white py-4 rounded-xl font-bold text-lg flex items-center justify-center space-x-2 rtl:space-x-reverse hover:bg-brand-dark hover:scale-[1.02] transition-all shadow-lg"
              >
                <span>{t.contact.formSubmit}</span>
                <Send className="w-5 h-5 rtl:-scale-x-100" />
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
