(() => {
  'use strict';

  const PASSWORD = 'RudiInformation';

  // Update this number if needed (format: countrycode + number, no + sign)
  const WHATSAPP_NUMBER = '6282197329908';

  const input = document.getElementById('personalPassword');
  const submitBtn = document.getElementById('submitPassword');
  const requestBtn = document.getElementById('requestPassword');
  const notice = document.getElementById('passwordNotice');
  const gate = document.getElementById('passwordGate');
  const content = document.getElementById('personalContent');

  function setNotice(message, type) {
    if (!notice) return;
    notice.textContent = message;
    notice.classList.remove('hidden', 'error', 'success');
    notice.classList.add(type);
  }

  function buildWhatsAppLink() {
    const text =
      'Halo Rudi, saya ingin meminta password untuk melihat informasi personal di landing page kamu. Terima kasih!';
    const encoded = encodeURIComponent(text);
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
  }

  function unlockIfValid() {
    const value = (input?.value ?? '').trim();

    if (!value) {
      setNotice('Password masih kosong. Silakan isi dulu.', 'error');
      return;
    }

    if (value !== PASSWORD) {
      setNotice('Password salah. Silakan minta password via WhatsApp.', 'error');
      return;
    }

    setNotice('Password benar. Informasi personal dibuka.', 'success');
    gate?.classList.add('hidden');
    content?.classList.remove('hidden');
  }

  if (requestBtn) {
    requestBtn.addEventListener('click', () => {
      window.open(buildWhatsAppLink(), '_blank', 'noopener,noreferrer');
    });
  }

  if (submitBtn) {
    submitBtn.addEventListener('click', unlockIfValid);
  }

  if (input) {
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') unlockIfValid();
    });
  }
})();
