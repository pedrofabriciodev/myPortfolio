import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { en } from '../locales/en';
import { pt } from '../locales/pt';
import { detectLanguage, readSavedLanguage, LANGUAGE_STORAGE_KEY, type Language } from '../locales/language';
import type { PortfolioTranslations } from '../locales/types';
import { LanguageContext } from './LanguageContext';

const translations: Record<Language, PortfolioTranslations> = { pt, en };

const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>(detectLanguage);
  const manualLanguage = useRef<Language | null>(readSavedLanguage());
  const content = translations[language];

  const changeLanguage = useCallback((nextLanguage: Language) => {
    manualLanguage.current = nextLanguage;
    setLanguage(nextLanguage);
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, nextLanguage);
    } catch {
      // The current visit still uses the selected language when storage is unavailable.
    }
  }, []);

  useEffect(() => {
    const updateLanguage = () => setLanguage(manualLanguage.current ?? detectLanguage());
    const onStorage = (event: StorageEvent) => {
      if (event.key === LANGUAGE_STORAGE_KEY || event.key === null) {
        manualLanguage.current = readSavedLanguage();
        updateLanguage();
      }
    };
    window.addEventListener('languagechange', updateLanguage);
    window.addEventListener('storage', onStorage);
    return () => {
      window.removeEventListener('languagechange', updateLanguage);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  useEffect(() => {
    document.documentElement.lang = language === 'pt' ? 'pt-BR' : 'en';
    document.title = content.seo.title;
    const metadata = [
      ['meta[name="description"]', content.seo.description],
      ['meta[property="og:title"]', content.seo.title],
      ['meta[property="og:description"]', content.seo.socialDescription],
      ['meta[property="og:locale"]', language === 'pt' ? 'pt_BR' : 'en_US'],
    ];
    for (const [selector, value] of metadata) {
      document.querySelector(selector)?.setAttribute('content', value);
    }
  }, [language, content]);

  const value = useMemo(() => ({ language, content, changeLanguage }), [language, content, changeLanguage]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export default LanguageProvider;
