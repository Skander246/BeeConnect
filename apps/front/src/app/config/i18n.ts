import i18n from 'i18next';
import HttpBackend, { HttpBackendOptions } from 'i18next-http-backend';
import { initReactI18next } from 'react-i18next';

export enum Language {
  EN = 'en',
  FR = 'fr',
}

export const defaultLanguage =
  window.navigator.languages.find((language) =>
    Object.values(Language).some((locale) => locale === language.slice(2)),
  ) || 'en';

export const supportedLanguages = [
  { code: Language.EN, name: 'English' },
  { code: Language.FR, name: 'Français' },
];

i18n
  .use(HttpBackend)
  .use(initReactI18next)
  .init<HttpBackendOptions>({
    backend: {
      loadPath: 'assets/locales/{{lng}}/{{ns}}.json',
    },
    lng: defaultLanguage,
    fallbackLng: [defaultLanguage],
    preload: [defaultLanguage],
    interpolation: {
      escapeValue: false,
    },
  });
export default i18n;
