(() => {
  const controls = document.querySelector('.language-switch');
  const buttons = controls.querySelectorAll('button[data-lang]');

  function showLanguage(lang) {
    document.documentElement.lang = lang;
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button.dataset.lang === lang));
    }
    for (const attribute of ['alt', 'title', 'aria-label']) {
      for (const element of document.querySelectorAll('[data-ko-' + attribute + ']')) {
        const englishKey = 'data-en-' + attribute;
        if (!element.hasAttribute(englishKey)) {
          element.setAttribute(englishKey, element.getAttribute(attribute));
        }
        element.setAttribute(attribute, element.getAttribute('data-' + lang + '-' + attribute));
      }
    }
    document.title = document.querySelector('.publication-title').innerText.replace(/\s+/g, ' ').trim();
  }

  for (const button of buttons) {
    button.addEventListener('click', () => {
      const lang = button.dataset.lang;
      showLanguage(lang);
      try {
        localStorage.setItem('site-lang', lang);
      } catch {
        // Switching still works for this visit when storage is unavailable.
      }
    });
  }
  showLanguage(document.documentElement.lang);
  controls.hidden = false;
})();
