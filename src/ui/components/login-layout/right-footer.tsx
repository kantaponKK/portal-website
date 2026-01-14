"use client";
import { Box, Typography } from "@mui/material";
import { useTranslations } from "next-intl";
import Image from "next/image";

export default function RightFooter() {
  const t = useTranslations("Footer");

  return (
    <Box
      sx={{
        position: "absolute",
        bottom: "20px",
        right: "24%", // Moves it to the middle of the right half
        transform: "translateX(50%)", // Centers the text within that area
        display: "flex",
        alignItems: "center",
        textAlign: "center",
        gap: {lg: 3, xl: 2}, // Space between sections (Facebook, Email, Phone)
        flexDirection: { lg: "column", xl: "row" }, // Stack items vertically on small screens, horizontally on larger screens
        // Adjust text size based on screen size
        fontSize: 
          "14px"
    
      }}
    >
      {/* Contact Text */}
      <Typography
        sx={{ fontSize: "inherit", fontWeight: "bold" }}
      >
        {t("contact")}
      </Typography>

      {/* Facebook */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 0.75 }}>
        <Image
          src="/images/facebook.png"
          width={18}
          height={18}
          alt="Facebook"
        />
        <Typography sx={{ fontSize: "inherit" }}>
          กรมการพัฒนาชุมชน กระทรวงมหาดไทย
        </Typography>
      </Box>

      {/* Email */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 0.75 }}>
        <Image src="/images/email.png" width={18} height={18} alt="Email" />
        <Typography sx={{ fontSize: "inherit" }}>
          saraban@cdd.mail.go.th
        </Typography>
      </Box>

      {/* Phone */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 0.75 }}>
        <Image src="/images/tel.png" width={18} height={18} alt="Phone" />
        <Typography sx={{ fontSize: "inherit" }}>
          02-141-6047
        </Typography>
      </Box>
    </Box>
  );
}
