import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";

export default function About() {
  const { t, dir } = useLanguage();

  return (
    <section id="about" className="py-20 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Image Side */}
          <motion.div 
            initial={{ opacity: 0, x: dir === 'rtl' ? 50 : -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative h-[500px] w-full rounded-lg overflow-hidden shadow-2xl">
              <img 
                src="/images/about-vision.jpg" 
                alt="About SPCO" 
                className="w-full h-full object-cover"
              />
              {/* Gold Frame Accent */}
              <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-[var(--color-spco-gold)] -z-10 rounded-lg" />
            </div>
          </motion.div>

          {/* Text Side */}
          <motion.div 
            initial={{ opacity: 0, x: dir === 'rtl' ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className={dir === 'rtl' ? 'text-right' : 'text-left'}
          >
            <h4 className="text-[var(--color-spco-gold)] font-bold uppercase tracking-widest mb-2">
              {t('nav.about')}
            </h4>
            <h2 className="text-4xl md:text-5xl font-bold text-[var(--color-spco-blue)] mb-6">
              {t('about.title')}
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              {t('about.desc')}
            </p>
            
            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-6 mt-8">
              <div className="border-l-4 border-[var(--color-spco-gold)] pl-4">
                <h3 className="text-4xl font-bold text-[var(--color-spco-blue)]">50+</h3>
                <p className="text-gray-500">{t('stats.projects')}</p>
              </div>
              <div className="border-l-4 border-[var(--color-spco-gold)] pl-4">
                <h3 className="text-4xl font-bold text-[var(--color-spco-blue)]">500k+</h3>
                <p className="text-gray-500">{t('stats.area')}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
