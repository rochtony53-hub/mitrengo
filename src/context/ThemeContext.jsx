// src/context/ThemeContext.jsx
import { createContext, useContext, useState } from 'react';

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(localStorage.getItem('mitrengo_theme') || localStorage.getItem('mitrengo_theme') || 'light');

  const toggleTheme = (t) => {
    const newTheme = t || (theme === 'light' ? 'dark' : 'light');
    setTheme(newTheme);
    localStorage.setItem('mitrengo_theme', newTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div className={theme === 'dark' ? 'dark' : ''} style={{ minHeight: '100vh' }}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
