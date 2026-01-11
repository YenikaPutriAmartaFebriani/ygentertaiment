'use client';

import { ThemeProvider } from 'styled-components';
import { useState } from 'react';
import { themes } from '../theme/theme'; // pastikan themes.js sudah ada

export default function Providers({ children }) {
  const [currentTheme, setCurrentTheme] = useState('light');

  const handleThemeChange = () => {
    const themeKeys = Object.keys(themes);
    const currentIndex = themeKeys.indexOf(currentTheme);
    const nextIndex = (currentIndex + 1) % themeKeys.length;
    setCurrentTheme(themeKeys[nextIndex]);
  };

  return (
    <ThemeProvider theme={themes[currentTheme]}>
      {children}
    </ThemeProvider>
  );
}