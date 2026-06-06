import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import translations from '../translations';

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [language, setLanguageState] = useState(() => {
    try { return localStorage.getItem('auhotel_lang') || 'en'; }
    catch { return 'en'; }
  });

  useEffect(() => {
    try { localStorage.setItem('auhotel_lang', language); }
    catch {}
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = useCallback((code) => {
    setLanguageState(code);
  }, []);

  const t = useCallback((key) => {
    if (!key) return '';
    const langData = translations[language];
    if (langData && langData[key] !== undefined && langData[key] !== null) {
      return langData[key];
    }
    const fallback = translations['en'];
    if (fallback && fallback[key] !== undefined && fallback[key] !== null) {
      return fallback[key];
    }
    return key;
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useTranslation = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useTranslation must be used within LanguageProvider');
  return ctx;
};

export default LanguageContext;
