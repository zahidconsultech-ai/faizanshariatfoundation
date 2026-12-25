import { createContext, useContext, useEffect, useState } from 'react';

const LangContext = createContext(null);

export function LangProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem('fsf_lang') === 'en' ? 'en' : 'ur';
    } catch {
      return 'ur';
    }
  });

  useEffect(() => {
    const isUr = lang === 'ur';
    document.documentElement.lang = isUr ? 'ur' : 'en';
    document.documentElement.dir = isUr ? 'rtl' : 'ltr';
    try {
      localStorage.setItem('fsf_lang', lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  const toggleLang = () => setLang((prev) => (prev === 'ur' ? 'en' : 'ur'));
  const t = (urText, enText) => (lang === 'ur' ? urText : enText);

  return (
    <LangContext.Provider value={{ lang, setLang, toggleLang, isUr: lang === 'ur', t }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}
