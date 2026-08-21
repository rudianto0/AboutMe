(() => {
  'use strict';

  // Highlight the active navigation link based on the section in view.
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  if (navLinks.length === 0) return;

  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if (!('IntersectionObserver' in window) || sections.length === 0) return;

  const setActive = (id) => {
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    },
    { rootMargin: '-35% 0px -60% 0px', threshold: 0 }
  );

  sections.forEach((section) => observer.observe(section));
})();
