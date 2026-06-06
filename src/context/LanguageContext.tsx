import { createContext, useState } from 'react';

export const LanguageContext = createContext<any>(null);

export default function LanguageProvider({ children }: any) {
  const [lang, setLang] = useState<'vi' | 'en'>('vi');

  const toggleLang = () => {
    setLang((prev) => (prev === 'vi' ? 'en' : 'vi'));
  };

  return (
    <LanguageContext.Provider value={{ lang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
}