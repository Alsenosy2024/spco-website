import { useLanguage } from "@/contexts/LanguageContext";
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";

export default function Footer() {
  const { t, dir } = useLanguage();

  return (
    <footer className="bg-[var(--color-spco-blue)] text-white py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <h2 className="text-3xl font-bold mb-6">SPCO</h2>
            <p className="text-gray-300 max-w-md leading-relaxed">
              {t('hero.subtitle')}
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-xl font-bold mb-6 text-[var(--color-spco-gold)]">
              {t('nav.home')}
            </h3>
            <ul className="space-y-4 text-gray-300">
              <li><a href="#about" className="hover:text-white transition-colors">{t('nav.about')}</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">{t('nav.services')}</a></li>
              <li><a href="#projects" className="hover:text-white transition-colors">{t('nav.projects')}</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div id="contact">
            <h3 className="text-xl font-bold mb-6 text-[var(--color-spco-gold)]">
              {t('nav.contact')}
            </h3>
            <ul className="space-y-4 text-gray-300">
              <li>info@spco.com</li>
              <li>+966 12 345 6789</li>
              <li>Riyadh, Saudi Arabia</li>
            </ul>
            <div className="flex gap-4 mt-6">
              <a href="#" className="text-gray-300 hover:text-[var(--color-spco-gold)]"><Linkedin /></a>
              <a href="#" className="text-gray-300 hover:text-[var(--color-spco-gold)]"><Twitter /></a>
              <a href="#" className="text-gray-300 hover:text-[var(--color-spco-gold)]"><Instagram /></a>
              <a href="#" className="text-gray-300 hover:text-[var(--color-spco-gold)]"><Facebook /></a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center text-gray-400 text-sm">
          {t('footer.rights')}
        </div>
      </div>
    </footer>
  );
}
