'use client';

import React, { forwardRef } from 'react';
import { Box, IconButton } from '@mui/material';
import Image from 'next/image';
import { useThemeSwitcher } from '../theme/theme-context';

type GradientIconButtonProps = {
  icon: any;               // image source URL
  alt?: string;              // optional alt text
  onClick?: () => void;      // optional click handler
};

// Use forwardRef to pass ref down to the Box element
const GradientIconButton = forwardRef<HTMLDivElement, GradientIconButtonProps>(
  ({ icon: Icon, alt = 'icon', onClick }, ref) => {
  // Use the theme context to determine the current theme
    const { currentTheme } = useThemeSwitcher();

    const isDark = currentTheme === 'dark';
    const isLight = currentTheme === 'light';
    const isNormal = currentTheme === 'normal';

    return (
      <Box
        ref={ref}
        sx={{
          position: 'relative',
          width: 'clamp(32px, 2.5vw, 40px)',
          height: 'clamp(32px, 2.5vw, 40px)',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* Outer gradient ring */}
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #B700FF, #B377F2)',
            WebkitMask:
              'radial-gradient(circle at center, transparent 60%, black 61%)',
            mask:
              'radial-gradient(circle at center, transparent 60%, black 61%)',
            pointerEvents: 'none',
            zIndex: 1,
          }}
        />

        {/* Inner circle + IconButton */}
        <IconButton
          aria-label={alt}
          onClick={onClick}
          sx={{
            position: 'relative',
            zIndex: 2,
            borderRadius: '50%',
            backgroundColor: 'transparent',
            padding: 0,
            width: '100%',
            height: '100%',
            '&:hover': {
              backgroundColor: 'rgba(255, 255, 255, 0.08)',
            },
            color: theme => theme.palette.custom.icon.secondary, // allow color inheritance if needed
          }}
        >
          
          <Icon
            style={{
              width: '50%',
              height: '50%',
              pointerEvents: 'none',
              userSelect: 'none',
            }}
          />
          {/* <Image
            src={src}
            alt={alt}
            width={16}
            height={16}
            style={{
              objectFit: 'contain',
              pointerEvents: 'none',
              userSelect: 'none',
            }}
          /> */}
        </IconButton>
      </Box>
    );
  }
);

// Set a display name for better debugging
GradientIconButton.displayName = 'GradientIconButton';

export default GradientIconButton;
