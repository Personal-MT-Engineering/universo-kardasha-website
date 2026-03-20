import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import ptBR from './pt-BR/translation.json';
import en from './en/translation.json';

const resources = {
  'pt-BR': { translation: ptBR },
  en: { translation: en },
};

i18n.use(initReactI18next).init({
  resources,
  lng: 'pt-BR',
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
  react: {
    useSuspense: true,
  },
  detection: {
    order: ['localStorage', 'navigator'],
    caches: ['localStorage'],
  },
});

export default i18n;
