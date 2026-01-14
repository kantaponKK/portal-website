import { Box, Button, keyframes, Typography, useTheme } from "@mui/material";
import React from "react";
import { useThemeSwitcher } from "../theme/theme-context";
import {
  scaleClamp,
} from "@/lib/utils/typography-utils";

interface GradientButtonProps {
  label: string;
  onClick: () => void;
  className?: string;
}

const GradientButton: React.FC<GradientButtonProps> = ({
  label,
  onClick,
  className,
}) => {
  const theme = useTheme();
  const { currentTheme, accessibilitySettings } = useThemeSwitcher();

  const isDark = currentTheme === 'dark';
  const isLight = currentTheme === 'light';
  const isNormal = currentTheme === 'normal';

  const backgroundImage = (() => {
    if (isDark || isLight) {
      return 'none';
    }
    return `linear-gradient(to right, rgba(255,255,255,0.05), rgba(255,255,255,0.1)), url('/images/landing-page/grow_button_bg.png')`;
  })();

  const boxShadow = (() => {
    if (isDark || isLight) {
      return 'none';
    }
    // Default: normal mode
    return `inset 0 0px 14px rgba(255,255,255,0.2),
            -4px -4px 25px rgba(102, 67, 242, 0.25),
            5px 10px 25px rgba(218, 37, 156, 0.15),
            0px 5px 30px rgba(125, 20, 208, 0.4)`;
  })();
  return (
    <Box
      role="button"
      tabIndex={0}
      onClick={onClick}
      className={className}
      sx={{
        display: "inline-flex",
        alignItems: "center",
        gap: "12px",
        borderRadius: "100px",
        border: isNormal ? "2px solid transparent" : `2px solid ${theme.palette.custom.button.border}`,
        padding: "clamp(4px, 2vw, 8px) clamp(12px, 5vw, 30px)",
        textTransform: "none",
        cursor: "pointer",
        mr: -1,
        backgroundImage: backgroundImage,
        backgroundColor: theme.palette.primary.main, // ✅ primary fallback
        transition: "2.5s",
        whiteSpace: "nowrap", // 🔒 prevent button wrap
        overflow: "hidden", // optional: cut off overflow
        textOverflow: "ellipsis",
        boxShadow,
        "&:hover": {
          transform: "scale(1.04)", // slight grow effect
          transition: "transform 0.2s ease-out",
        },
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick();
        }
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
          whiteSpace: "nowrap", // 🔒 prevent box wrap
        }}
      >
        <Typography
          variant="h3_medium"
          sx={{
            fontSize: scaleClamp("clamp(14px, 2vw, 18px)", accessibilitySettings),
            whiteSpace: "nowrap", // 🔒 ensure label text stays in 1 line
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {label}
        </Typography>
      </Box>
    </Box>
  );
};

export default GradientButton;
