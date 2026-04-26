(() => {
  'use strict';

  const professionalBtn = document.getElementById('goProfessional');
  const personalBtn = document.getElementById('goPersonal');

  if (professionalBtn) {
    professionalBtn.addEventListener('click', () => {
      window.location.href = './professional.html';
    });
  }

  if (personalBtn) {
    personalBtn.addEventListener('click', () => {
      window.location.href = './personal.html';
    });
  }
})();
