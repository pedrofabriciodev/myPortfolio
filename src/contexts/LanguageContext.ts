import { createContext, useContext } from 'react';
import type { Language } from '../locales/language';
import type { PortfolioTranslations } from '../locales/types';

interface LanguageContextValue {
  language: Language;
  content: PortfolioTranslations;
  changeLanguage: (language: Language) => void;
}

export const LanguageContext = createContext<LanguageContextValue | null>(null);

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used inside LanguageProvider');
  return context;
};
