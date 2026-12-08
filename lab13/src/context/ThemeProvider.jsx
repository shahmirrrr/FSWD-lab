import { useCallback, useEffect, useMemo } from 'react';
import { ThemeContext } from './themeContext.js';
import { useLocalStorage } from '../hooks/useLocalStorage.js';

export default function ThemeProvider({ children }) {
  const [savedTheme, setTheme] = useLocalStorage('planner-theme', 'light');
  const theme = savedTheme === 'dark' ? 'dark' : 'light';
  const toggleTheme = useCallback(() => {
    setTheme(current => current === 'dark' ? 'light' : 'dark');
  }, [setTheme]);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme;
    return () => delete root.dataset.theme;
  }, [theme]);

  const value = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
