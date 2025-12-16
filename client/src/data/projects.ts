export const projectsData = [
  {
    id: "m670",
    title: {
      en: "Towers Yousur 690",
      ar: "أبراج يسر 690"
    },
    location: {
      en: "Abu Bakr Al-Siddiq Road, Al-Riyadh District",
      ar: "طريق أبي بكر الصديق، حي الرياض"
    },
    description: {
      en: "A landmark mixed-use development featuring 2 basement levels and 3 upper floors. The project spans a construction area of 5,000 m² with a total floor area of 3,500 m², showcasing modern architectural excellence.",
      ar: "مشروع متعدد الاستخدامات يقع في موقع استراتيجي، يتكون من طابقين بدروم و 3 طوابق علوية. تبلغ مساحة البناء 5,000 متر مربع، والمساحة الطابقية 3,500 متر مربع، مما يعكس التميز المعماري الحديث."
    },
    specs: [
      { label: { en: "Construction Area", ar: "مساحة البناء" }, value: "5,000 m²" },
      { label: { en: "Floor Area", ar: "المساحة الطابقية" }, value: "3,500 m²" },
      { label: { en: "Floors", ar: "الأدوار" }, value: { en: "2 Basements + 3 Upper", ar: "2 بدروم + 3 علوي" } },
      { label: { en: "Project Code", ar: "كود المشروع" }, value: "M670" }
    ],
    client: {
      en: "Alyat Al-Emaar Company",
      ar: "شركة عالية الإعمار"
    },
    code: "M670",
    image: "/images/project-m670.jpg",
    category: "mixed-use"
  },
  {
    id: "commercial-center",
    title: {
      en: "Luxury Commercial Center",
      ar: "مركز تجاري فاخر"
    },
    location: {
      en: "Riyadh, Saudi Arabia",
      ar: "الرياض، المملكة العربية السعودية"
    },
    description: {
      en: "A high-end commercial hub designed to provide a premium shopping and dining experience.",
      ar: "مركز تجاري راقي مصمم لتوفير تجربة تسوق وتناول طعام متميزة."
    },
    specs: [
      { label: { en: "Status", ar: "الحالة" }, value: { en: "Completed", ar: "منجز" } },
      { label: { en: "Type", ar: "النوع" }, value: { en: "Commercial", ar: "تجاري" } }
    ],
    client: {
      en: "Private Client",
      ar: "عميل خاص"
    },
    code: "C102",
    image: "/images/hero-clean.jpg", // Placeholder using clean hero
    category: "commercial"
  },
  {
    id: "modern-villas",
    title: {
      en: "Modern Residential Villas",
      ar: "فلل سكنية حديثة"
    },
    location: {
      en: "Jeddah, Saudi Arabia",
      ar: "جدة، المملكة العربية السعودية"
    },
    description: {
      en: "Contemporary residential villas featuring smart home technology and sustainable design.",
      ar: "فلل سكنية معاصرة تتميز بتقنيات المنزل الذكي والتصميم المستدام."
    },
    specs: [
      { label: { en: "Status", ar: "الحالة" }, value: { en: "Under Construction", ar: "قيد الإنشاء" } },
      { label: { en: "Type", ar: "النوع" }, value: { en: "Residential", ar: "سكني" } }
    ],
    client: {
      en: "Real Estate Developer",
      ar: "مطور عقاري"
    },
    code: "R205",
    image: "/images/services-clean.jpg", // Placeholder using clean services
    category: "residential"
  }
];
