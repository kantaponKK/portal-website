"use client";

import React, { useEffect, useRef, useState } from "react";
import { Box, useMediaQuery } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { motion, useScroll, useTransform } from "framer-motion";

const lowerMovingRing = () => {
  const [height, setHeight] = useState(0);

  useEffect(() => {
    setHeight(window.innerHeight);
  }, []);

  const { scrollY } = useScroll();

  // Calculate motion values only if screen is lg+
  const ringX = useTransform(
    scrollY,
    [0, height, height * 2],
    ["85vw", "35vw", "-35vw"]
  );
  const ringY = useTransform(
    scrollY,
    [0, height, height * 2],
    ["0vh", "0vh", "-80vh"]
  );
  // const ringScale = useTransform(
  //   scrollY,
  //   [0, height, height * 2],
  //   [0.6, 0.3, 0.5]
  // );
  const ringScale = useTransform(
    scrollY,
    [
      0,
      height * 2 * 0.25, // 25%
      height * 2 * 0.5, // 50%
      height * 2 * 0.75, // 75%
      height * 2, // 100%
    ],
    [0.6, 0.4, 0.1, 0.4, 0.6]
  );

  const ringBlurValue = useTransform(
    scrollY,
    [0, height, height * 2],
    ["-4px", "30px", "-6px"]
  );
  const ringRotate = useTransform(
    scrollY,
    [0, height, height * 2],
    ["0deg", "120deg", "320deg"]
  );
  const ringOpacity = useTransform(
    scrollY,
    [
      0,
      height * 2 * 0.25, // 25%
      height * 2 * 0.5, // 50%
      height * 2 * 0.75, // 75%
      height * 2, // 100%
    ],
    [1, 0.5, 0, 0.7, 1]
  );

  const ringBlur = useTransform(ringBlurValue, (blur) => `blur(${blur})`);
  return (
    <motion.img
      src="/images/landing-page/lower_ring.png"
      style={{
        pointerEvents: "none",
        position: "fixed",
        top: "40%",
        // left: 0,
        x: ringX,
        y: ringY,
        scale: ringScale,
        filter: ringBlur,
        rotate: ringRotate,
        opacity: ringOpacity,
        transform: "translateY(-50%)",
        width: "auto",
        height: "60vh",
        zIndex: 1,
      }}
    />
  );
};

export default lowerMovingRing;
