const translations = window.TRANSLATIONS || {};
const langOptions = document.querySelectorAll('.lang-option');
const langCurrent = document.querySelector('.lang-current');

const getDefaultText = (element) => {
  if (!element.dataset.defaultText) {
    element.dataset.defaultText = element.textContent.trim();
  }
  return element.dataset.defaultText;
};

const getDefaultPlaceholder = (element) => {
  if (!element.dataset.defaultPlaceholder) {
    element.dataset.defaultPlaceholder = element.getAttribute('placeholder') || '';
  }
  return element.dataset.defaultPlaceholder;
};

const applyTranslations = (lang) => {
  const dictionary = translations[lang] || {};
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    const value = dictionary[key] || getDefaultText(el);
    el.textContent = value;
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    const value = dictionary[key] || getDefaultPlaceholder(el);
    el.setAttribute('placeholder', value);
  });

  if (langCurrent) {
    langCurrent.textContent = lang.toUpperCase();
  }
};

const setLanguage = (lang) => {
  localStorage.setItem('language', lang);
  applyTranslations(lang);
  langOptions.forEach((option) => {
    option.classList.toggle('active', option.dataset.lang === lang);
  });
};

langOptions.forEach((option) => {
  option.addEventListener('click', () => {
    setLanguage(option.dataset.lang);
  });
});

const storedLang = localStorage.getItem('language') || 'en';
setLanguage(storedLang);
