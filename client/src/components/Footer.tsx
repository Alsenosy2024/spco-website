import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import { Facebook, Instagram, Linkedin, Twitter, MapPin, Phone, Mail, Send, ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export default function Footer() {
  const { t, dir, language } = useLanguage();
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
    setFormData({ name: '', email: '', message: '' });
  };

  const navLinks = [
    { key: 'nav.home', href: '#home' },
    { key: 'nav.about', href: '#about' },
    { key: 'nav.services', href: '#services' },
    { key: 'nav.projects', href: '#projects' },
  ];

  const socialLinks = [
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Facebook, href: '#', label: 'Facebook' },
  ];

  return (
    <footer id="contact" className="bg-gradient-to-b from-[#1a365d] to-[#0f2744] text-white relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, rgba(255,255,255,0.1) 1px, transparent 0)`,
          backgroundSize: '30px 30px'
        }} />
      </div>

      {/* Contact Section */}
      <div className="container mx-auto px-4 lg:px-8 py-20 relative z-10">
        <div className={`grid grid-cols-1 lg:grid-cols-2 gap-16 ${dir === 'rtl' ? 'lg:grid-flow-dense' : ''}`}>
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: dir === 'rtl' ? 50 : -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className={`${dir === 'rtl' ? 'text-right lg:col-start-2' : 'text-left'}`}
          >
            <span 
              className="text-[#d4a574] font-semibold text-sm uppercase tracking-wider"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              {language === 'ar' ? 'تواصل معنا' : 'Get in Touch'}
            </span>
            <h2 
              className="text-4xl md:text-5xl font-bold text-white mt-3 mb-6"
              style={{ fontFamily: language === 'ar' ? "'Noto Naskh Arabic', serif" : "'Space Grotesk', sans-serif" }}
            >
              {t('contact.title')}
            </h2>
            <p 
              className="text-gray-400 text-lg mb-10 max-w-md"
              style={{ fontFamily: language === 'ar' ? "'Noto Naskh Arabic', serif" : "'Space Grotesk', sans-serif" }}
            >
              {t('contact.subtitle')}
            </p>

            {/* Contact Details */}
            <div className="space-y-6">
              <motion.div 
                whileHover={{ x: dir === 'rtl' ? -5 : 5 }}
                className={`flex items-center gap-4 ${dir === 'rtl' ? 'flex-row-reverse' : ''}`}
              >
                <div className="w-12 h-12 bg-[#d4a574]/10 rounded-xl flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-[#d4a574]" />
                </div>
                <div className={dir === 'rtl' ? 'text-right' : 'text-left'}>
                  <p className="text-gray-400 text-sm" style={{ fontFamily: language === 'ar' ? "'Noto Naskh Arabic', serif" : "'Space Grotesk', sans-serif" }}>
                    {t('contact.address')}
                  </p>
                  <p className="text-white font-medium" style={{ fontFamily: language === 'ar' ? "'Noto Naskh Arabic', serif" : "'Space Grotesk', sans-serif" }}>
                    {language === 'ar' ? 'الرياض، المملكة العربية السعودية' : 'Riyadh, Saudi Arabia'}
                  </p>
                </div>
              </motion.div>

              <motion.div 
                whileHover={{ x: dir === 'rtl' ? -5 : 5 }}
                className={`flex items-center gap-4 ${dir === 'rtl' ? 'flex-row-reverse' : ''}`}
              >
                <div className="w-12 h-12 bg-[#d4a574]/10 rounded-xl flex items-center justify-center">
                  <Phone className="w-5 h-5 text-[#d4a574]" />
                </div>
                <div className={dir === 'rtl' ? 'text-right' : 'text-left'}>
                  <p className="text-gray-400 text-sm" style={{ fontFamily: language === 'ar' ? "'Noto Naskh Arabic', serif" : "'Space Grotesk', sans-serif" }}>
                    {t('contact.phone')}
                  </p>
                  <p className="text-white font-medium" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    +966 12 345 6789
                  </p>
                </div>
              </motion.div>

              <motion.div 
                whileHover={{ x: dir === 'rtl' ? -5 : 5 }}
                className={`flex items-center gap-4 ${dir === 'rtl' ? 'flex-row-reverse' : ''}`}
              >
                <div className="w-12 h-12 bg-[#d4a574]/10 rounded-xl flex items-center justify-center">
                  <Mail className="w-5 h-5 text-[#d4a574]" />
                </div>
                <div className={dir === 'rtl' ? 'text-right' : 'text-left'}>
                  <p className="text-gray-400 text-sm" style={{ fontFamily: language === 'ar' ? "'Noto Naskh Arabic', serif" : "'Space Grotesk', sans-serif" }}>
                    {t('contact.email')}
                  </p>
                  <p className="text-white font-medium" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    info@spco.sa
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Social Links */}
            <div className={`flex gap-4 mt-10 ${dir === 'rtl' ? 'justify-end' : 'justify-start'}`}>
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  whileHover={{ scale: 1.1, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-12 h-12 bg-white/5 hover:bg-[#d4a574] rounded-xl flex items-center justify-center transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: dir === 'rtl' ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className={`${dir === 'rtl' ? 'lg:col-start-1' : ''}`}
          >
            <form onSubmit={handleSubmit} className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
              <div className="space-y-6">
                <div>
                  <label 
                    className={`block text-gray-400 text-sm mb-2 ${dir === 'rtl' ? 'text-right' : 'text-left'}`}
                    style={{ fontFamily: language === 'ar' ? "'Noto Naskh Arabic', serif" : "'Space Grotesk', sans-serif" }}
                  >
                    {t('contact.form.name')}
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className={`w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#d4a574] transition-colors ${dir === 'rtl' ? 'text-right' : 'text-left'}`}
                    style={{ fontFamily: language === 'ar' ? "'Noto Naskh Arabic', serif" : "'Space Grotesk', sans-serif" }}
                    required
                  />
                </div>
                <div>
                  <label 
                    className={`block text-gray-400 text-sm mb-2 ${dir === 'rtl' ? 'text-right' : 'text-left'}`}
                    style={{ fontFamily: language === 'ar' ? "'Noto Naskh Arabic', serif" : "'Space Grotesk', sans-serif" }}
                  >
                    {t('contact.form.email')}
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className={`w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#d4a574] transition-colors ${dir === 'rtl' ? 'text-right' : 'text-left'}`}
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    required
                  />
                </div>
                <div>
                  <label 
                    className={`block text-gray-400 text-sm mb-2 ${dir === 'rtl' ? 'text-right' : 'text-left'}`}
                    style={{ fontFamily: language === 'ar' ? "'Noto Naskh Arabic', serif" : "'Space Grotesk', sans-serif" }}
                  >
                    {t('contact.form.message')}
                  </label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className={`w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#d4a574] transition-colors resize-none ${dir === 'rtl' ? 'text-right' : 'text-left'}`}
                    style={{ fontFamily: language === 'ar' ? "'Noto Naskh Arabic', serif" : "'Space Grotesk', sans-serif" }}
                    required
                  />
                </div>
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button 
                    type="submit"
                    className={`w-full bg-[#d4a574] hover:bg-[#c49464] text-white py-6 rounded-xl font-semibold flex items-center justify-center gap-2 ${dir === 'rtl' ? 'flex-row-reverse' : ''}`}
                    style={{ fontFamily: language === 'ar' ? "'Noto Naskh Arabic', serif" : "'Space Grotesk', sans-serif" }}
                  >
                    {t('contact.form.submit')}
                    <Send className="w-4 h-4" />
                  </Button>
                </motion.div>
              </div>
            </form>
          </motion.div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 lg:px-8 py-8">
          <div className={`flex flex-col md:flex-row justify-between items-center gap-6 ${dir === 'rtl' ? 'md:flex-row-reverse' : ''}`}>
            {/* Logo & Copyright */}
            <div className={`flex items-center gap-4 ${dir === 'rtl' ? 'flex-row-reverse' : ''}`}>
              <img 
                src="/images/logo.png" 
                alt="SPCO Logo" 
                className="h-10 w-auto brightness-0 invert opacity-80"
              />
              <p 
                className="text-gray-400 text-sm"
                style={{ fontFamily: language === 'ar' ? "'Noto Naskh Arabic', serif" : "'Space Grotesk', sans-serif" }}
              >
                {t('footer.rights')}
              </p>
            </div>

            {/* Quick Links */}
            <div className={`flex items-center gap-6 ${dir === 'rtl' ? 'flex-row-reverse' : ''}`}>
              {navLinks.map((link) => (
                <a
                  key={link.key}
                  href={link.href}
                  className="text-gray-400 hover:text-white text-sm transition-colors"
                  style={{ fontFamily: language === 'ar' ? "'Noto Naskh Arabic', serif" : "'Space Grotesk', sans-serif" }}
                >
                  {t(link.key)}
                </a>
              ))}
            </div>

            {/* Back to Top */}
            <motion.button
              onClick={scrollToTop}
              whileHover={{ scale: 1.1, y: -3 }}
              whileTap={{ scale: 0.95 }}
              className="w-12 h-12 bg-[#d4a574] rounded-xl flex items-center justify-center text-white shadow-lg"
              aria-label="Back to top"
            >
              <ArrowUp className="w-5 h-5" />
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  );
}
