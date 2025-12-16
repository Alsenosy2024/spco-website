import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function Projects() {
  const { t, dir } = useLanguage();

  const projects = [
    {
      title: { en: "Towers Yousur 690", ar: "أبراج يسر 690" },
      category: { en: "Residential", ar: "سكني" },
      image: "/images/projects-showcase.jpg" // Using the generated showcase image for now
    },
    {
      title: { en: "Alia Commercial Center", ar: "مركز عالية التجاري" },
      category: { en: "Commercial", ar: "تجاري" },
      image: "/images/hero-main.jpg" // Reusing hero for variety
    },
    {
      title: { en: "Modern Villas Complex", ar: "مجمع الفلل الحديثة" },
      category: { en: "Residential", ar: "سكني" },
      image: "/images/about-vision.jpg" // Reusing vision for variety
    }
  ];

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
          <Button variant="outline" className="hidden md:flex border-[var(--color-spco-blue)] text-[var(--color-spco-blue)]">
            {t('hero.cta')}
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="group relative overflow-hidden rounded-lg h-[400px] cursor-pointer"
            >
              <img 
                src={project.image} 
                alt={dir === 'rtl' ? project.title.ar : project.title.en} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-spco-blue)]/90 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
              
              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-[var(--color-spco-gold)] font-medium mb-2">
                  {dir === 'rtl' ? project.category.ar : project.category.en}
                </p>
                <h3 className="text-2xl font-bold text-white">
                  {dir === 'rtl' ? project.title.ar : project.title.en}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-8 text-center md:hidden">
          <Button variant="outline" className="border-[var(--color-spco-blue)] text-[var(--color-spco-blue)] w-full">
            {t('hero.cta')}
          </Button>
        </div>
      </div>
    </section>
  );
}
