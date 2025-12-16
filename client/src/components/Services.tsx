import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import { Building2, HardHat, Ruler, ShieldCheck, Home, Wrench, PaintBucket, Cog } from "lucide-react";

export default function Services() {
  const { t, dir, language } = useLanguage();

  const services = [
    {
      icon: Building2,
      titleKey: 'services.residential.title',
      descKey: 'services.residential.desc',
      color: '#d4a574'
    },
    {
      icon: Home,
      titleKey: 'services.commercial.title',
      descKey: 'services.commercial.desc',
      color: '#4ecdc4'
    },
    {
      icon: Ruler,
      titleKey: 'services.mixeduse.title',
      descKey: 'services.mixeduse.desc',
      color: '#1a365d'
    },
    {
      icon: PaintBucket,
      titleKey: 'services.renovation.title',
      descKey: 'services.renovation.desc',
      color: '#d4a574'
    }
  ];

  const capabilities = [
    { icon: HardHat, label: language === 'ar' ? 'إدارة المشاريع' : 'Project Management' },
    { icon: ShieldCheck, label: language === 'ar' ? 'ضمان الجودة' : 'Quality Assurance' },
    { icon: Wrench, label: language === 'ar' ? 'الصيانة' : 'Maintenance' },
    { icon: Cog, label: language === 'ar' ? 'الهندسة' : 'Engineering' },
  ];

  return (
    <section id="services" className="py-24 bg-gradient-to-b from-[#1a365d] to-[#0f2744] relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      {/* Floating Shapes */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
        className="absolute top-20 right-20 w-96 h-96 border border-white/5 rounded-full"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-20 left-20 w-64 h-64 border border-[#d4a574]/10 rounded-full"
      />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className={`text-center mb-16 ${dir === 'rtl' ? 'text-right md:text-center' : ''}`}
        >
          <span 
            className="text-[#d4a574] font-semibold text-sm uppercase tracking-wider"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {language === 'ar' ? 'ما نقدمه' : 'What We Offer'}
          </span>
          <h2 
            className="text-4xl md:text-5xl font-bold text-white mt-3 mb-4"
            style={{ fontFamily: language === 'ar' ? "'Noto Naskh Arabic', serif" : "'Space Grotesk', sans-serif" }}
          >
            {t('services.title')}
          </h2>
          <p 
            className="text-gray-400 text-lg max-w-2xl mx-auto"
            style={{ fontFamily: language === 'ar' ? "'Noto Naskh Arabic', serif" : "'Space Grotesk', sans-serif" }}
          >
            {t('services.subtitle')}
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className={`bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10 hover:border-[#d4a574]/50 transition-all duration-500 group ${dir === 'rtl' ? 'text-right' : 'text-left'}`}
            >
              <motion.div 
                className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#d4a574]/20 to-[#d4a574]/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300"
                whileHover={{ rotate: 5 }}
              >
                <service.icon className="w-8 h-8 text-[#d4a574]" />
              </motion.div>
              <h3 
                className="text-xl font-bold text-white mb-3 group-hover:text-[#d4a574] transition-colors"
                style={{ fontFamily: language === 'ar' ? "'Noto Naskh Arabic', serif" : "'Space Grotesk', sans-serif" }}
              >
                {t(service.titleKey)}
              </h3>
              <p 
                className="text-gray-400 leading-relaxed"
                style={{ fontFamily: language === 'ar' ? "'Noto Naskh Arabic', serif" : "'Space Grotesk', sans-serif" }}
              >
                {t(service.descKey)}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Capabilities Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10"
        >
          <div className={`grid grid-cols-2 md:grid-cols-4 gap-6 ${dir === 'rtl' ? 'text-right' : 'text-left'}`}>
            {capabilities.map((cap, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className={`flex items-center gap-3 ${dir === 'rtl' ? 'flex-row-reverse' : ''}`}
              >
                <div className="w-10 h-10 rounded-lg bg-[#d4a574]/10 flex items-center justify-center">
                  <cap.icon className="w-5 h-5 text-[#d4a574]" />
                </div>
                <span 
                  className="text-white font-medium"
                  style={{ fontFamily: language === 'ar' ? "'Noto Naskh Arabic', serif" : "'Space Grotesk', sans-serif" }}
                >
                  {cap.label}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
