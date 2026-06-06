import { createContext, useState } from 'react';
import { lightColors, darkColors } from '../theme/colors';

export const ThemeContext = createContext<any>(null);

export default function ThemeProvider({ children }: any) {
  const [isDark, setIsDark] = useState(false);

  const toggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  const colors = isDark ? darkColors : lightColors;

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme, colors }}>
      {children}
    </ThemeContext.Provider>
  );
}