import { useTheme } from "@emotion/react";
import { Breakpoints, useMediaQuery } from "@mui/material";
import { motion } from "framer-motion";
import { Theme } from "next-auth";
import Image from "next/image";

export default function BlueGrow() {
  const theme = useTheme() as Theme & { breakpoints: Breakpoints };
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('md'));
  
  return (
    <motion.div
      initial={{ x: -240, y:240, opacity: 0 }}
      animate={{
        x: [-240, 0, -240, 100, -240],
        y: [240, 0, 240, -100, 240], opacity: [0, 0.5, 1, 1, 1]
      }}
      transition={{
        duration: 20,
        repeat: Infinity,
        ease: "easeInOut",
        opacity: { duration: 8 }, // fade-in only once quickly
      }}
      style={{
        position: "absolute",
        right: (isSmallScreen ? "20%" : "24%"),
        transform: "translate(-50%, -50%)",
        width: (isSmallScreen ? 500 : 1000),
        height: (isSmallScreen ? 500 : 1000),
        pointerEvents: "none",
      }}
    >
      <Image
        src="/images/landing-page/blue_grow.png"
        alt="Floating"
        width={isSmallScreen ? 500 : 800}
        height={isSmallScreen ? 500 : 800}
        style={{
          objectFit: "contain",
          width: "100%",
          height: "100%",
        }}
      />
    </motion.div>
  );
}

