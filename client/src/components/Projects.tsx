import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { projectsData } from "@/data/projects";
import { ArrowRight, ArrowLeft, MapPin, Ruler, Building } from "lucide-react";

export default function Projects() {
  const { t, dir } = useLanguage();

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-[var(--color-spco-blue)] mb-4">
              {t('projects.title')}
            </h2>
            <div className="w-24 h-1 bg-[var(--color-spco-gold)]" />
          </div>
          <Button variant="outline" className="hidden md:flex border-[var(--color-spco-blue)] text-[var(--color-spco-blue)] gap-2">
            {t('hero.cta')}
            {dir === 'rtl' ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-12">
          {projectsData.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: index * 0.2 }}
              className="group relative overflow-hidden rounded-2xl shadow-2xl bg-white grid grid-cols-1 lg:grid-cols-2"
            >
              {/* Image Side */}
              <div className="relative h-[400px] lg:h-auto overflow-hidden">
                <img 
                  src={project.image} 
                  alt={dir === 'rtl' ? project.title.ar : project.title.en} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent lg:hidden" />
              </div>

              {/* Content Side */}
              <div className="p-8 lg:p-12 flex flex-col justify-center bg-white relative">
                {/* Decorative Line */}
                <div className={`absolute top-0 ${dir === 'rtl' ? 'right-0' : 'left-0'} w-1 h-full bg-[var(--color-spco-gold)] transform scale-y-0 group-hover:scale-y-100 transition-transform duration-500 origin-top`} />

                <div className="mb-6">
                  <span className="text-[var(--color-spco-gold)] font-bold uppercase tracking-wider text-sm">
                    {project.code}
                  </span>
                  <h3 className="text-3xl font-bold text-[var(--color-spco-blue)] mt-2 mb-4">
                    {dir === 'rtl' ? project.title.ar : project.title.en}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {dir === 'rtl' ? project.description.ar : project.description.en}
                  </p>
                </div>

                {/* Specs Grid */}
                <div className="grid grid-cols-2 gap-6 mb-8">
                  {project.specs.slice(0, 4).map((spec, i) => (
                    <div key={i} className="flex flex-col">
                      <span className="text-gray-400 text-sm mb-1">
                        {dir === 'rtl' ? spec.label.ar : spec.label.en}
                      </span>
                      <span className="text-[var(--color-spco-blue)] font-semibold">
                        {typeof spec.value === 'string' ? spec.value : (dir === 'rtl' ? spec.value.ar : spec.value.en)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center gap-2 text-gray-500 text-sm">
                  <MapPin className="w-4 h-4 text-[var(--color-spco-gold)]" />
                  {dir === 'rtl' ? project.location.ar : project.location.en}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-12 text-center md:hidden">
          <Button variant="outline" className="border-[var(--color-spco-blue)] text-[var(--color-spco-blue)] w-full gap-2">
            {t('hero.cta')}
            {dir === 'rtl' ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
          </Button>
        </div>
      </div>
    </section>
  );
}
