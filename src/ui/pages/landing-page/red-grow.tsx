import { useTheme, Theme } from "@emotion/react";
import { Breakpoints } from "@mui/system";
import { useMediaQuery } from "@mui/material";
import { motion } from "framer-motion";
import Image from "next/image";

export default function RedGrow() {
  const theme = useTheme() as Theme & { breakpoints: Breakpoints };
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('md'));

  console.log("isSmallScreen", isSmallScreen);

  return (
    <motion.div
      // initial={ isSmallScreen ? intialSmall : intialLarge }
      initial={{ x: 0, y: 0, opacity: 0 }}
      animate={{ x: [0, 100, 0, -100, 0],
        y: [0, 100, 0, -100, 0], opacity: [0, 0.5, 0.5, 0.8, 1] }}
      transition={{
        duration: 20,
        repeat: Infinity,
        ease: "easeInOut",
        opacity: { duration: 5 }, // fade-in only once quickly
      }}
      style={{
        position: "absolute",
        right: (isSmallScreen ? "20%" : "24%"),
        // left: (isSmallScreen ? "0%" : "auto"),
        transform: "translate(-50%, -50%)",
        width: (isSmallScreen ? 500 : 1000),
        height: (isSmallScreen ? 500 : 1000),
        pointerEvents: "none",
        // overflow: "visible",
      }}
    >
      <Image
        src="/images/landing-page/red_grow.png"
        alt="Floating"
        width={isSmallScreen ? 500 : 1000}
        height={isSmallScreen ? 500 : 1000}
        style={{
          objectFit: "contain",
          width: "100%",
          height: "100%",
        }}
      />
    </motion.div>
  );
}

