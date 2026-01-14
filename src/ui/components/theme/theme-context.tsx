// theme/ThemeContext.tsx
'use client';
import { ThemeProvider, CssBaseline } from '@mui/material';
import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { GlobalStyles, useTheme } from '@mui/material';
import { createNormalTheme } from '@/lib/theme/normal-theme';
import { createDarkTheme } from '@/lib/theme/dark-theme';
import { createLightTheme } from '@/lib/theme/light-theme';

type ThemeMode = 'normal' | 'dark' | 'light';
const THEME_KEY = 'app-theme';

const defaultAccessibilitySettings: AccessibilitySettings = {
  fontSize: 100,
  lineHeight: 100,
  letterSpacing: 100,
};

export interface AccessibilitySettings {
  fontSize: number;
  lineHeight: number;
  letterSpacing: number;
}

interface ThemeContextType {
  currentTheme: ThemeMode;
  setThemeMode: (mode: ThemeMode) => void;
  accessibilitySettings: AccessibilitySettings;
  setAccessibilitySettings: React.Dispatch<React.SetStateAction<AccessibilitySettings>>;
}

const ThemeSwitcherContext = createContext<ThemeContextType>({
  currentTheme: 'normal',
  setThemeMode: () => { },
  accessibilitySettings: defaultAccessibilitySettings,
  setAccessibilitySettings: () => { },
});

export const useThemeSwitcher = () => useContext(ThemeSwitcherContext);



const isValidTheme = (value: any): value is ThemeMode =>
  value === 'normal' || value === 'dark' || value === 'light';

export function ThemeSwitcherProvider({ children }: { children: React.ReactNode }) {
  const [currentTheme, setCurrentTheme] = useState<ThemeMode>('normal');
  // const [accessibilitySettings, setAccessibilitySettings] = useState<AccessibilitySettings>({
  //   fontSize: 100,
  //   lineHeight: 100,
  //   letterSpacing: 100,
  // });
  // Load theme from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(THEME_KEY);
    if (isValidTheme(stored)) {
      setCurrentTheme(stored);
    } else {
      // Fallback to normal if invalid
      localStorage.setItem(THEME_KEY, 'normal');
      setCurrentTheme('normal');
    }
  }, []);

  // Save theme to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem(THEME_KEY, currentTheme);
  }, [currentTheme]);

  const setThemeMode = (mode: ThemeMode) => {
    setCurrentTheme(mode);
  };

  const [accessibilitySettings, setAccessibilitySettings] = useState<AccessibilitySettings>({
    fontSize: 100,
    lineHeight: 100,
    letterSpacing: 100,
  });

  useEffect(() => {
    const stored = localStorage.getItem('accessibility-settings');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setAccessibilitySettings({
          fontSize: Number(parsed.fontSize) || 100,
          lineHeight: Number(parsed.lineHeight) || 100,
          letterSpacing: Number(parsed.letterSpacing) || 100,
        });
      } catch {
        console.warn("Invalid accessibility settings in localStorage");
      }
    }
  }, []);

  // const [accessibilitySettings, setAccessibilitySettings] = useState<AccessibilitySettings>(() => {
  //   const stored = localStorage.getItem('accessibility-settings');
  //   if (stored) {
  //     try {
  //       const parsed = JSON.parse(stored);
  //       return {
  //         fontSize: Number(parsed.fontSize) || 100,
  //         lineHeight: Number(parsed.lineHeight) || 100,
  //         letterSpacing: Number(parsed.letterSpacing) || 100,
  //       };
  //     } catch {
  //       console.warn("Invalid accessibility settings");
  //     }
  //   }
  //   return { fontSize: 100, lineHeight: 100, letterSpacing: 100 };
  // });

  useEffect(() => {
    localStorage.setItem('accessibility-settings', JSON.stringify(accessibilitySettings));
  }, [accessibilitySettings]);

  const theme = useMemo(() => {
    const settings = accessibilitySettings;
    switch (currentTheme) {
      case 'dark':
        return createDarkTheme(settings); // you can make `createDarkTheme` later
      case 'light':
        return createLightTheme(settings);
      case 'normal':
      default:
        return createNormalTheme(settings);
    }
  }, [currentTheme, accessibilitySettings]);


  function GlobalGrayscaleStyles() {
    const isGreyScale = currentTheme !== 'normal';

    return (
      <GlobalStyles
      styles={{
        // "#app-wrapper": {
        //   filter: isGreyScale ? "grayscale(100%)" : "none",
        //   transition: "filter 0.3s ease-in-out",
        // },
        body: {
          filter: isGreyScale ? "grayscale(100%)" : "none",
          transition: "filter 0.3s ease-in-out",
        },
      }}
    />
    
    );
  }


  return (
    <ThemeSwitcherContext.Provider value={{ currentTheme, setThemeMode, accessibilitySettings, setAccessibilitySettings }}>
      <ThemeProvider theme={theme}>
        <GlobalGrayscaleStyles />
        {children}
      </ThemeProvider>
    </ThemeSwitcherContext.Provider>
  );
}
