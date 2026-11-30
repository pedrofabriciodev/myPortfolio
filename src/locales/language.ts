export type Language = 'pt' | 'en';

export const LANGUAGE_STORAGE_KEY = 'portfolio.language';

export const resolveLanguage = (browserLanguage?: string, savedLanguage?: string | null): Language => {
  if (savedLanguage === 'pt' || savedLanguage === 'en') return savedLanguage;
  const primaryLanguage = browserLanguage?.toLowerCase().split('-')[0];
  return primaryLanguage === 'pt' ? 'pt' : 'en';
};

export const readSavedLanguage = (): Language | null => {
  try {
    const value = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    return value === 'pt' || value === 'en' ? value : null;
  } catch {
    return null;
  }
};

export const detectLanguage = (): Language => {
  if (typeof window === 'undefined') return 'pt';
  return resolveLanguage(navigator.languages?.[0] || navigator.language, readSavedLanguage());
};
