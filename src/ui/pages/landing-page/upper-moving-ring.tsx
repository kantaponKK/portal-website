"use client";

import React, { useEffect, useRef, useState } from "react";
import { Box, useMediaQuery } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { motion, useScroll, useTransform } from "framer-motion";

const UpperMovingRing = () => {
  const [height, setHeight] = useState(0);

  useEffect(() => {
    setHeight(window.innerHeight);
  }, []);

  const { scrollY } = useScroll();

  // Calculate motion values only if screen is lg+
  const ringX = useTransform(
    scrollY,
    [0, height, height * 2],
    ["-10vw", "50vw", "100vw"]
  );
  const ringScale = useTransform(
    scrollY,
    [0, height, height * 2],
    [0.8, 0.2, 0.8]
  );
  const ringBlurValue = useTransform(
    scrollY,
    [0, height, height * 2],
    ["0px", "18px", "-6px"]
  );
  const ringRotate = useTransform(
    scrollY,
    [0, height, height * 2],
    ["0deg", "120deg", "240deg"]
  );
  const ringOpacity = useTransform(
    scrollY,
    [0, height, height * 2],
    [1, 0, 1]
  );

  const ringBlur = useTransform(ringBlurValue, (blur) => `blur(${blur})`);
  return (
    <motion.img
      src="/images/landing-page/upper_ring.png"
      style={{
        pointerEvents: "none",
        position: "fixed",
        top: "0%",
        left: 0,
        x: ringX,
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

export default UpperMovingRing;
