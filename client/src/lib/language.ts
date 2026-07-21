import { translations, Language, TranslationKey } from "@/data/translations";

class LanguageService {
  private currentLanguage: Language = 'en';
  private listeners: Set<(language: Language) => void> = new Set();

  constructor() {
    // Load saved language from localStorage
    const savedLanguage = localStorage.getItem('soilmate-language') as Language;
    if (savedLanguage && translations[savedLanguage]) {
      this.currentLanguage = savedLanguage;
    }
  }

  getCurrentLanguage(): Language {
    return this.currentLanguage;
  }

  setLanguage(language: Language): void {
    if (translations[language]) {
      this.currentLanguage = language;
      localStorage.setItem('soilmate-language', language);
      this.notifyListeners();
    }
  }

  translate(key: TranslationKey): string {
    return translations[this.currentLanguage][key] || translations.en[key] || key;
  }

  t = this.translate.bind(this);

  subscribe(callback: (language: Language) => void): () => void {
    this.listeners.add(callback);
    return () => this.listeners.delete(callback);
  }

  private notifyListeners(): void {
    this.listeners.forEach(callback => callback(this.currentLanguage));
  }

  // Helper method to get language display name
  getLanguageDisplayName(language: Language): string {
    const names: Record<Language, string> = {
      en: 'EN',
      hi: 'हिं'
    };
    return names[language] || language;
  }
}

export const languageService = new LanguageService();

// React hook for using language service
import { useState, useEffect } from 'react';

export function useLanguage() {
  const [language, setLanguage] = useState(languageService.getCurrentLanguage());

  useEffect(() => {
    return languageService.subscribe(setLanguage);
  }, []);

  const changeLanguage = (newLanguage: Language) => {
    languageService.setLanguage(newLanguage);
  };

  const t = (key: TranslationKey) => languageService.translate(key);

  return {
    language,
    changeLanguage,
    t
  };
}
