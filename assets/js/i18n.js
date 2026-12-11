(() => {
  'use strict';

  const STORAGE_KEY = 'aboutme_lang';

  const translations = {
    id: {
      // Navigation
      'nav.about': 'Tentang',
      'nav.experience': 'Pengalaman',
      'nav.projects': 'Project',
      'nav.contact': 'Kontak',
      'toggle.lang': 'Ganti Bahasa',

      // Hero
      'pro.brandSubtitle': 'Fullstack Developer',
      'pro.eyebrow': 'Fullstack Developer — Backend Focus',
      'pro.heroBio':
        'Fullstack Developer dengan pengalaman lebih dari 3 tahun, dengan fokus utama di backend. Terbiasa membangun API yang rapi, stabil, dan mudah dipelihara, serta mengutamakan kualitas dan clean code.',
      'pro.ctaContact': 'Hubungi Saya',
      'pro.ctaWa': 'WhatsApp',
      'pro.ctaGh': 'GitHub',

      // Sections
      'pro.summaryTitle': 'Ringkasan Profesional',
      'pro.summaryText':
        'Saya berpengalaman mengembangkan aplikasi pada domain multifinance, asset management, dan maintenance management system. Selain development, saya juga terbiasa dengan deployment dan operasional aplikasi di lingkungan Windows Server, termasuk IIS. Saat ini saya sedang mendalami AI & Data Science sebagai fokus pengembangan karir jangka panjang.',
      'pro.skillsTitle': 'Kemampuan',
      'pro.skillsTechTitle': 'Technical Skills',
      'pro.skillsTech1': 'Backend: ASP.NET Core Web API (C#)',
      'pro.skillsTech2': 'Frontend: Angular',
      'pro.skillsTech3': 'Database: PostgreSQL, Microsoft SQL Server',
      'pro.skillsTech4': 'Deployment/Infra: IIS, Windows Server',
      'pro.skillsTech5': 'Tools: Git',
      'pro.skillsNote':
        'Catatan: fokus utama saya ada di backend, namun tetap nyaman menangani kebutuhan fullstack ketika diperlukan.',
      'pro.strengthsTitle': 'Strengths Kerja',
      'pro.strength1': 'Problem solving & system design',
      'pro.strength2': 'Clean code & maintainability',
      'pro.strength3': 'Terstruktur dalam menerjemahkan kebutuhan menjadi solusi teknis',
      'pro.strength4': 'Ownership sampai fitur stabil di production',
      'pro.expTitle': 'Pengalaman Kerja',
      'pro.expRole': 'Fullstack Developer (Backend-leaning)',
      'pro.expMeta': '3+ tahun pengalaman • Aplikasi enterprise',
      'pro.exp1': 'Membangun dan memelihara backend service berbasis ASP.NET Core Web API.',
      'pro.exp2': 'Mengembangkan fitur fullstack saat dibutuhkan, termasuk Angular untuk sisi frontend.',
      'pro.exp3': 'Mengelola integrasi database pada PostgreSQL dan Microsoft SQL Server.',
      'pro.exp4': 'Berpengalaman melakukan deployment dan troubleshooting aplikasi pada IIS/Windows Server.',
      'pro.exp5':
        'Terbiasa mengerjakan sistem dengan kebutuhan bisnis yang kompleks (multifinance, asset management, maintenance management system).',
      'pro.projectsTitle': 'Project Terpilih',
      'pro.proj1Title': 'Sistem Multifinance (Enterprise)',
      'pro.proj1Desc':
        'Berpengalaman menangani pengembangan fitur dan perbaikan sistem dengan alur bisnis yang kompleks, serta memastikan API stabil untuk kebutuhan aplikasi.',
      'pro.proj2Title': 'Asset & Maintenance Management System',
      'pro.proj2Desc':
        'Mengembangkan dan memelihara modul-modul aplikasi untuk pengelolaan asset dan maintenance, termasuk integrasi data dan kebutuhan operasional.',
      'pro.growthTitle': 'Minat Pengembangan',
      'pro.growth1': 'AI & Data Science (fokus pengembangan karir jangka panjang)',
      'pro.growth2': 'System design & architecture',
      'pro.growth3': 'Best practices & kualitas kode',
      'pro.contactTitle': 'Kontak & Sosial',
      'pro.contactEmail': '✉️ Email — rianrudianto44@gmail.com',
      'pro.contactWa': '📱 WhatsApp — +62 821-9732-9908',
      'pro.contactLi': '💼 LinkedIn — rian-rudianto',
      'pro.contactGh': '🐙 GitHub — rudianto0',
      'pro.footer': '© {year} Rian Rudianto · RudiTech',
    },
    en: {
      // Navigation
      'nav.about': 'About',
      'nav.experience': 'Experience',
      'nav.projects': 'Projects',
      'nav.contact': 'Contact',
      'toggle.lang': 'Switch Language',

      // Hero
      'pro.brandSubtitle': 'Fullstack Developer',
      'pro.eyebrow': 'Fullstack Developer — Backend Focus',
      'pro.heroBio':
        'Fullstack Developer with 3+ years of experience, primarily focused on backend. Used to building clean, stable, and maintainable APIs while prioritizing quality and clean code.',
      'pro.ctaContact': 'Contact Me',
      'pro.ctaWa': 'WhatsApp',
      'pro.ctaGh': 'GitHub',

      // Sections
      'pro.summaryTitle': 'Professional Summary',
      'pro.summaryText':
        'I have experience building applications in the multifinance, asset management, and maintenance management system domains. Beyond development, I am comfortable with deploying and operating applications on Windows Server environments, including IIS. I am currently deepening my expertise in AI & Data Science as a long-term career focus.',
      'pro.skillsTitle': 'Skills',
      'pro.skillsTechTitle': 'Technical Skills',
      'pro.skillsTech1': 'Backend: ASP.NET Core Web API (C#)',
      'pro.skillsTech2': 'Frontend: Angular',
      'pro.skillsTech3': 'Database: PostgreSQL, Microsoft SQL Server',
      'pro.skillsTech4': 'Deployment/Infra: IIS, Windows Server',
      'pro.skillsTech5': 'Tools: Git',
      'pro.skillsNote':
        'Note: my main focus is backend, but I can handle fullstack needs when required.',
      'pro.strengthsTitle': 'Work Strengths',
      'pro.strength1': 'Problem solving & system design',
      'pro.strength2': 'Clean code & maintainability',
      'pro.strength3': 'Structured in translating requirements into technical solutions',
      'pro.strength4': 'Ownership until features are stable in production',
      'pro.expTitle': 'Work Experience',
      'pro.expRole': 'Fullstack Developer (Backend-leaning)',
      'pro.expMeta': '3+ years • Enterprise applications',
      'pro.exp1': 'Build and maintain backend services using ASP.NET Core Web API.',
      'pro.exp2': 'Implement fullstack features when needed, including Angular on the frontend.',
      'pro.exp3': 'Work with PostgreSQL and Microsoft SQL Server for data integration.',
      'pro.exp4': 'Deploy and troubleshoot applications on IIS/Windows Server.',
      'pro.exp5':
        'Comfortable working with complex business flows (multifinance, asset management, maintenance management systems).',
      'pro.projectsTitle': 'Selected Projects',
      'pro.proj1Title': 'Multifinance System (Enterprise)',
      'pro.proj1Desc':
        'Worked on feature development and system improvements for complex business flows, ensuring stable APIs for application needs.',
      'pro.proj2Title': 'Asset & Maintenance Management System',
      'pro.proj2Desc':
        'Developed and maintained modules for asset and maintenance management, including data integration and operational requirements.',
      'pro.growthTitle': 'Growth Interests',
      'pro.growth1': 'AI & Data Science (long-term career focus)',
      'pro.growth2': 'System design & architecture',
      'pro.growth3': 'Best practices & code quality',
      'pro.contactTitle': 'Contact & Social',
      'pro.contactEmail': '✉️ Email — rianrudianto44@gmail.com',
      'pro.contactWa': '📱 WhatsApp — +62 821-9732-9908',
      'pro.contactLi': '💼 LinkedIn — rian-rudianto',
      'pro.contactGh': '🐙 GitHub — rudianto0',
      'pro.footer': '© {year} Rian Rudianto · RudiTech',
    },
  };

  function getStoredLang() {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored === 'en' ? 'en' : 'id';
  }

  let currentLang = getStoredLang();

  function t(key, vars) {
    const dict = translations[currentLang] || translations.id;
    let value = dict[key] ?? translations.id[key] ?? key;
    if (vars) {
      Object.keys(vars).forEach((k) => {
        value = value.replaceAll(`{${k}}`, String(vars[k]));
      });
    }
    return value;
  }

  function applyLanguage(lang) {
    currentLang = lang === 'en' ? 'en' : 'id';
    localStorage.setItem(STORAGE_KEY, currentLang);

    document.documentElement.lang = currentLang;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      el.textContent = t(key, { year: new Date().getFullYear() });
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      el.setAttribute('placeholder', t(key));
    });

    const flagIcon = document.getElementById('flagIcon');
    const langLabel = document.getElementById('langLabel');
    if (flagIcon) flagIcon.textContent = currentLang === 'id' ? '🇮🇩' : '🇺🇸';
    if (langLabel) langLabel.textContent = currentLang === 'id' ? 'ID' : 'EN';

    const toggleBtn = document.getElementById('langToggle');
    if (toggleBtn) toggleBtn.setAttribute('aria-label', t('toggle.lang'));
  }

  function toggleLanguage() {
    applyLanguage(currentLang === 'id' ? 'en' : 'id');
  }

  // Expose a small API for page scripts
  window.AppI18n = {
    t,
    getLang: () => currentLang,
    setLang: applyLanguage,
    toggle: toggleLanguage,
  };

  // Auto-wire toggle button if present
  const toggleBtn = document.getElementById('langToggle');
  if (toggleBtn) toggleBtn.addEventListener('click', toggleLanguage);

  // Init
  applyLanguage(currentLang);
})();
