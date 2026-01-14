import React, { useEffect, useRef, useState } from "react";
import { Box, Typography, Divider, Button, useTheme, useMediaQuery } from "@mui/material";
import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import GrowButton from "./grow-button";
import { useThemeSwitcher } from "@/ui/components/theme/theme-context";
import {
  scaleClamp,
} from "@/lib/utils/typography-utils";

interface TransparentCardProps {
  imageUrl: string; // PNG image source
  title: string;
  number: number;
  unit: string;
  buttonLabel: string;
  onButtonClick: () => void;
}

const TransparentCard: React.FC<TransparentCardProps> = ({
  imageUrl,
  title,
  number,
  unit,
  buttonLabel,
  onButtonClick,
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, { damping: 20, stiffness: 100 });
  const [displayNumber, setDisplayNumber] = useState(0);

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const isTablet = useMediaQuery(theme.breakpoints.between("sm", "md"));
  const isDesktop = useMediaQuery(theme.breakpoints.between("md", "lg"));
  const isLargeDesktop = useMediaQuery(theme.breakpoints.up("lg"));

    const { currentTheme, accessibilitySettings } = useThemeSwitcher(); // 'normal' | 'dark' | 'light'
    
    const isDark = currentTheme === 'dark';
    const isLight = currentTheme === 'light';
    const isNormal = currentTheme === 'normal';

  useEffect(() => {
    if (isInView) {
      motionValue.set(0);
      motionValue.set(number);
    }
  }, [isInView, number]);

  useEffect(() => {
    const unsubscribe = spring.on("change", (latest) => {
      if (number % 1 !== 0) {
        // number has decimals
        setDisplayNumber(latest);
      } else {
        // number is an integer
        setDisplayNumber(Math.floor(latest));
      }
    });
    return () => unsubscribe();
  }, [spring]);

  return (
    <motion.div
      ref={ref}
      whileHover={{ scale: 1.05 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      style={{ width: 280, height: 460, }}
    >
      <Box
        ref={ref}
        sx={{
          backgroundColor: "rgba(255, 255, 255, 0.15)",
          borderRadius: "16px",
          p: 3,
          // width: 280,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          backdropFilter: "blur(8px)",
          boxShadow: "0 4px 30px rgba(0,0,0,0.1)",
          height: "100%",
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            flexGrow: 1,
          }}
        >
          <Box
            component="img"
            src={imageUrl}
            alt={title}
            sx={{ width: { xs: 120, lg: 132, xl: 132 }, height: { xs: 120, lg: 132, xl: 132 }, mb: 1 }}
          />
          <Typography
            variant="h3_medium"
            mb={1}
            textAlign="center"
            justifyContent="center"
            display="flex"
            alignItems="center"
            sx={{ flexGrow: 1, fontSize: scaleClamp("clamp(20px, 1.5vw, 20px)", accessibilitySettings) }}
          >
            {title}
          </Typography>
          <Divider
            sx={{
              width: "200px",
              mb: 2,
              borderColor: "rgba(255, 255, 255, 0.3)",
            }}
          />
          <Typography
            variant="h3_medium"
            color={isNormal ? "#72E8FF": theme.palette.custom.typography.primary}
            sx={{ fontSize: "clamp(32px, 4vw, 40px)" }}
          >
            {displayNumber.toLocaleString(undefined, {
              minimumFractionDigits: 0,
              maximumFractionDigits: 2,
            })}
          </Typography>
          <Typography variant="h3_small" color={isNormal ? "rgba(255,255,255,0.7)" : theme.palette.custom.typography.primary} ml={1} sx={{ fontSize: "clamp(12px, 2vw, 20px)" }}>
            {unit || "\u00A0"}
          </Typography>
        </Box>

        <Box sx={{ mt: "auto", pt: 2 }}>
          <GrowButton label={buttonLabel} onClick={onButtonClick} arrowIcon={true} />
        </Box>
      </Box>
    </motion.div>
  );
};

export default TransparentCard;
