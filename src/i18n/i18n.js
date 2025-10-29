import i18n from 'i18next';
import {initReactI18next} from 'react-i18next';

import es from './es/es.json';

export const resources = {
  es: {
    translation: es,
  },
};

i18n.use(initReactI18next).init({
  compatibilityJSON: 'v3',
  resources,
  lng: 'es',
  fallbackLng: 'es',
  interpolation: {
    escapeValue: false, // react already safes from xss
  },
});

export default i18n;
