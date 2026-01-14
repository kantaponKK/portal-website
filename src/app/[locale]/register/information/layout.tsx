"use client";
import LeftFooter from "@/ui/components/login-layout/left-footer";
import RightContent from "@/ui/components/login-layout/right-content";
import StepperComponent from "@/ui/pages/register/stepper-component";
import { Box, Button, Link } from "@mui/material";
import Grid from "@mui/material/Grid2";
import { useState } from "react";

export default function Layout({ children }: { children: React.ReactNode }) {
  // const [activeStep, setActiveStep] = useState(0);

  return (
      
      <Box
        sx={{
          maxWidth: {
            xs: "100%", // Full width on small screens
            sm: "440px", // 300px max width on small screens (sm)
          },
          width: "440px", // Ensures it takes the full width available within maxWidth constraint
          // margin: "10 auto", // Center the Box
          px: {
            xs: 3, // Padding on small screens
            sm: 0, // Padding on medium screens
          },
          pt: {
            xs: 8,
            md: 4,
            lg: 1,
          },
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
        }}
      >
        <StepperComponent />
        {children}
      </Box>
  );
}
