"use client";

import React, { useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useLocale } from "next-intl";
import { Box, IconButton, Typography, Menu, MenuItem, useTheme } from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore"; // ✅ Add this line
import { useThemeSwitcher } from "../theme/theme-context";
import {
  scaleClamp,
} from "@/lib/utils/typography-utils";

const LanguageMenuButton: React.FC = () => {
  const router = useRouter();
  const pathname = usePathname();
  const locale = useLocale();
  const buttonRef = useRef<HTMLButtonElement>(null);

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [isHovering, setIsHovering] = useState(false);
  const hoverTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const { currentTheme, accessibilitySettings } = useThemeSwitcher(); // 'normal' | 'dark' | 'light'
    
    const isDark = currentTheme === 'dark';
    const isLight = currentTheme === 'light';
    const isNormal = currentTheme === 'normal';
    const theme = useTheme();

  const handleSwitchLocale = (nextLocale: string) => {
    const segments = pathname.split("/");
    segments[1] = nextLocale;
    const newPath = segments.join("/");
    router.push(newPath);
    setAnchorEl(null);
  };

  return (
    <Box
      onMouseEnter={() => {
        if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
        setIsHovering(true);
        setAnchorEl(buttonRef.current);
      }}
      onMouseLeave={() => {
        hoverTimeoutRef.current = setTimeout(() => {
          setIsHovering(false);
          setAnchorEl(null);
        }, 200);
      }}

    >
      <IconButton
        ref={buttonRef}
        aria-label="language switch"
        sx={{
          borderRadius: "50%",
          backgroundColor: "transparent",
          "&:hover": {
            backgroundColor: "rgba(255, 255, 255, 0.08)",
          },
          display: "flex",
          alignItems: "center",
          gap: 0.5, // ✅ spacing between text and icon
        }}
      >
        <Typography sx={{ fontSize: scaleClamp("clamp(14px, 1vw, 18px)", accessibilitySettings) }}>
          {locale.toUpperCase()}
        </Typography>
        <ExpandMoreIcon sx={{ fontSize: 20 }} />{" "}
        {/* ✅ Add icon here */}
      </IconButton>

      <Menu
        anchorEl={anchorEl}
        open={isHovering}
        onClose={() => {
          setIsHovering(false);
          setAnchorEl(null);
        }}
        disableScrollLock  // <== Add this here
        MenuListProps={{
          onMouseEnter: () => {
            if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
            setIsHovering(true);
          },
          onMouseLeave: () => {
            hoverTimeoutRef.current = setTimeout(() => {
              setIsHovering(false);
              setAnchorEl(null);
            }, 200);
          },
        }}
        slotProps={{
          paper: {
            sx: {
              bgcolor: isNormal ? "#150C44" : theme.palette.background.paper,
              border: "2px solid #CD62FF",
              borderRadius: "12px",
            },
          },
        }}
      >
        <MenuItem
          onClick={() => handleSwitchLocale("th")}
          sx={{
            color: ThemeContext => ThemeContext.palette.custom.typography.primary,
            "&:hover": {
              color: isNormal ? '#B703FE' : ThemeContext => ThemeContext.palette.custom.typography.primary,
            },
          }}
        >
          TH
        </MenuItem>
        <MenuItem
          onClick={() => handleSwitchLocale("en")}
          sx={{
            color: ThemeContext => ThemeContext.palette.custom.typography.primary,
            "&:hover": {
              color: isNormal ? '#B703FE' : ThemeContext => ThemeContext.palette.custom.typography.primary,
            },
          }}
        >
          EN
        </MenuItem>
      </Menu>
    </Box>
  );
};

export default LanguageMenuButton;
