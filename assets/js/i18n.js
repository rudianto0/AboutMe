(() => {
  'use strict';

  const STORAGE_KEY = 'aboutme_lang';

  const translations = {
    id: {
      // Common
      'nav.back': '← Kembali',
      'nav.toProfessional': 'Ke Mode Profesional',
      'nav.toPersonal': 'Ke Mode Personal',
      'toggle.lang': 'Ganti Bahasa',

      // Home
      'home.brandTitle': 'Rian Rudianto',
      'home.brandSubtitle': 'Pilih cara mengenal saya',
      'home.navProfessional': 'Mode Profesional',
      'home.navPersonal': 'Mode Personal',
      'home.title': 'About Me',
      'home.lead':
        'Silakan pilih salah satu opsi di bawah ini. Informasi personal dilindungi dengan password dan password harus diminta dulu via WhatsApp.',
      'home.choiceProfessionalTitle': 'Mengenal saya secara profesional',
      'home.choiceProfessionalDesc': 'Profil kerja, ringkasan pengalaman, skill, serta kontak profesional.',
      'home.choiceProfessionalBtn': 'Buka Profesional',
      'home.choicePersonalTitle': 'Mengenal saya secara personal',
      'home.choicePersonalDesc':
        'Informasi personal hanya bisa dibuka setelah memasukkan password yang Anda minta dulu ke saya via WhatsApp.',
      'home.choicePersonalBtn': 'Buka Personal',
      'home.footer': '© {year} Rian Rudianto',

      // Professional
      'pro.brandTitle': 'Mode Profesional',
      'pro.brandSubtitle': 'Ringkasan profil & kontak profesional',
      'pro.role': 'Fullstack Developer (Backend Focus)',
      'pro.heroBio':
        'Fullstack Developer dengan pengalaman lebih dari 3 tahun, dengan fokus utama di backend. Terbiasa membangun API yang rapi, stabil, dan mudah dipelihara, serta mengutamakan kualitas dan clean code.',
      'pro.summaryTitle': 'Ringkasan Profesional',
      'pro.summaryText':
        'Saya berpengalaman mengembangkan aplikasi pada domain multifinance, asset management, dan maintenance management system. Selain development, saya juga terbiasa dengan deployment dan operasional aplikasi di lingkungan Windows Server, termasuk IIS.',
      'pro.skillsTitle': 'Kemampuan (CV)',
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
      'pro.growth1': 'IT Management (pengembangan karir jangka panjang)',
      'pro.growth2': 'System design & architecture',
      'pro.growth3': 'Best practices & kualitas kode',
      'pro.contactTitle': 'Kontak & Sosial',
      'pro.contactEmail': '✉️ Email — rian.rudianto@outlook.com',
      'pro.contactWa': '📱 WhatsApp — +62 821-9732-9908',
      'pro.contactLi': '💼 LinkedIn — rian-rudianto',
      'pro.contactGh': '🐙 GitHub — rudianto0',

      // Personal
      'personal.brandTitle': 'Mode Personal',
      'personal.brandSubtitle': 'Informasi personal dilindungi password',
      'personal.gateTitle': 'Masukkan Password',
      'personal.gateLead':
        'Password tidak dibagikan di halaman ini. Silakan minta password dulu ke saya via WhatsApp.',
      'personal.passwordPlaceholder': 'Masukkan password…',
      'personal.unlockBtn': 'Buka',
      'personal.requestBtn': 'Minta Password via WhatsApp',
      'personal.notice.empty': 'Password masih kosong. Silakan isi dulu.',
      'personal.notice.wrong': 'Password salah. Silakan minta password via WhatsApp.',
      'personal.notice.correct': 'Password benar. Informasi personal dibuka.',

      'personal.intro':
        'Saya cenderung pendiam, pemalu, dan cukup introvert—terutama untuk urusan yang sifatnya personal. Dalam keseharian, saya jarang keluar rumah kalau memang tidak ada kebutuhan.',
      'personal.aboutTitle': 'Tentang Saya (Versi Personal)',
      'personal.aboutText':
        'Dalam pertemanan, saya sangat menghargai kejujuran dan keterbukaan. Kalau sudah dekat, saya sering menjadi tempat bercerita untuk hal-hal yang serius. Namun, ada satu hal yang sulit saya toleransi: ketika kepercayaan sudah hilang, saya tidak mudah untuk percaya kembali.',
      'personal.commTitle': 'Gaya Komunikasi',
      'personal.commText':
        'Saya lebih nyaman berbicara langsung dan berhadapan dibanding lewat telepon atau chat. Saya juga tipe yang to the point dan tidak suka bertele-tele.',
      'personal.commNote':
        'Kekurangannya: saya bisa terlihat kaku, boring, dan kurang bisa basa-basi. Tapi ketika pembicaraan mengarah ke hal yang serius, saya biasanya bisa menunjukkan sisi terbaik saya.',
      'personal.eduGoalTitle': 'Tujuan Pendidikan',
      'personal.eduGoalText': 'Target dekat saya adalah melanjutkan pendidikan S2. Dalam jangka panjang, saya ingin melanjutkan sampai PhD.',
      'personal.careerGoalTitle': 'Tujuan Karir',
      'personal.careerGoalText':
        'Dalam jangka menengah, saya menargetkan bisa masuk jajaran manajemen di awal usia 30-an. Untuk jangka panjang, saya ingin bertumbuh sampai level VP, bahkan C-level.',
      'personal.socialTitle': 'Sosial Media',
      'personal.socialWa': '📱 WhatsApp',
      'personal.socialIg': '📸 Instagram',
      'personal.socialLi': '💼 LinkedIn',
      'personal.socialGh': '🐙 GitHub',
      'personal.dobTitle': 'Tanggal Lahir',
      'personal.ageTitle': 'Usia',
      'personal.ageUnit': 'tahun',
      'personal.genderTitle': 'Jenis Kelamin',
      'personal.locationTitle': 'Domisili',
      'personal.hobbyTitle': 'Hobi',
      'personal.quoteTitle': 'Quote',
      'personal.quoteText': '“Hal kecil yang dilakukan secara konsisten akan menghasilkan perubahan besar.”',
    },
    en: {
      // Common
      'nav.back': '← Back',
      'nav.toProfessional': 'Go to Professional',
      'nav.toPersonal': 'Go to Personal',
      'toggle.lang': 'Switch Language',

      // Home
      'home.brandTitle': 'Rian Rudianto',
      'home.brandSubtitle': 'Choose how to get to know me',
      'home.navProfessional': 'Professional',
      'home.navPersonal': 'Personal',
      'home.title': 'About Me',
      'home.lead':
        'Please choose one option below. Personal information is protected by a password that you must request via WhatsApp first.',
      'home.choiceProfessionalTitle': 'Get to know me professionally',
      'home.choiceProfessionalDesc': 'Work profile, experience summary, skills, and professional contacts.',
      'home.choiceProfessionalBtn': 'Open Professional',
      'home.choicePersonalTitle': 'Get to know me personally',
      'home.choicePersonalDesc':
        'Personal information can only be opened after entering a password you request from me via WhatsApp.',
      'home.choicePersonalBtn': 'Open Personal',
      'home.footer': '© {year} Rian Rudianto',

      // Professional
      'pro.brandTitle': 'Professional Mode',
      'pro.brandSubtitle': 'Profile summary & professional contacts',
      'pro.role': 'Fullstack Developer (Backend Focus)',
      'pro.heroBio':
        'Fullstack Developer with 3+ years of experience, primarily focused on backend. Used to building clean, stable, and maintainable APIs while prioritizing quality and clean code.',
      'pro.summaryTitle': 'Professional Summary',
      'pro.summaryText':
        'I have experience building applications in the multifinance, asset management, and maintenance management system domains. Beyond development, I am comfortable with deploying and operating applications on Windows Server environments, including IIS.',
      'pro.skillsTitle': 'Skills (CV)',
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
      'pro.growth1': 'IT Management (long-term career growth)',
      'pro.growth2': 'System design & architecture',
      'pro.growth3': 'Best practices & code quality',
      'pro.contactTitle': 'Contact & Social',
      'pro.contactEmail': '✉️ Email — rian.rudianto@outlook.com',
      'pro.contactWa': '📱 WhatsApp — +62 821-9732-9908',
      'pro.contactLi': '💼 LinkedIn — rian-rudianto',
      'pro.contactGh': '🐙 GitHub — rudianto0',

      // Personal
      'personal.brandTitle': 'Personal Mode',
      'personal.brandSubtitle': 'Personal info is password-protected',
      'personal.gateTitle': 'Enter Password',
      'personal.gateLead':
        "The password is not shared on this page. Please request it from me via WhatsApp first.",
      'personal.passwordPlaceholder': 'Enter password…',
      'personal.unlockBtn': 'Unlock',
      'personal.requestBtn': 'Request Password via WhatsApp',
      'personal.notice.empty': 'Password is empty. Please enter it first.',
      'personal.notice.wrong': 'Incorrect password. Please request it via WhatsApp.',
      'personal.notice.correct': 'Correct password. Personal information unlocked.',

      'personal.intro':
        'I tend to be quiet, shy, and quite introverted—especially in personal matters. In daily life, I rarely go out unless I really need to.',
      'personal.aboutTitle': 'About Me (Personal)',
      'personal.aboutText':
        'In friendships, I value honesty and openness. Once I am close to someone, I often become a place to share serious life stories. However, there is one thing I find hard to tolerate: once trust is broken, it is not easy for me to trust again.',
      'personal.commTitle': 'Communication Style',
      'personal.commText':
        'I prefer talking face-to-face rather than through calls or chat. I also tend to be direct and avoid unnecessary small talk.',
      'personal.commNote':
        'My weakness in communication: I can come across as stiff, boring, and not great at small talk. But when the conversation is serious, I can show my strengths.',
      'personal.eduGoalTitle': 'Education Goals',
      'personal.eduGoalText': 'My near-term goal is to pursue a Master’s degree. In the long run, I aim to continue up to a PhD.',
      'personal.careerGoalTitle': 'Career Goals',
      'personal.careerGoalText':
        'In the medium term, I aim to move into management in my early 30s. Long term, I want to grow to VP level, and even C-level.',
      'personal.socialTitle': 'Social Media',
      'personal.socialWa': '📱 WhatsApp',
      'personal.socialIg': '📸 Instagram',
      'personal.socialLi': '💼 LinkedIn',
      'personal.socialGh': '🐙 GitHub',
      'personal.dobTitle': 'Date of Birth',
      'personal.ageTitle': 'Age',
      'personal.ageUnit': 'years',
      'personal.genderTitle': 'Gender',
      'personal.locationTitle': 'Location',
      'personal.hobbyTitle': 'Hobby',
      'personal.quoteTitle': 'Quote',
      'personal.quoteText': '“Small things done consistently will lead to great changes.”',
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
