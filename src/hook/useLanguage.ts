import { useContext } from 'react';
import { LanguageContext } from '../context/LanguageContext';
import { dictionary } from '../i18n/dictionary';

export function useLanguage() {
  const { lang, toggleLang } = useContext(LanguageContext);

  return {
    lang,
    toggleLang,
    t: dictionary[lang as keyof typeof dictionary],
  };
}