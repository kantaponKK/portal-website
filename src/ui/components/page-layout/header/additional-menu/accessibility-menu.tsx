'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  Box,
  Button,
  Slider,
  Typography,
  IconButton,
  ToggleButton,
  ToggleButtonGroup,
  Paper,
  ClickAwayListener,
  Popper,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import GradientIconButton from '@/ui/components/button/gradient-icon-button';
import { AccessibilitySettings, useThemeSwitcher } from '@/ui/components/theme/theme-context';
import AccessibilityIcon from '@/icons/header/accessibility.svg';
import RefreshIcon from '@mui/icons-material/Refresh';
import CloseIcon from '@mui/icons-material/Close';
import Image from 'next/image';
import LightModeIcon from '@mui/icons-material/LightMode';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import { useTranslations } from 'next-intl';

const LOCAL_STORAGE_KEY = 'accessibility-settings';

const AccessibilityMenu: React.FC = () => {
  const { currentTheme, setThemeMode } = useThemeSwitcher();
  const selectedTheme = currentTheme === 'normal' ? null : currentTheme;

  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLDivElement | null>(null);

  const defaultSettings: AccessibilitySettings = {
    fontSize: 100,
    lineHeight: 100,
    letterSpacing: 100,
  };
  const { accessibilitySettings: settings, setAccessibilitySettings: setSettings } = useThemeSwitcher();
  const t = useTranslations("Header");

  // const [settings, setSettings] = useState<AccessibilitySettings>(defaultSettings);

  // ✅ Load settings on mount
  useEffect(() => {
    const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (
          typeof parsed.fontSize === 'number' &&
          typeof parsed.lineHeight === 'number' &&
          typeof parsed.letterSpacing === 'number'
        ) {
          setSettings({
            fontSize: parsed.fontSize,
            lineHeight: parsed.lineHeight,
            letterSpacing: parsed.letterSpacing,
          });
        }
      } catch (e) {
        console.warn('Invalid accessibility settings in localStorage');
      }
    }
  }, []);

  // ✅ Save to localStorage on settings change
  useEffect(() => {
    const { fontSize, lineHeight, letterSpacing } = settings;
    localStorage.setItem(
      LOCAL_STORAGE_KEY,
      JSON.stringify({ fontSize, lineHeight, letterSpacing })
    );
  }, [settings.fontSize, settings.lineHeight, settings.letterSpacing]);

  const numericSettingKeys = [
    { label: 'Font size', key: 'fontSize' },
    { label: 'Line Height', key: 'lineHeight' },
    { label: 'Letter spacing', key: 'letterSpacing' },
  ] as const;

  const handleChange = (_: any, value: 'light' | 'dark' | null) => {
    if (value === null) setThemeMode('normal');
    else setThemeMode(value);
  };

  const handleToggle = (name: keyof AccessibilitySettings, value: any) => {
    setSettings((prev) => ({ ...prev, [name]: value }));
  };

  const handleSliderChange = (name: keyof AccessibilitySettings) => (_: Event, value: number | number[]) => {
    handleToggle(name, value as number);
  };

  const handleStep = (key: keyof AccessibilitySettings, direction: 'increase' | 'decrease') => {
    setSettings((prev) => {
      const delta = direction === 'increase' ? 10 : -10;
      const newValue = Math.max(50, Math.min(150, (prev[key] as number) + delta));
      return { ...prev, [key]: newValue };
    });
  };

  const handleReset = () => {
    setSettings(defaultSettings);
    localStorage.removeItem(LOCAL_STORAGE_KEY);
  };

  return (
    <>
      <GradientIconButton ref={buttonRef} onClick={() => setOpen((prev) => !prev)} icon={AccessibilityIcon} />
      <Popper open={open} placement="bottom-end" sx={{ zIndex: 1300 }}>
        <ClickAwayListener onClickAway={() => setOpen(false)}>
          <Paper
            sx={{
              p: 2,
              pt: 4, // extra padding-top to avoid overlap with buttons
              mt: 1,
              width: 400,
              backgroundColor: "#000000",
              position: 'fixed',
              right: 16,
              top: 16,
              borderRadius: '20px',
            }}
          >
            {/* Top-right controls */}
            <Box sx={{ position: 'absolute', top: 8, right: 8, display: 'flex', gap: 1 }}>
              <IconButton
                onClick={handleReset}
                size="small"
                sx={{ color: "#FFFFFF" }}
                title="Reset"
              >
                <RefreshIcon />
              </IconButton>
              <IconButton
                onClick={() => setOpen(false)}
                size="small"
                sx={{ color: "#FFFFFF" }}
                title="Close"
              >
                <CloseIcon />
              </IconButton>
            </Box>
            <Typography variant="h6" fontWeight={700} mb={1} color="#FFFFFF">{t("accessibility")}</Typography>
            <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
              {(['light', 'dark'] as const).map((mode) => {
                const Icon = mode === 'light' ? LightModeIcon : DarkModeIcon;
                const isSelected = currentTheme === mode;

                return (
                  <Button
                    key={mode}
                    fullWidth
                    variant="outlined" // keep variant same for consistent padding
                    onClick={() => {
                      setThemeMode(isSelected ? 'normal' : mode);
                    }}
                    sx={{
                      flex: 1,
                      height: 48,
                      px: 2,
                      py: 1,
                      fontWeight: 500,
                      textTransform: 'none',
                      backgroundColor: isSelected ? '#FFFFFF' : '#000000',
                      color: isSelected ? '#000000' : '#FFFFFF',
                      borderColor: '#FFFFFF',
                      fontSize: '1.2rem',
                      '& .MuiButton-startIcon': {
                        marginRight: 1.5,
                        '& svg': {
                          fontSize: 24, // Larger icon size
                        },
                      },
                      '&:hover': {
                        backgroundColor: isSelected ? '#f0f0f0' : '#1a1a1a',
                      },
                    }}
                    startIcon={<Icon />}
                  >
                    {mode === 'light' ? 'Light' : 'Dark'}
                  </Button>
                );
              })}
            </Box>
            {/* <ToggleButtonGroup
              fullWidth
              exclusive
              value={selectedTheme}
              onChange={handleChange}
              sx={{ mb: 2 }}
            >
              <ToggleButton value="light">☀️ Light</ToggleButton>
              <ToggleButton value="dark">🌙 Dark</ToggleButton>
            </ToggleButtonGroup> */}

            {numericSettingKeys.map(({ label, key }) => (
              <Box key={key} mb={2} sx={{ backgroundColor: "#2F2F2F", borderRadius: "20px", p: 2 }}>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, }}>
                  <Typography color="#FFFFFF" noWrap sx={{ minWidth: 100, flexShrink: 0 }}>{label}</Typography>
                  <Slider
                    value={settings[key]}
                    onChange={handleSliderChange(key)}
                    min={50}
                    max={150}
                    step={10}
                    sx={{ flexGrow: 1, color: '#FFFFFF' }}
                  />
                  <Typography width={40} textAlign="right" color="#FFFFFF" sx={{ ml: 1}}>
                    {settings[key]}%
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 0.5 }}>
                    <IconButton onClick={() => handleStep(key, 'decrease')} size="small" sx={{ color: "#FFFFFF" }}>
                      <RemoveIcon fontSize="small" />
                    </IconButton>
                    <IconButton onClick={() => handleStep(key, 'increase')} size="small" sx={{ color: "#FFFFFF" }}>
                      <AddIcon fontSize="small" />
                    </IconButton>
                  </Box>
                </Box>
              </Box>
            ))}
          </Paper>
        </ClickAwayListener>
      </Popper>
    </>
  );
};

export default AccessibilityMenu;
