'use client';
import { Divider, Grid2, Theme, Typography, useMediaQuery } from "@mui/material";
import BackButton from "./back-button";
import ChevronLeft from "@mui/icons-material/ChevronLeft";
import { useEffect, useState } from "react";

interface PageTitleProps {
  title: string;
  showBackButton?: boolean; // Optional prop to show or hide the BackButton
}

export default function PageTitle({
  title,
  showBackButton = false,
}: PageTitleProps) {

  const isMdUp = useMediaQuery((theme: Theme) => theme.breakpoints.up("md"));
  
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;
  
  return (
    <Grid2
      container
      alignItems={"center"}
      justifyContent="left"
      sx={{
        // direction: {xs: "column", sm: "row"}, // Change direction based on screen size
        position: "relative", // Make the container relative to control absolute positioning inside
        display: "flex",
        textAlign: "center",
        pb: { xs: 2, sm: 3, md: 4, lg: 4,}, // Padding bottom for spacing
      }}
    >
      {/* Conditionally render BackButton based on the showBackButton prop */}
      {showBackButton && (
        <Grid2
          sx={{
            position: { xs: "relative", sm: "absolute" }, // Keep the BackButton fixed to the left
            left: 0,
          }}
        >
          <BackButton />
        </Grid2>
      )}

      {/* Typography centered */}
      <Grid2 sx={{ flexGrow: 1 }}>
        <Typography variant={isMdUp ? "h1_large" : "h2_large"}>
          {title}
        </Typography>
      </Grid2>
      <Grid2 sx={{ width: "100%", mt: 4, mx: 1 }}>
        <Divider sx={{ borderColor: "white", opacity: 0.2 }} />
      </Grid2>
    </Grid2>
  );
}

export function SubPageTitle({ title }: PageTitleProps) {
  return (
    <Grid2
      container
      alignItems={"center"}
      justifyContent="center"
      sx={{
        position: "relative",
        display: "flex",
        textAlign: "center",
        pb: { xs: 2, sm: 3, md: 4, lg: 6 },
      }}
    >
      <Typography
        color="custom.typography.blue"
        sx={{
          typography: { md: "h1_large", xs: "h2_large" },
        }}
      >
        {title}
      </Typography>
    </Grid2>
  );
}
