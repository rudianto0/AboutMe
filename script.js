(() => {
  "use strict";

  // ── Translations ──
  const translations = {
    id: {
      heroBio:
        "Seorang Fullstack Developer dengan pengalaman lebih dari 3 tahun di dunia IT. Dikenal sebagai pribadi yang kadang ceria, kadang pendiam — tergantung seberapa dekat Anda mengenal saya. Saya menikmati problem solving dan perancangan sistem, serta selalu mengutamakan kualitas dan clean code dalam setiap pekerjaan. Di luar coding, saya menghabiskan waktu dengan bermain game online, menonton anime, dan bermain badminton. Saat ini saya mulai tertarik mempelajari bidang manajemen IT sebagai langkah pengembangan karir selanjutnya.",
      aboutTitle: "Tentang Saya",
      dobLabel: "Tanggal Lahir",
      dobValue: "28 Februari 2000",
      ageLabel: "Usia",
      ageUnit: "Tahun",
      genderLabel: "Jenis Kelamin",
      genderValue: "Laki-laki",
      locationLabel: "Domisili",
      hobbyLabel: "Hobi",
      eduTitle: "Pendidikan & Keahlian",
      eduSubtitle: "Pendidikan",
      eduMajor: "Teknik Informatika",
      skillsSubtitle: "Keahlian",
      contactTitle: "Kontak & Sosial Media",
      quoteText:
        "Hal kecil yang dilakukan secara konsisten akan menghasilkan perubahan besar.",
      prevBtn: "Sebelumnya",
      nextBtn: "Selanjutnya",
    },
    en: {
      heroBio:
        "A Fullstack Developer with over 3 years of experience in the IT industry. Known as someone who can be cheerful yet quiet — depending on how well you know me. I enjoy problem solving and system design, always prioritizing quality and clean code in every project. Outside of coding, I spend my time playing online games, watching anime, and playing badminton. Currently, I'm exploring IT management as my next career development path.",
      aboutTitle: "About Me",
      dobLabel: "Date of Birth",
      dobValue: "February 28, 2000",
      ageLabel: "Age",
      ageUnit: "Years",
      genderLabel: "Gender",
      genderValue: "Male",
      locationLabel: "Location",
      hobbyLabel: "Hobby",
      eduTitle: "Education & Skills",
      eduSubtitle: "Education",
      eduMajor: "Informatics Engineering",
      skillsSubtitle: "Skills",
      contactTitle: "Contact & Social Media",
      quoteText:
        "Small things done consistently will lead to great changes.",
      prevBtn: "Previous",
      nextBtn: "Next",
    },
  };

  // ── State ──
  let currentSlide = 0;
  let currentLang = "id";
  const totalSlides = document.querySelectorAll(".slide").length;

  // ── DOM references ──
  const slidesContainer = document.getElementById("slidesContainer");
  const btnPrev = document.getElementById("btnPrev");
  const btnNext = document.getElementById("btnNext");
  const langToggle = document.getElementById("langToggle");
  const flagIcon = document.getElementById("flagIcon");
  const langLabel = document.getElementById("langLabel");
  const indicatorsEl = document.getElementById("indicators");

  // ── Build indicators ──
  for (let i = 0; i < totalSlides; i++) {
    const dot = document.createElement("div");
    dot.classList.add("indicator-dot");
    if (i === 0) dot.classList.add("active");
    dot.addEventListener("click", () => goToSlide(i));
    indicatorsEl.appendChild(dot);
  }

  // ── Calculate age dynamically ──
  function calcAge() {
    const dob = new Date(2000, 1, 28); // Feb 28 2000
    const today = new Date();
    let age = today.getFullYear() - dob.getFullYear();
    const m = today.getMonth() - dob.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) {
      age--;
    }
    return age;
  }

  function updateAge() {
    const ageEl = document.getElementById("ageValue");
    if (ageEl) {
      const unitText =
        currentLang === "id"
          ? translations.id.ageUnit
          : translations.en.ageUnit;
      ageEl.innerHTML = calcAge() + " <span data-i18n='ageUnit'>" + unitText + "</span>";
    }
  }

  // ── Navigation ──
  function goToSlide(index) {
    if (index < 0 || index >= totalSlides) return;
    currentSlide = index;
    slidesContainer.style.transform = "translateX(-" + currentSlide * 100 + "vw)";
    updateButtons();
    updateIndicators();
  }

  function updateButtons() {
    btnPrev.disabled = currentSlide === 0;
    btnNext.disabled = currentSlide === totalSlides - 1;
  }

  function updateIndicators() {
    const dots = indicatorsEl.querySelectorAll(".indicator-dot");
    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === currentSlide);
    });
  }

  btnPrev.addEventListener("click", () => goToSlide(currentSlide - 1));
  btnNext.addEventListener("click", () => goToSlide(currentSlide + 1));

  // ── Keyboard navigation ──
  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      goToSlide(currentSlide + 1);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      goToSlide(currentSlide - 1);
    }
  });

  // ── Touch / Swipe support ──
  let touchStartX = 0;
  let touchEndX = 0;

  document.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  document.addEventListener("touchend", (e) => {
    touchEndX = e.changedTouches[0].screenX;
    const diff = touchStartX - touchEndX;
    if (Math.abs(diff) > 60) {
      if (diff > 0) {
        goToSlide(currentSlide + 1);
      } else {
        goToSlide(currentSlide - 1);
      }
    }
  }, { passive: true });

  // ── Language Toggle ──
  function applyLanguage(lang) {
    currentLang = lang;
    const dict = translations[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    document.documentElement.lang = lang === "id" ? "id" : "en";
    flagIcon.textContent = lang === "id" ? "\u{1F1EE}\u{1F1E9}" : "\u{1F1FA}\u{1F1F8}";
    langLabel.textContent = lang === "id" ? "ID" : "EN";

    updateAge();
  }

  langToggle.addEventListener("click", () => {
    const newLang = currentLang === "id" ? "en" : "id";
    applyLanguage(newLang);
  });

  // ── Init ──
  updateAge();
  updateButtons();
})();
