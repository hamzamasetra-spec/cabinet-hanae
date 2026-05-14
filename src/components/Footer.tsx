import React from 'react';
import { Instagram, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-scroll';
import { useLanguage } from '../i18n/LanguageContext';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { t } = useLanguage();

  return (
    <footer className="bg-brand-dark text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex items-center">
              <img src="/logoha.png" alt="" style={{ height: '120px', width: 'auto', backgroundColor: 'white', borderRadius: '12px', padding: '8px' }} />
            </div>
            <p className="text-brand-light/80 text-sm leading-relaxed font-medium">
              {t.footer.bio}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-6 tracking-wide">{t.footer.links}</h4>
            <ul className="space-y-4">
              {[t.nav.home, t.nav.about, t.nav.services].map((link, idx) => {
                const targets = ['hero', 'about', 'services'];
                return (
                  <li key={idx}>
                    <Link 
                      to={targets[idx]} 
                      smooth={true} 
                      duration={500}
                      className="text-brand-light/80 hover:text-white transition-colors cursor-pointer text-sm font-medium relative group"
                    >
                      {link}
                      <span className="absolute -bottom-1 rtl:right-0 ltr:left-0 w-0 h-0.5 bg-brand-primary transition-all group-hover:w-full"></span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="font-bold text-lg mb-6 tracking-wide">{t.footer.contact}</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 rtl:space-x-reverse text-sm text-brand-light/80">
                <MapPin className="w-5 h-5 text-white flex-shrink-0" />
                <span className="font-medium text-start leading-relaxed">{t.contact.address}</span>
              </li>
              <li className="flex items-center space-x-3 rtl:space-x-reverse text-sm text-brand-light/80">
                <Phone className="w-5 h-5 text-white flex-shrink-0" />
                <span className="font-medium" dir="ltr">05 39 43 47 09</span>
              </li>
              <li className="flex items-center space-x-3 rtl:space-x-reverse text-sm text-brand-light/80">
                <Mail className="w-5 h-5 text-white flex-shrink-0" />
                <span className="font-medium">Hanaetiar.psy@gmail.com</span>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-bold text-lg mb-6 tracking-wide">{t.footer.follow}</h4>
            <div className="flex items-center gap-4">
              <a 
                href="https://www.instagram.com/hanae.tiar" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-white text-brand-dark hover:bg-brand-primary hover:text-white transition-all shadow-sm hover:shadow-md"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a 
                href="tel:0539434709" 
                className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-white text-brand-dark hover:bg-brand-primary hover:text-white transition-all shadow-sm hover:shadow-md"
              >
                <Phone className="w-5 h-5" />
              </a>
              <a 
                href="mailto:Hanaetiar.psy@gmail.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-white text-brand-dark hover:bg-brand-primary hover:text-white transition-all shadow-sm hover:shadow-md"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

        </div>

        <div className="pt-8 border-t border-white/10 text-center md:flex md:justify-between md:text-left items-center">
          <p className="text-brand-light/60 text-sm mb-4 md:mb-0 font-medium">
            &copy; {currentYear} {t.footer.copyright}
          </p>
          <div className="flex justify-center space-x-6 rtl:space-x-reverse text-sm text-brand-light/60 font-medium">
            <span className="cursor-pointer hover:text-white transition-colors">{t.footer.legal}</span>
            <span className="cursor-pointer hover:text-white transition-colors">{t.footer.privacy}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
