import { createContext, useContext, useEffect, useState, useCallback, type ReactNode } from 'react';
import { THEMES } from '../themes';

function hexToRgb(hex: string): string {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!result) return '0 0 0';
  return `${parseInt(result[1], 16)} ${parseInt(result[2], 16)} ${parseInt(result[3], 16)}`;
}

function applyTheme(themeIndex: number) {
  const theme = THEMES[themeIndex];
  const root = document.documentElement;
  const c = theme.colors;

  const vars: Record<string, string> = {
    '--cream-50': hexToRgb(c.cream[0]),
    '--cream-100': hexToRgb(c.cream[1]),
    '--cream-200': hexToRgb(c.cream[2]),
    '--cream-300': hexToRgb(c.cream[3]),
    '--cream-400': hexToRgb(c.cream[4]),
    '--cream-500': hexToRgb(c.cream[4]),
    '--warm-50': hexToRgb(c.warm[0]),
    '--warm-100': hexToRgb(c.warm[1]),
    '--warm-200': hexToRgb(c.warm[2]),
    '--warm-300': hexToRgb(c.warm[3]),
    '--warm-400': hexToRgb(c.warm[4]),
    '--warm-500': hexToRgb(c.warm[4]),
    '--peach-50': hexToRgb(c.peach[0]),
    '--peach-100': hexToRgb(c.peach[1]),
    '--peach-200': hexToRgb(c.peach[2]),
    '--peach-300': hexToRgb(c.peach[3]),
    '--peach-400': hexToRgb(c.peach[4]),
    '--peach-500': hexToRgb(c.peach[4]),
    '--rose-50': hexToRgb(c.rose[0]),
    '--rose-100': hexToRgb(c.rose[1]),
    '--rose-200': hexToRgb(c.rose[2]),
    '--rose-300': hexToRgb(c.rose[3]),
    '--rose-400': hexToRgb(c.rose[4]),
    '--rose-500': hexToRgb(c.rose[4]),
    '--bark-50': hexToRgb(c.bark[0]),
    '--bark-100': hexToRgb(c.bark[1]),
    '--bark-200': hexToRgb(c.bark[2]),
    '--bark-300': hexToRgb(c.bark[3]),
    '--bark-400': hexToRgb(c.bark[4]),
    '--bark-500': hexToRgb(c.bark[4]),
    '--bark-600': hexToRgb(c.bark[5]),
    '--bark-700': hexToRgb(c.bark[6]),
    '--bark-800': hexToRgb(c.bark[7]),
    '--bark-900': hexToRgb(c.bark[8]),
  };

  for (const [key, value] of Object.entries(vars)) {
    root.style.setProperty(key, value);
  }
}

interface ThemeContextType {
  currentTheme: number;
  themeName: string;
  setTheme: (index: number) => void;
  nextTheme: () => void;
  isCycling: boolean;
  toggleCycling: () => void;
}

const ThemeContext = createContext<ThemeContextType | null>(null);

const CYCLE_INTERVAL = 10000;

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [currentTheme, setCurrentTheme] = useState(0);
  const [isCycling, setIsCycling] = useState(true);

  const setTheme = useCallback((index: number) => {
    setCurrentTheme(index);
    applyTheme(index);
  }, []);

  const nextTheme = useCallback(() => {
    setCurrentTheme((prev) => {
      const next = (prev + 1) % THEMES.length;
      applyTheme(next);
      return next;
    });
  }, []);

  const toggleCycling = useCallback(() => {
    setIsCycling((prev) => !prev);
  }, []);

  useEffect(() => {
    applyTheme(0);
  }, []);

  useEffect(() => {
    if (!isCycling) return;
    const interval = setInterval(nextTheme, CYCLE_INTERVAL);
    return () => clearInterval(interval);
  }, [isCycling, nextTheme]);

  return (
    <ThemeContext.Provider
      value={{
        currentTheme,
        themeName: THEMES[currentTheme].name,
        setTheme,
        nextTheme,
        isCycling,
        toggleCycling,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}
