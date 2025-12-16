import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { projectsData } from "@/data/projects";
import { ArrowRight, ArrowLeft, MapPin } from "lucide-react";

export default function Projects() {
  const { t, dir, language } = useLanguage();

  return (
    <section id="projects" className="py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className={`flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6 ${dir === 'rtl' ? 'md:flex-row-reverse' : ''}`}
        >
          <div className={dir === 'rtl' ? 'text-right' : 'text-left'}>
            <span 
              className="text-[#d4a574] font-semibold text-sm uppercase tracking-wider"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              {language === 'ar' ? 'أعمالنا' : 'Our Work'}
            </span>
            <h2 
              className="text-4xl md:text-5xl font-bold text-[#1a365d] mt-3 mb-4"
              style={{ fontFamily: language === 'ar' ? "'Noto Naskh Arabic', serif" : "'Space Grotesk', sans-serif" }}
            >
              {t('projects.title')}
            </h2>
            <div className={`w-24 h-1 bg-[#d4a574] ${dir === 'rtl' ? 'mr-0 ml-auto md:ml-0 md:mr-0' : ''}`} />
          </div>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button 
              variant="outline" 
              className={`hidden md:flex border-2 border-[#1a365d] text-[#1a365d] hover:bg-[#1a365d] hover:text-white gap-2 px-6 py-5 rounded-xl ${dir === 'rtl' ? 'flex-row-reverse' : ''}`}
              style={{ fontFamily: language === 'ar' ? "'Noto Naskh Arabic', serif" : "'Space Grotesk', sans-serif" }}
            >
              {t('projects.viewAll')}
              {dir === 'rtl' ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
            </Button>
          </motion.div>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 gap-12">
          {projectsData.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: index * 0.15 }}
              className={`group relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-shadow duration-500 bg-white grid grid-cols-1 lg:grid-cols-2 ${
                dir === 'rtl' && index % 2 === 0 ? 'lg:grid-flow-dense' : ''
              }`}
            >
              {/* Image Side */}
              <div className={`relative h-[350px] lg:h-[450px] overflow-hidden ${
                dir === 'rtl' && index % 2 === 0 ? 'lg:col-start-2' : ''
              }`}>
                <motion.img 
                  src={project.image} 
                  alt={language === 'ar' ? project.title.ar : project.title.en} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a365d]/70 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-[#1a365d]/20" />
                
                {/* Category Badge */}
                <div className={`absolute top-6 ${dir === 'rtl' ? 'right-6' : 'left-6'}`}>
                  <span className="px-4 py-2 bg-[#d4a574] text-white text-xs font-bold uppercase tracking-wider rounded-full shadow-lg">
                    {project.category === 'residential' 
                      ? (language === 'ar' ? 'سكني' : 'Residential')
                      : project.category === 'commercial'
                      ? (language === 'ar' ? 'تجاري' : 'Commercial')
                      : (language === 'ar' ? 'متعدد الاستخدامات' : 'Mixed-Use')
                    }
                  </span>
                </div>

                {/* Project Code */}
                <div className={`absolute top-6 ${dir === 'rtl' ? 'left-6' : 'right-6'}`}>
                  <span className="px-3 py-2 bg-white/90 backdrop-blur-sm text-[#1a365d] text-xs font-mono font-bold rounded-lg shadow">
                    {project.code}
                  </span>
                </div>
              </div>

              {/* Content Side */}
              <div className={`p-8 lg:p-12 flex flex-col justify-center bg-white relative ${
                dir === 'rtl' ? 'text-right' : 'text-left'
              } ${dir === 'rtl' && index % 2 === 0 ? 'lg:col-start-1' : ''}`}>
                {/* Decorative Line */}
                <div className={`absolute top-0 ${dir === 'rtl' ? 'right-0' : 'left-0'} w-1 h-full bg-gradient-to-b from-[#d4a574] to-[#4ecdc4] transform scale-y-0 group-hover:scale-y-100 transition-transform duration-500 origin-top`} />

                <div className="mb-6">
                  <h3 
                    className="text-2xl md:text-3xl font-bold text-[#1a365d] mb-4 group-hover:text-[#4ecdc4] transition-colors"
                    style={{ fontFamily: language === 'ar' ? "'Noto Naskh Arabic', serif" : "'Space Grotesk', sans-serif" }}
                  >
                    {language === 'ar' ? project.title.ar : project.title.en}
                  </h3>
                  <p 
                    className="text-gray-600 leading-relaxed text-base"
                    style={{ fontFamily: language === 'ar' ? "'Noto Naskh Arabic', serif" : "'Space Grotesk', sans-serif" }}
                  >
                    {language === 'ar' ? project.description.ar : project.description.en}
                  </p>
                </div>

                {/* Specs Grid */}
                <div className={`grid grid-cols-2 gap-4 mb-6 ${dir === 'rtl' ? 'text-right' : 'text-left'}`}>
                  {project.specs.slice(0, 4).map((spec, i) => (
                    <div key={i} className="flex flex-col">
                      <span 
                        className="text-gray-400 text-xs uppercase tracking-wider mb-1"
                        style={{ fontFamily: language === 'ar' ? "'Noto Naskh Arabic', serif" : "'Space Grotesk', sans-serif" }}
                      >
                        {language === 'ar' ? spec.label.ar : spec.label.en}
                      </span>
                      <span 
                        className="text-[#1a365d] font-semibold"
                        style={{ fontFamily: typeof spec.value === 'string' ? "'Space Grotesk', sans-serif" : (language === 'ar' ? "'Noto Naskh Arabic', serif" : "'Space Grotesk', sans-serif") }}
                      >
                        {typeof spec.value === 'string' ? spec.value : (language === 'ar' ? spec.value.ar : spec.value.en)}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Location & Client */}
                <div className={`flex flex-col gap-2 pt-4 border-t border-gray-100 ${dir === 'rtl' ? 'items-end' : 'items-start'}`}>
                  <div className={`flex items-center gap-2 text-gray-500 text-sm ${dir === 'rtl' ? 'flex-row-reverse' : ''}`}>
                    <MapPin className="w-4 h-4 text-[#d4a574]" />
                    <span style={{ fontFamily: language === 'ar' ? "'Noto Naskh Arabic', serif" : "'Space Grotesk', sans-serif" }}>
                      {language === 'ar' ? project.location.ar : project.location.en}
                    </span>
                  </div>
                  <div className={`text-gray-400 text-xs ${dir === 'rtl' ? 'text-right' : 'text-left'}`}>
                    <span style={{ fontFamily: language === 'ar' ? "'Noto Naskh Arabic', serif" : "'Space Grotesk', sans-serif" }}>
                      {language === 'ar' ? 'العميل: ' : 'Client: '}
                      {language === 'ar' ? project.client.ar : project.client.en}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        {/* Mobile View All Button */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center md:hidden"
        >
          <Button 
            variant="outline" 
            className={`border-2 border-[#1a365d] text-[#1a365d] w-full gap-2 py-6 rounded-xl ${dir === 'rtl' ? 'flex-row-reverse' : ''}`}
            style={{ fontFamily: language === 'ar' ? "'Noto Naskh Arabic', serif" : "'Space Grotesk', sans-serif" }}
          >
            {t('projects.viewAll')}
            {dir === 'rtl' ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
