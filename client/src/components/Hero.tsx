import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown, Building2, Award, Users } from "lucide-react";
import { useRef } from "react";

export default function Hero() {
  const { t, dir, language } = useLanguage();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const stats = [
    { icon: Building2, value: "500+", labelKey: "hero.stats.projects" },
    { icon: Award, value: "25+", labelKey: "hero.stats.years" },
    { icon: Users, value: "1000+", labelKey: "hero.stats.team" },
  ];

  return (
    <section ref={ref} id="home" className="relative min-h-screen w-full overflow-hidden flex items-center">
      {/* Background with Parallax */}
      <motion.div style={{ y }} className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a365d] via-[#1a365d]/95 to-[#0f2744]" />
        
        {/* Animated Grid Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }} />
        </div>

        {/* Floating Geometric Shapes */}
        <motion.div
          animate={{ 
            rotate: 360,
            scale: [1, 1.1, 1]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-20 right-20 w-64 h-64 border border-[#d4a574]/20 rounded-full"
        />
        <motion.div
          animate={{ 
            rotate: -360,
          }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-40 left-10 w-96 h-96 border border-[#4ecdc4]/10 rounded-full"
        />
      </motion.div>

      {/* Main Content */}
      <motion.div style={{ opacity }} className="container relative z-10 px-4 lg:px-8 pt-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: dir === 'rtl' ? 50 : -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className={dir === 'rtl' ? 'text-right lg:order-2' : 'text-left'}
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#d4a574]/20 border border-[#d4a574]/30 mb-6 ${dir === 'rtl' ? 'flex-row-reverse' : ''}`}
            >
              <span className="w-2 h-2 rounded-full bg-[#d4a574] animate-pulse" />
              <span className="text-[#d4a574] text-sm font-medium" style={{ fontFamily: language === 'ar' ? "'Noto Naskh Arabic', serif" : "'Space Grotesk', sans-serif" }}>
                {language === 'ar' ? 'منذ عام 1998' : 'Since 1998'}
              </span>
            </motion.div>

            <h1 
              className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-6 leading-tight"
              style={{ fontFamily: language === 'ar' ? "'Noto Naskh Arabic', serif" : "'Space Grotesk', sans-serif" }}
            >
              {t('hero.title')}
              <span className="text-[#d4a574]">.</span>
            </h1>
            
            <p 
              className="text-lg md:text-xl text-gray-300 mb-8 leading-relaxed max-w-xl"
              style={{ fontFamily: language === 'ar' ? "'Noto Naskh Arabic', serif" : "'Space Grotesk', sans-serif" }}
            >
              {t('hero.subtitle')}
            </p>

            <div className={`flex gap-4 flex-wrap ${dir === 'rtl' ? 'flex-row-reverse justify-end' : ''}`}>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button 
                  size="lg" 
                  className="bg-[#d4a574] hover:bg-[#c49464] text-white border-none text-base px-8 py-6 rounded-xl shadow-lg shadow-[#d4a574]/25"
                  style={{ fontFamily: language === 'ar' ? "'Noto Naskh Arabic', serif" : "'Space Grotesk', sans-serif" }}
                >
                  {t('hero.cta')}
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button 
                  size="lg" 
                  variant="outline"
                  className="border-2 border-white/30 text-white hover:bg-white hover:text-[#1a365d] text-base px-8 py-6 rounded-xl bg-transparent backdrop-blur-sm"
                  style={{ fontFamily: language === 'ar' ? "'Noto Naskh Arabic', serif" : "'Space Grotesk', sans-serif" }}
                >
                  <a href="#contact">{t('nav.contact')}</a>
                </Button>
              </motion.div>
            </div>

            {/* Stats */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className={`flex gap-8 mt-12 pt-8 border-t border-white/10 ${dir === 'rtl' ? 'flex-row-reverse' : ''}`}
            >
              {stats.map((stat, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 + index * 0.1 }}
                  className={`${dir === 'rtl' ? 'text-right' : 'text-left'}`}
                >
                  <div className="text-3xl md:text-4xl font-bold text-[#d4a574]" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-400 mt-1" style={{ fontFamily: language === 'ar' ? "'Noto Naskh Arabic', serif" : "'Space Grotesk', sans-serif" }}>
                    {t(stat.labelKey)}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Image Grid */}
          <motion.div 
            initial={{ opacity: 0, x: dir === 'rtl' ? -50 : 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className={`relative hidden lg:block ${dir === 'rtl' ? 'lg:order-1' : ''}`}
          >
            <div className="relative">
              {/* Main Image */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="relative z-10 rounded-2xl overflow-hidden shadow-2xl"
              >
                <img 
                  src="/images/projects/yosr-690/1a72fcfa.jpg" 
                  alt="SPCO Project"
                  className="w-full h-[400px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a365d]/60 to-transparent" />
              </motion.div>

              {/* Secondary Image */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                whileHover={{ scale: 1.05 }}
                className="absolute -bottom-10 -left-10 w-48 h-48 rounded-xl overflow-hidden shadow-xl border-4 border-white/10 z-20"
              >
                <img 
                  src="/images/projects/yosr-690/29103c8f.jpg" 
                  alt="SPCO Project Detail"
                  className="w-full h-full object-cover"
                />
              </motion.div>

              {/* Decorative Element */}
              <div className="absolute -top-4 -right-4 w-full h-full border-2 border-[#d4a574]/30 rounded-2xl z-0" />
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white cursor-pointer z-20"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-xs text-gray-400 uppercase tracking-widest" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            {language === 'ar' ? 'اكتشف المزيد' : 'Scroll Down'}
          </span>
          <ChevronDown className="w-6 h-6 text-[#d4a574]" />
        </div>
      </motion.a>
    </section>
  );
}
