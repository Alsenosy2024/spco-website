import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import { Building2, HardHat, Ruler, ShieldCheck } from "lucide-react";

export default function Services() {
  const { t, dir } = useLanguage();

  const services = [
    {
      icon: <Building2 className="w-10 h-10" />,
      title: { en: "General Construction", ar: "المقاولات العامة" },
      desc: { en: "Full-scale construction of residential and commercial towers.", ar: "تنفيذ كامل للأبراج السكنية والتجارية." }
    },
    {
      icon: <Ruler className="w-10 h-10" />,
      title: { en: "Design & Build", ar: "التصميم والبناء" },
      desc: { en: "Integrated engineering solutions from concept to delivery.", ar: "حلول هندسية متكاملة من الفكرة إلى التسليم." }
    },
    {
      icon: <HardHat className="w-10 h-10" />,
      title: { en: "Project Management", ar: "إدارة المشاريع" },
      desc: { en: "Professional supervision ensuring time and cost efficiency.", ar: "إشراف احترافي يضمن كفاءة الوقت والتكلفة." }
    },
    {
      icon: <ShieldCheck className="w-10 h-10" />,
      title: { en: "Quality Assurance", ar: "ضمان الجودة" },
      desc: { en: "Adherence to international safety and quality standards.", ar: "الالتزام بمعايير السلامة والجودة العالمية." }
    }
  ];

  return (
    <section id="services" className="py-20 bg-[var(--color-spco-grey)] relative">
      {/* Background Image Overlay */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <img src="/images/services-clean.jpg" alt="Background" className="w-full h-full object-cover grayscale" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[var(--color-spco-blue)] mb-4">
            {t('services.title')}
          </h2>
          <div className="w-24 h-1 bg-[var(--color-spco-gold)] mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-8 rounded-lg shadow-lg hover:shadow-2xl transition-all duration-500 border-t-4 border-transparent hover:border-[var(--color-spco-gold)] group hover:-translate-y-2"
            >
              <div className="text-[var(--color-spco-gold)] mb-6 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-[var(--color-spco-blue)] mb-4">
                {dir === 'rtl' ? service.title.ar : service.title.en}
              </h3>
              <p className="text-gray-600">
                {dir === 'rtl' ? service.desc.ar : service.desc.en}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
