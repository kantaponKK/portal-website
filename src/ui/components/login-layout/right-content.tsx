"use client";
import { Box, Typography } from "@mui/material";
import Image from "next/image";
import RightFooter from "./right-footer";

export default function RightContent() {
  return (
    <Box
      sx={{
        width: "100%",
        height: "100vh",
        backgroundImage: 'url("/images/login_background.png")',
        backgroundSize: "cover", // Cover the entire area
        backgroundPosition: "center", // Center the image
        backgroundRepeat: "no-repeat", // Prevent the image from repeating
        borderBottomLeftRadius: "145px", // Adjust the radius as needed
        overflow: "hidden", // Ensures that the border radius is applied properly
        display: "flex", // Enable flexbox
        flexDirection: "column", // Stack items vertically
        justifyContent: "center", // Center horizontally
        alignItems: "center", // Center vertically
        textAlign: "center", // Ensure text is centered
        gap: 6, // Add spacing between image and text
      }}
    >
      <Image
        src="/images/cdd_logo_large.png"
        width={200}
        height={200}
        alt="Picture of the author"
      />
      <Typography sx={{ fontSize: "40px", fontWeight: "bold" }}>
        CDD Data Web Services
      </Typography>

      {/* Bottom Aligned Typography */}
      <RightFooter />
    </Box>
  );
}
