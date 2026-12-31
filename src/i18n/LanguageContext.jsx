import { createContext, useContext, useEffect, useState } from 'react';

const GCC_COUNTRIES = new Set(['AE', 'SA', 'QA', 'KW', 'BH', 'OM']);
const GCC_TIMEZONES = new Set([
  'Asia/Dubai',
  'Asia/Riyadh',
  'Asia/Qatar',
  'Asia/Kuwait',
  'Asia/Bahrain',
  'Asia/Muscat',
]);
const STORAGE_KEY = 'teqrix_lang_choice';

function getInitialLang() {
  if (typeof window === 'undefined') return 'en';

  // 1. Explicit URL query (?lang=ar or ?lang=en) for easy testing/sharing
  const params = new URLSearchParams(window.location.search);
  const queryLang = params.get('lang');
  if (queryLang === 'ar' || queryLang === 'en') {
    return queryLang;
  }

  // 2. Saved manual user preference
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'ar' || saved === 'en') return saved;
  } catch {}

  // 3. Instant local check: GCC timezone or Arabic browser locale
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (tz && GCC_TIMEZONES.has(tz)) return 'ar';
  } catch {}

  if (navigator.language && navigator.language.toLowerCase().startsWith('ar')) {
    return 'ar';
  }

  return 'en';
}

const LanguageContext = createContext({
  lang: 'en',
  isAr: false,
  setLang: () => {},
  toggleLang: () => {},
});

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(getInitialLang);

  // Sync <html lang dir> and page title
  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang === 'ar' ? 'ar' : 'en';
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';
    html.classList.toggle('lang-ar', lang === 'ar');
    document.title =
      lang === 'ar'
        ? 'تكريكس | تصميم المواقع، تطبيقات الجوال والبرمجة الخاصة'
        : 'Teqrix | Custom Software, Websites & Mobile App Development';
  }, [lang]);

  // Background IP geolocation check for GCC countries if user hasn't manually overridden
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    if (params.get('lang')) return;
    try {
      if (window.localStorage.getItem(STORAGE_KEY)) return;
    } catch {}

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3500);

    fetch('https://api.country.is/', { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!data || !data.country) return;
        const code = String(data.country).toUpperCase();
        if (GCC_COUNTRIES.has(code)) {
          setLangState('ar');
        }
      })
      .catch(() => {})
      .finally(() => clearTimeout(timer));

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, []);

  const setLang = (next) => {
    const normalized = next === 'ar' ? 'ar' : 'en';
    setLangState(normalized);
    try {
      window.localStorage.setItem(STORAGE_KEY, normalized);
    } catch {}
  };

  const toggleLang = () => setLang(lang === 'ar' ? 'en' : 'ar');

  return (
    <LanguageContext.Provider value={{ lang, isAr: lang === 'ar', setLang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
