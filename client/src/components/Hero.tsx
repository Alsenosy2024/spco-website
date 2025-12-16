import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function Hero() {
  const { t, dir } = useLanguage();

  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background Image with Parallax Effect */}
      <div className="absolute inset-0 z-0">
        <motion.div 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10, repeat: Infinity, repeatType: "reverse" }}
          className="w-full h-full"
        >
          <img 
            src="/images/hero-clean.jpg" 
            alt="SPCO Construction" 
            className="w-full h-full object-cover"
          />
        </motion.div>
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-spco-blue)]/80 to-transparent mix-blend-multiply" />
        <div className="absolute inset-0 bg-black/30" />
      </div>

      {/* Content */}
      <div className="container relative z-10 px-4">
        <motion.div 
          initial={{ opacity: 0, y: 50, x: dir === 'rtl' ? 50 : -50 }}
          animate={{ opacity: 1, y: 0, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className={`max-w-4xl ${dir === 'rtl' ? 'text-right' : 'text-left'}`}
        >
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            {t('hero.title')}
            <span className="text-[var(--color-spco-gold)]">.</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 mb-8 font-light">
            {t('hero.subtitle')}
          </p>
          <div className="flex gap-4">
            <Button 
              size="lg" 
              className="bg-[var(--color-spco-gold)] hover:bg-yellow-600 text-white border-none text-lg px-8 py-6"
            >
              {t('hero.cta')}
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-[var(--color-spco-blue)] text-lg px-8 py-6 bg-transparent"
            >
              {t('nav.contact')}
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Animated Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, delay: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white"
      >
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center p-1">
          <div className="w-1 h-2 bg-[var(--color-spco-gold)] rounded-full" />
        </div>
      </motion.div>
    </section>
  );
}
