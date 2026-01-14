import { GlobalStyles, useTheme } from '@mui/material';

function GlobalGrayscaleStyles() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  return (
    <GlobalStyles
      styles={{
        body: {
          filter: isDark ? 'grayscale(100%)' : 'none',
          transition: 'filter 0.3s ease-in-out',
        },
      }}
    />
  );
}
