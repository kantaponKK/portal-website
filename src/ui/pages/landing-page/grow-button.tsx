import { Box, Button, keyframes, Typography, useTheme } from "@mui/material";
import React from "react";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { useThemeSwitcher } from "@/ui/components/theme/theme-context";
import {
  scaleClamp,
} from "@/lib/utils/typography-utils";

interface GrowButtonProps {
  label: string;
  onClick: () => void;
  className?: string;
  arrowIcon?: boolean;
}

const gradientMove = keyframes`
  0% {
    background-position: 0% center;
  }
  50% {
    background-position: 80% center;
  }
  100% {
    background-position: 0% center;
  }
`;



const GrowButton: React.FC<GrowButtonProps> = ({
  label,
  onClick,
  className,
  arrowIcon = false, // Default to true if not provided
}) => {

  const { currentTheme, accessibilitySettings } = useThemeSwitcher();
  const theme = useTheme();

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
        padding: "clamp(4px, 2vw, 8px) clamp(12px, 5vw, 20px)",
        fontWeight: "bold",
        textTransform: "none",
        color: "white",
        cursor: "pointer",
        border: currentTheme === 'normal' ? ("2px solid transparent") : `2px solid ${theme.palette.custom.button.border}`,
        backgroundImage:
          currentTheme === 'normal' ? ("linear-gradient(to right, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.1) 100%), url('/images/landing-page/grow_button_bg.png')") : "none",
        transition: "2.5s",
        whiteSpace: "nowrap", // 🔒 prevent button wrap
        overflow: "hidden", // optional: cut off overflow
        textOverflow: "ellipsis",
        animation: `${gradientMove} 3s linear infinite`,
        "&:active": {
          transform: "scale(0.95)",
          transition: "transform 0.5s ease",
        },
        boxShadow:
          currentTheme === 'normal' ? ("inset 0 0px 14px rgba(255,255,255,0.4), -8px -8px 50px rgba(102, 67, 242, 0.5), 10px 20px 50px rgba(218, 37, 156, 0.3),  0px 10px 60px rgba(125, 20, 208, 0.8)") : "none", // inner shadow
        // boxShadow: "0px 6px 8px rgba(255, 255, 255, 0.2)",
        "&:hover": {
          // backgroundPosition: "right center", // shifts the gradient for a grow effect
          // animation: `${gradientMove} 3s linear infinite`,
          transform: "scale(1.04)", // slight grow effect
          transition: "transform 0.2s ease-out",
          // background: "rgba(255, 255, 255, 0.12)",
          // border: "4px solid white",
          // "& .hover-color-change": {
          //   color: "white",
          // },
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
            fontSize: scaleClamp("clamp(12px, 1.2vw, 18px)", accessibilitySettings),
            whiteSpace: "nowrap", // 🔒 ensure label text stays in 1 line
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {label}
        </Typography>
        {arrowIcon && <ArrowForwardIcon sx={{
          color: theme.palette.custom.icon.main,
        }} />}
      </Box>
    </Box>
  );
};

export default GrowButton;
