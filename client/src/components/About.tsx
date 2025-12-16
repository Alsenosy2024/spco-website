import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import { Target, Eye, Award, Users } from "lucide-react";

export default function About() {
  const { t, dir, language } = useLanguage();

  const features = [
    {
      icon: Eye,
      titleKey: 'about.vision.title',
      descKey: 'about.vision.desc',
    },
    {
      icon: Target,
      titleKey: 'about.mission.title',
      descKey: 'about.mission.desc',
    },
  ];

  const stats = [
    { value: "500+", labelAr: "مشروع منجز", labelEn: "Projects Completed", icon: Award },
    { value: "25+", labelAr: "عام من الخبرة", labelEn: "Years Experience", icon: Users },
  ];

  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8">
        <div className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center ${dir === 'rtl' ? 'lg:grid-flow-dense' : ''}`}>
          {/* Image Side */}
          <motion.div 
            initial={{ opacity: 0, x: dir === 'rtl' ? 50 : -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className={`relative ${dir === 'rtl' ? 'lg:col-start-2' : ''}`}
          >
            <div className="relative">
              {/* Main Image */}
              <motion.div 
                whileHover={{ scale: 1.02 }}
                className="relative h-[500px] w-full rounded-2xl overflow-hidden shadow-2xl"
              >
                <img 
                  src="/images/projects/yosr-690/86056b40.jpg" 
                  alt="About SPCO" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a365d]/40 to-transparent" />
              </motion.div>

              {/* Floating Stats Card */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className={`absolute -bottom-8 ${dir === 'rtl' ? '-left-8' : '-right-8'} bg-white rounded-xl shadow-xl p-6 w-64`}
              >
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-[#d4a574]/10 rounded-full flex items-center justify-center">
                    <Award className="w-7 h-7 text-[#d4a574]" />
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-[#1a365d]" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                      25+
                    </div>
                    <div 
                      className="text-gray-500 text-sm"
                      style={{ fontFamily: language === 'ar' ? "'Noto Naskh Arabic', serif" : "'Space Grotesk', sans-serif" }}
                    >
                      {language === 'ar' ? 'عام من التميز' : 'Years of Excellence'}
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Decorative Frame */}
              <div className={`absolute -bottom-4 ${dir === 'rtl' ? '-left-4' : '-right-4'} w-full h-full border-2 border-[#d4a574]/30 -z-10 rounded-2xl`} />
            </div>
          </motion.div>

          {/* Text Side */}
          <motion.div 
            initial={{ opacity: 0, x: dir === 'rtl' ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className={`${dir === 'rtl' ? 'text-right lg:col-start-1' : 'text-left'}`}
          >
            {/* Section Label */}
            <span 
              className="text-[#d4a574] font-semibold text-sm uppercase tracking-wider"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              {language === 'ar' ? 'تعرف علينا' : 'About Us'}
            </span>

            <h2 
              className="text-4xl md:text-5xl font-bold text-[#1a365d] mt-3 mb-6"
              style={{ fontFamily: language === 'ar' ? "'Noto Naskh Arabic', serif" : "'Space Grotesk', sans-serif" }}
            >
              {t('about.subtitle')}
            </h2>

            <p 
              className="text-gray-600 text-lg leading-relaxed mb-8"
              style={{ fontFamily: language === 'ar' ? "'Noto Naskh Arabic', serif" : "'Space Grotesk', sans-serif" }}
            >
              {t('about.desc')}
            </p>
            
            {/* Vision & Mission Cards */}
            <div className="space-y-6 mb-8">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className={`flex gap-4 p-5 rounded-xl bg-gray-50 hover:bg-[#1a365d]/5 transition-colors ${dir === 'rtl' ? 'flex-row-reverse' : ''}`}
                >
                  <div className="w-12 h-12 bg-[#d4a574]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-6 h-6 text-[#d4a574]" />
                  </div>
                  <div className={dir === 'rtl' ? 'text-right' : 'text-left'}>
                    <h4 
                      className="font-bold text-[#1a365d] mb-1"
                      style={{ fontFamily: language === 'ar' ? "'Noto Naskh Arabic', serif" : "'Space Grotesk', sans-serif" }}
                    >
                      {t(feature.titleKey)}
                    </h4>
                    <p 
                      className="text-gray-600 text-sm leading-relaxed"
                      style={{ fontFamily: language === 'ar' ? "'Noto Naskh Arabic', serif" : "'Space Grotesk', sans-serif" }}
                    >
                      {t(feature.descKey)}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
            
            {/* Stats Grid */}
            <div className={`grid grid-cols-2 gap-6 pt-6 border-t border-gray-100 ${dir === 'rtl' ? 'text-right' : 'text-left'}`}>
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className={`${dir === 'rtl' ? 'border-r-4 pr-4' : 'border-l-4 pl-4'} border-[#d4a574]`}
                >
                  <h3 
                    className="text-4xl font-bold text-[#1a365d]"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    {stat.value}
                  </h3>
                  <p 
                    className="text-gray-500"
                    style={{ fontFamily: language === 'ar' ? "'Noto Naskh Arabic', serif" : "'Space Grotesk', sans-serif" }}
                  >
                    {language === 'ar' ? stat.labelAr : stat.labelEn}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
