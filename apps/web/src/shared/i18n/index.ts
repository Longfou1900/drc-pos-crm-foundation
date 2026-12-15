import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './en.json';
import km from './km.json';

const saved = localStorage.getItem('drc.lang') || 'en';
i18n.use(initReactI18next).init({
  resources: { en: { translation: en }, km: { translation: km } },
  lng: saved, fallbackLng: 'en', interpolation: { escapeValue: false },
});
document.documentElement.lang = saved;

export function setLanguage(lng: 'en' | 'km') {
  localStorage.setItem('drc.lang', lng);
  document.documentElement.lang = lng;
  i18n.changeLanguage(lng);
}

// Localized formatting (currency, dates). Khmer digits are kept Latin for prices to avoid ambiguity.
export const money = (v: number, lng: string) =>
  new Intl.NumberFormat(lng === 'km' ? 'km-KH-u-nu-latn' : 'en-US', { style: 'currency', currency: 'USD' }).format(v);
export const dateTime = (iso: string, lng: string) =>
  new Intl.DateTimeFormat(lng === 'km' ? 'km-KH' : 'en-GB', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Phnom_Penh' }).format(new Date(iso));
export default i18n;
