import i18n from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import { initReactI18next } from 'react-i18next';
import { BRAND } from '../constants/brand';

import commonEn from './locales/en-GB/common.json';
import homeEn from './locales/en-GB/home.json';
import legalEn from './locales/en-GB/legal.json';
import productsEn from './locales/en-GB/products.json';
import commonEs from './locales/es/common.json';
import homeEs from './locales/es/home.json';
import legalEs from './locales/es/legal.json';
import productsEs from './locales/es/products.json';
import commonFr from './locales/fr/common.json';
import homeFr from './locales/fr/home.json';
import legalFr from './locales/fr/legal.json';
import productsFr from './locales/fr/products.json';
import commonRu from './locales/ru/common.json';
import homeRu from './locales/ru/home.json';
import legalRu from './locales/ru/legal.json';
import productsRu from './locales/ru/products.json';

const updateDocumentLanguage = (language: string) => {
    document.documentElement.lang = language;
    document.title = i18n.t('documentTitle', { ns: 'common', brandName: BRAND.brandName });
};

i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .on('languageChanged', updateDocumentLanguage)
    .init({
        resources: {
            es: { common: commonEs, home: homeEs, legal: legalEs, products: productsEs },
            'en-GB': { common: commonEn, home: homeEn, legal: legalEn, products: productsEn },
            fr: { common: commonFr, home: homeFr, legal: legalFr, products: productsFr },
            ru: { common: commonRu, home: homeRu, legal: legalRu, products: productsRu }
        },
        supportedLngs: ['es', 'en-GB', 'fr', 'ru'],
        fallbackLng: 'es',
        defaultNS: 'common',
        ns: ['common', 'home', 'legal', 'products'],
        detection: {
            order: ['localStorage', 'navigator'],
            lookupLocalStorage: 'i18nextLng',
            caches: ['localStorage']
        },
        interpolation: {
            escapeValue: false
        }
    })
    .then(() => updateDocumentLanguage(i18n.resolvedLanguage ?? i18n.language));

export default i18n;
