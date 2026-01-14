"use client";
import * as React from "react";
import { usePathname } from "next/navigation";
import {
  getNavigationType,
  hasNavigationPageLayout,
} from "@/lib/navigation/navigation";
import Footer from "./footer";
import { Box, CircularProgress, GlobalStyles, keyframes } from "@mui/material";
import Header from "./header";
import { motion } from "framer-motion";
import RedGrow from "../../pages/landing-page/red-grow";
import BlueGrow from "../../pages/landing-page/blue-grow";
import { useEffect } from "react";

interface Props {
  children: React.ReactNode;
}

const gradientAnimation = keyframes`
  0% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 80% 30%;
  }
  100% {
    background-position: 0% 50%;
  }
`;

const radialPulse = keyframes`
  0% {
    transform: scale(0.9);
    opacity: 0.8;
  }
  50% {
    transform: scale(1.1);
    opacity: 0.9;
  }
  100% {
    transform: scale(0.9);
    opacity: 0.6;
  }
`;

export default function PageLayout(props: Props) {
  const { children } = props;
  const pathname = usePathname();

  if (!hasNavigationPageLayout(`${pathname}`)) {
    return children;
  }

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // render the page with the Page Layout
  return (
    <Box
    sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
    // sx={{
    //   minHeight: "100vh",
    //   width: "100vw",
    //   background: "linear-gradient(-45deg, #080740, #282457)",
    //   backgroundSize: "400% 400%",
    //   animation: `${gradientAnimation} 15s ease infinite`,
    //   display: "flex",
    //   flexDirection: "column",
    // }}
    >
      {/* <BlueGrow />
      <RedGrow /> */}
      <Box
      // sx={{
      //   position: "absolute",
      //   minHeight: "100vh",
      //   width: "100%",
      //   backgroundImage: "url(/images/landing-page/bg_foreground.png)",
      //   backgroundSize: "cover",
      //   backgroundPosition: "center",
      // }}
      >
        <Header />
      </Box>
      <Box sx={{ flex: 1 }}>{children}</Box>
      <Box><Footer/></Box>
    </Box>
  );
}
