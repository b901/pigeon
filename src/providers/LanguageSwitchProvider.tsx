import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from 'react';
import i18next, { InitOptions } from 'i18next';

import { useAsyncStorage } from '~hooks/useAsyncStorage';
// Import your translation files
import enTranslation from '../i18n/en.json';
import esTranslation from '../i18n/es.json';
import srTranslation from '../i18n/sr.json';
import { ASYNC_STORAGE_KEYS } from '~constants/keys';

// Configure i18next
i18next.init({
  lng: 'en',
  resources: {
    en: { translation: enTranslation },
    es: { translation: esTranslation },
    sr: { translation: srTranslation },
  },
  fallbackLng: 'en',
  compatibilityJSON: 'v3',
  interpolation: {
    escapeValue: false, // not needed for React as it escapes by default
  },
} as InitOptions);

// Define the context
type TranslationContextType = {
  t: (key: string) => string;
  changeLanguage: (lng: string) => void;
  language: string | null;
};

export const TranslationContext = createContext<
  TranslationContextType | undefined
>(undefined);

// Create the provider component
export const TranslationProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [selectedLanguage, setSelectedLanguage] = useState<string | null>(null);
   const { setData, getData } = useAsyncStorage();
  useEffect(() => {
    // Load language from AsyncStorage
    const loadLanguage = async () => {
      try {
        const storedLanguage = await getData(
          ASYNC_STORAGE_KEYS.LANGUAGE_KEY,
          
        );
        if (storedLanguage) {
          changeLanguage(storedLanguage);
        }
      } catch (error) {
        console.error('Error loading language from AsyncStorage:', error);
      }
    };

    loadLanguage();
  }, []);

  const changeLanguage = async (lng: string) => {
    i18next.changeLanguage(lng);
    setSelectedLanguage(lng);

    // Save language to AsyncStorage
    try {
      await setData(ASYNC_STORAGE_KEYS.LANGUAGE_KEY, lng);
    } catch (error) {
      console.error('Error saving language to AsyncStorage:', error);
    }
  };

  const value: TranslationContextType = {
    t: i18next.t.bind(i18next),
    changeLanguage,
    language: selectedLanguage,
  };

  return (
    <TranslationContext.Provider value={value}>
      {children}
    </TranslationContext.Provider>
  );
};

// Custom hook to use the translation context
export const useTranslation = (): TranslationContextType => {
  const context = useContext(TranslationContext);
  if (!context) {
    throw new Error('useTranslation must be used within a TranslationProvider');
  }
  return context;
};
