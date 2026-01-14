import React, { useEffect, useState } from "react";
import { Box, Typography } from "@mui/material";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import FlyingAsterisk from "../flying-asterisk";
import { useTheme, useMediaQuery } from "@mui/material";
import { useTranslations } from "next-intl";
import NewsComponent from "./news-component";
import { useThemeSwitcher } from "@/ui/components/theme/theme-context";
import {
  scaleClamp,
} from "@/lib/utils/typography-utils";

const ThirdScreen: React.FC = () => {
  const t = useTranslations("Home");
  const theme = useTheme();
  const isLargeScreen = useMediaQuery(theme.breakpoints.up("lg"));
  // Base oscillating motion
  const baseX = useMotionValue(0);
  const baseY = useMotionValue(0);

  // Mouse interaction motion
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const [windowSize, setWindowSize] = useState({ width: 1000, height: 1000 });

  const mouseOffsetX = useTransform(mouseX, [0, windowSize.width], [50, -50]);
  const mouseOffsetY = useTransform(mouseY, [0, windowSize.height], [60, -60]);

  const { currentTheme, accessibilitySettings } = useThemeSwitcher();

  const finalX = useSpring(
    useTransform(
      [baseX, mouseOffsetX],
      (values: number[]) => values[0] + values[1] * 1.5
    ),
    { damping: 40, stiffness: 40 }
  );

  const finalY = useSpring(
    useTransform(
      [baseY, mouseOffsetY],
      (values: number[]) => values[0] + values[1] * 1.5
    ),
    { damping: 40, stiffness: 40 }
  );

  // Auto movement animation
  useEffect(() => {
    let frame = 0;
    const animate = () => {
      baseX.set(Math.sin(frame / 100) * 10);
      baseY.set(Math.cos(frame / 120) * 8);
      frame++;
      requestAnimationFrame(animate);
    };
    animate();
  }, [baseX, baseY]);

  // Update window size
  useEffect(() => {
    const updateSize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    };
    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  // Mouse tracking
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <Box
      sx={{
        position: "relative",
        minHeight: "100vh",
        width: "100%",
        backgroundImage: currentTheme === 'normal' ? "url(/images/landing-page/bg_third.png)" : "none",
        backgroundSize: "cover",
        zIndex: 1,
        overflow: "hidden",
        mb: 2
      }}
    >
      {isLargeScreen && currentTheme === 'normal' && <FlyingAsterisk />}
      {/* Combined auto + mouse movement */}
      <motion.div
        style={{
          position: "absolute",
          top: 0,
          left: "-30vw",
          width: "150%",
          height: "150%",
          backgroundImage: currentTheme === 'normal' ? "url(/images/landing-page/star_bg.png)" : "none",
          opacity: 0.4,
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
          zIndex: 0,
          pointerEvents: "none",
          x: finalX,
          y: finalY,
          willChange: "transform",
        }}
      />

      {/* Content section */}
      <Box
        sx={{
          position: "relative",
          height: "clamp(100px, 30vw, 240px)",
          mx: { xs: 2, md: 4, lg: 6 },
          py: 2,
          borderRadius: 2,
          mb: 4,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          overflow: "hidden",
        }}
      >
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            backgroundImage: currentTheme === 'normal' ? "url(/images/landing-page/api_bg.png)" : "none",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            zIndex: 1,
          }}
        />

        <Box sx={{ position: "relative", zIndex: 2 }}>
          <Typography
            variant="h4"
            sx={{ fontSize: scaleClamp("clamp(20px, 4vw, 40px)", accessibilitySettings) }}
          >
            {t("apiForImproveQualityOfLife")}
          </Typography>
        </Box>
      </Box>
      <NewsComponent />
    </Box>
  );
};

export default ThirdScreen;
