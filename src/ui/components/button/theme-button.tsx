// A11yToggleButton.tsx (renamed to ThemeToggleButtons.tsx?)
'use client';
import { Button, ButtonGroup } from '@mui/material';
import { useThemeSwitcher } from '../theme/theme-context';

export default function ThemeToggleButtons() {
  const { currentTheme, setThemeMode } = useThemeSwitcher();

  return (
    <ButtonGroup variant="outlined" size="small">
      <Button
        onClick={() => setThemeMode('normal')}
        variant={currentTheme === 'normal' ? 'contained' : 'outlined'}
      >
        Normal
      </Button>
      <Button
        onClick={() => setThemeMode('dark')}
        variant={currentTheme === 'dark' ? 'contained' : 'outlined'}
      >
        Dark
      </Button>
      <Button
        onClick={() => setThemeMode('light')}
        variant={currentTheme === 'light' ? 'contained' : 'outlined'}
      >
        Light
      </Button>
    </ButtonGroup>
  );
}
