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
    'nav.home': 'Home',
    'nav.about': 'About Us',
    'nav.services': 'Services',
    'nav.projects': 'Projects',
    'nav.contact': 'Contact',
    'hero.title': 'Building the Future with Precision',
    'hero.subtitle': 'Specialized Construction Company (SPCO) delivers world-class engineering solutions.',
    'hero.cta': 'Explore Projects',
    'about.title': 'Who We Are',
    'about.desc': 'SPCO is a leader in the construction industry, committed to quality, safety, and innovation.',
    'services.title': 'Our Expertise',
    'projects.title': 'Featured Projects',
    'stats.projects': 'Projects Completed',
    'stats.area': 'Square Meters',
    'stats.clients': 'Happy Clients',
    'contact.title': 'Get in Touch',
    'footer.rights': 'All Rights Reserved © SPCO 2025',
  },
  ar: {
    'nav.home': 'الرئيسية',
    'nav.about': 'من نحن',
    'nav.services': 'خدماتنا',
    'nav.projects': 'مشاريعنا',
    'nav.contact': 'تواصل معنا',
    'hero.title': 'نبني المستقبل بدقة وإتقان',
    'hero.subtitle': 'شركة الإنشاء المتخصصة للمقاولات (SPCO) تقدم حلولاً هندسية بمواصفات عالمية.',
    'hero.cta': 'استكشف مشاريعنا',
    'about.title': 'من نحن',
    'about.desc': 'تعتبر SPCO رائدة في مجال المقاولات، ملتزمة بالجودة والسلامة والابتكار.',
    'services.title': 'خبراتنا',
    'projects.title': 'مشاريع مميزة',
    'stats.projects': 'مشروع منجز',
    'stats.area': 'متر مربع',
    'stats.clients': 'عميل سعيد',
    'contact.title': 'تواصل معنا',
    'footer.rights': 'جميع الحقوق محفوظة © SPCO 2025',
  }
};

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');

  useEffect(() => {
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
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
