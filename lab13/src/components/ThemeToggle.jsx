import { useTheme } from '../context/themeContext.js';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  return <button type="button" onClick={toggleTheme}>{theme === 'light' ? 'Dark mode' : 'Light mode'}</button>;
}
