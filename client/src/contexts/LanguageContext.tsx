import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'en' | 'ar';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  dir: 'ltr' | 'rtl';
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const translations = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.about': 'About Us',
    'nav.services': 'Services',
    'nav.projects': 'Projects',
    'nav.contact': 'Contact',
    
    // Hero Section
    'hero.title': 'Building Excellence Since 1998',
    'hero.subtitle': 'Specialized Construction Company (SPCO) delivers world-class engineering solutions with precision, quality, and innovation.',
    'hero.cta': 'Explore Our Projects',
    'hero.stats.projects': 'Projects Completed',
    'hero.stats.years': 'Years of Excellence',
    'hero.stats.team': 'Team Members',
    
    // About Section
    'about.title': 'Who We Are',
    'about.subtitle': 'A Legacy of Excellence in Construction',
    'about.desc': 'Specialized Construction Company (SPCO) is a leading construction firm established in 1998 in the Kingdom of Saudi Arabia. We specialize in delivering high-quality residential, commercial, and mixed-use projects that exceed client expectations.',
    'about.vision.title': 'Our Vision',
    'about.vision.desc': 'To be the most trusted and innovative construction company in the Middle East, setting new standards in quality and sustainability.',
    'about.mission.title': 'Our Mission',
    'about.mission.desc': 'To deliver exceptional construction projects through innovation, integrity, and commitment to excellence while ensuring the highest standards of safety and quality.',
    
    // Services Section
    'services.title': 'Our Expertise',
    'services.subtitle': 'Comprehensive Construction Solutions',
    'services.residential.title': 'Residential Projects',
    'services.residential.desc': 'Luxury apartments, villas, and residential complexes built with precision and elegance.',
    'services.commercial.title': 'Commercial Projects',
    'services.commercial.desc': 'Modern office buildings, retail centers, and commercial complexes designed for success.',
    'services.mixeduse.title': 'Mixed-Use Development',
    'services.mixeduse.desc': 'Integrated projects combining residential, commercial, and recreational spaces.',
    'services.renovation.title': 'Renovation & Finishing',
    'services.renovation.desc': 'High-quality interior finishing and renovation services for existing structures.',
    
    // Projects Section
    'projects.title': 'Our Projects',
    'projects.subtitle': 'Excellence in Every Detail',
    'projects.viewAll': 'View All Projects',
    'projects.location': 'Location',
    'projects.client': 'Client',
    'projects.area': 'Construction Area',
    'projects.floors': 'Floors',
    
    // Contact Section
    'contact.title': 'Get in Touch',
    'contact.subtitle': 'Let\'s Build Something Great Together',
    'contact.address': 'Address',
    'contact.phone': 'Phone',
    'contact.email': 'Email',
    'contact.form.name': 'Your Name',
    'contact.form.email': 'Your Email',
    'contact.form.message': 'Your Message',
    'contact.form.submit': 'Send Message',
    
    // Footer
    'footer.rights': '© 2025 SPCO - Specialized Construction Company. All Rights Reserved.',
    'footer.tagline': 'Building the Future with Excellence',
  },
  ar: {
    // Navigation
    'nav.home': 'الرئيسية',
    'nav.about': 'من نحن',
    'nav.services': 'خدماتنا',
    'nav.projects': 'مشاريعنا',
    'nav.contact': 'تواصل معنا',
    
    // Hero Section
    'hero.title': 'نبني التميز منذ عام 1998',
    'hero.subtitle': 'شركة الإنشاء المتخصصة للمقاولات تقدم حلولاً هندسية عالمية المستوى بدقة وجودة وابتكار.',
    'hero.cta': 'استكشف مشاريعنا',
    'hero.stats.projects': 'مشروع منجز',
    'hero.stats.years': 'عام من التميز',
    'hero.stats.team': 'عضو في الفريق',
    
    // About Section
    'about.title': 'من نحن',
    'about.subtitle': 'إرث من التميز في البناء',
    'about.desc': 'شركة الإنشاء المتخصصة للمقاولات (SPCO) هي شركة رائدة في مجال البناء تأسست عام 1998 في المملكة العربية السعودية. نتخصص في تقديم مشاريع سكنية وتجارية ومتعددة الاستخدامات عالية الجودة تفوق توقعات العملاء.',
    'about.vision.title': 'رؤيتنا',
    'about.vision.desc': 'أن نكون شركة البناء الأكثر موثوقية وابتكاراً في الشرق الأوسط، ونضع معايير جديدة في الجودة والاستدامة.',
    'about.mission.title': 'رسالتنا',
    'about.mission.desc': 'تقديم مشاريع بناء استثنائية من خلال الابتكار والنزاهة والالتزام بالتميز مع ضمان أعلى معايير السلامة والجودة.',
    
    // Services Section
    'services.title': 'خبراتنا',
    'services.subtitle': 'حلول بناء شاملة',
    'services.residential.title': 'المشاريع السكنية',
    'services.residential.desc': 'شقق فاخرة وفلل ومجمعات سكنية مبنية بدقة وأناقة.',
    'services.commercial.title': 'المشاريع التجارية',
    'services.commercial.desc': 'مباني مكتبية حديثة ومراكز تجارية ومجمعات تجارية مصممة للنجاح.',
    'services.mixeduse.title': 'التطوير متعدد الاستخدامات',
    'services.mixeduse.desc': 'مشاريع متكاملة تجمع بين المساحات السكنية والتجارية والترفيهية.',
    'services.renovation.title': 'التجديد والتشطيب',
    'services.renovation.desc': 'خدمات تشطيب داخلي وتجديد عالية الجودة للمباني القائمة.',
    
    // Projects Section
    'projects.title': 'مشاريعنا',
    'projects.subtitle': 'التميز في كل التفاصيل',
    'projects.viewAll': 'عرض جميع المشاريع',
    'projects.location': 'الموقع',
    'projects.client': 'العميل',
    'projects.area': 'مساحة البناء',
    'projects.floors': 'الأدوار',
    
    // Contact Section
    'contact.title': 'تواصل معنا',
    'contact.subtitle': 'لنبني شيئاً عظيماً معاً',
    'contact.address': 'العنوان',
    'contact.phone': 'الهاتف',
    'contact.email': 'البريد الإلكتروني',
    'contact.form.name': 'اسمك',
    'contact.form.email': 'بريدك الإلكتروني',
    'contact.form.message': 'رسالتك',
    'contact.form.submit': 'إرسال الرسالة',
    
    // Footer
    'footer.rights': '© 2025 SPCO - شركة الإنشاء المتخصصة للمقاولات. جميع الحقوق محفوظة.',
    'footer.tagline': 'نبني المستقبل بتميز',
  }
};

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>('ar'); // Default to Arabic

  useEffect(() => {
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
    // Update font family based on language
    document.body.style.fontFamily = language === 'ar' 
      ? "'Noto Naskh Arabic', serif" 
      : "'Space Grotesk', sans-serif";
  }, [language]);

  const t = (key: string) => {
    return (translations[language] as any)[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ 
      language, 
      setLanguage, 
      t,
      dir: language === 'ar' ? 'rtl' : 'ltr'
    }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
