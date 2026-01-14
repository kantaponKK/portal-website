"use client";
import { Box } from "@mui/material";
import React from "react";
import PageTitle from "./page-title";
import { useThemeSwitcher } from "../theme/theme-context";

interface LayoutProps {
  children: React.ReactNode;
  title: string;
  showBackButton?: boolean;
}

export default function FrameLayout({ children, title, showBackButton }: LayoutProps) {

  const { currentTheme } = useThemeSwitcher();
  
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        backgroundImage: currentTheme === 'normal' ? "url(/images/cdd_bg.png)" : "none",
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "100vh",
        px: { xs: 1, md: 2 ,lg: 4, xl: 8 },
        py: { xs: 0.5, lg: 4 },
        pt: { xs: 10, lg: 16 },
      }}
    >
      <PageTitle title={title} showBackButton={showBackButton} />
      {children}    
    </Box>
  );
}
