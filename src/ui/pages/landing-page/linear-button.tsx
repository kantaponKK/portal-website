import { Box, Button, Typography, useTheme } from "@mui/material";
import React from "react";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { useThemeSwitcher } from "@/ui/components/theme/theme-context";
import {
  scaleClamp,
} from "@/lib/utils/typography-utils";
interface LinearButtonProps {
  label: string;
  onClick?: () => void;
  className?: string;
  icon?: React.FC<React.SVGProps<SVGSVGElement>>;
  disabledIcon?: boolean;
  size?: "small" | "medium" | "large"; // Optional size prop
  fullWidth?: boolean; // Optional width prop
  isMultipleLine?: boolean;
}

const LinearButton: React.FC<LinearButtonProps> = ({
  label,
  onClick,
  className,
  icon: Icon, // Default icon if not provided
  size = "medium", // Default size
  fullWidth = true, // Default width
  disabledIcon = false, // Default disabled icon state
  isMultipleLine = false,
}) => {
  const { accessibilitySettings } = useThemeSwitcher();

  let fontSize = scaleClamp("clamp(12px, 2vw, 24px)", accessibilitySettings);
  let padding = "clamp(12px, 2vw, 17px) clamp(24px, 5vw, 40px)";
  if (size === "small") {
    fontSize = scaleClamp("clamp(10px, 1.2vw, 18px)", accessibilitySettings);
    padding = "clamp(6px, 1vw, 8px) clamp(16px, 3vw, 32px)";
  } else if (size === "medium") {
    fontSize = scaleClamp("clamp(12px, 1.4vw, 22px)", accessibilitySettings);
    padding = "clamp(6px, 1.5vw, 10px) clamp(24px, 5vw, 40px)";
  } else if (size === "large") {
    fontSize = scaleClamp("clamp(14px, 2vw, 26px)", accessibilitySettings);
    padding = "clamp(8px, 2vw, 12px) clamp(32px, 6vw, 48px)";
  }

  const { currentTheme } = useThemeSwitcher();

  const isDark = currentTheme === 'dark';
  const isLight = currentTheme === 'light';
  const isNormal = currentTheme === 'normal';

  const theme = useTheme();

  const background = (() => {
    if (isDark || isLight) {
      return theme.palette.custom.button.background;
    }
    return "linear-gradient(#191046, #191046) padding-box, linear-gradient(90deg, #B517FF, #EDB8FF, #CD81FF) border-box";
  })();

  const border = (() => {
    if (isDark || isLight) {
      return `4px solid ${theme.palette.custom.button.border}`;
    }
    return "4px solid transparent";
  })();

  const hoverBorder = (() => {
    if (isDark || isLight) {
      return `4px solid ${theme.palette.custom.button.border}`;
    }
    return "4px solid white";
  })();

  return (
    <Button
      onClick={onClick}
      disabled={!onClick}
      className={className}
      sx={{
        mx: "clamp(4px, 2vw, 12px)",
        width: fullWidth ? "100%" : "fit-content",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "space-between", // Ensure proper alignment
        borderRadius: "100px",
        padding: padding,
        fontWeight: "bold",
        textTransform: "none",
        color: "white",
        border: border,
        background:
          background,
        backgroundClip: "padding-box, border-box",
        backgroundOrigin: "border-box",
        transition: "1.5s",
        whiteSpace: "nowrap", // 🔒 prevent button wrap
        overflow: "hidden", // optional: cut off overflow
        textOverflow: "ellipsis",
        "&:active": {
          transform: "scale(0.95)",
          transition: "transform 0.5s ease",
        },
        boxShadow: "0px 6px 8px rgba(255, 255, 255, 0.2)",
        "&:hover": {
          background: "rgba(255, 255, 255, 0.12)",
          border: hoverBorder,
          "& .hover-color-change": {
            color: "white",
          },
        },
        "&.Mui-disabled": {
          opacity: 1,                 // MUI lowers opacity by default
          color: "white",           // keep the same text/icon colour
          backgroundColor: "inherit", // or the exact color you already use
          pointerEvents: "none",      // block clicks (redundant but explicit)
          cursor: "default",
        },
      }}
    >

      {Icon && (<Box
        sx={{
          width: "clamp(16px, 2vw, 24px)",
          height: "clamp(16px, 2vw, 24px)",
          display: "flex",                     // ✅ Add this
          alignItems: "center",                // ✅ Center vertically
          justifyContent: "center",            // ✅ Center horizontally
          transition: "filter 0.3s ease-in-out",
          color: theme.palette.custom.icon.main, // <- theme-based color
          ...(isNormal && {
            filter:
              "brightness(0) saturate(100%) invert(73%) sepia(27%) saturate(2400%) hue-rotate(242deg) brightness(103%) contrast(101%)",
            '.MuiButton-root:hover &': {
              filter: "brightness(0) saturate(100%) invert(100%)",
            },
          }),
          className: "hover-color-change", // Add class for hover color change

        }}
      >
        <Icon />
      </Box>)}

      <Typography
        variant="h3_medium"
        sx={{
          fontSize: fontSize,
          whiteSpace: isMultipleLine ? "normal" : "nowrap", // ✅ Conditional line wrapping
          overflow: isMultipleLine ? "visible" : "hidden",
          textOverflow: isMultipleLine ? "clip" : "ellipsis",
          flex: 1,
          textAlign: isMultipleLine ? "left" : "center",
          lineHeight: 1.5,
        }}
      >
        {label}
      </Typography>
      {!disabledIcon && <ArrowForwardIcon sx={{
        width: "clamp(12px, 1.5vw, 20px)",
        height: "clamp(12px, 1.5vw, 20px)",
        color: "custom.icon.secondary",
      }} />}
    </Button>
  );
};

export default LinearButton;
