"use client";
import { Box, Typography } from "@mui/material";
import { useTranslations } from "next-intl";
import Image from "next/image";

export default function LeftFooter() {
  const t = useTranslations("Footer")

  return (
    <Box
      sx={{
        position: "absolute",
        bottom: "20px",
        left: "0%", // Moves it to the middle of the right half
        width: "50%", // Moves it to the middle of the right half
        // transform: "translateX(50%)", // Centers the text within that area
        display: "flex",
        alignItems: "center",
        textAlign: "left",
        gap: { lg: 1, xl: 1 }, // Space between sections (Facebook, Email, Phone)
        flexDirection: "column", // Stack items vertically on small screens, horizontally on larger screens
        // Adjust text size based on screen size
        fontSize: "14px",
        mx: 2,
      }}
    >
      <Box>
        <Typography color="custom.typography.blueSecondary" sx={{ fontSize: "inherit" }}>
          {t("CDDMI")}
        </Typography>

        <Box sx={{ display: "flex", alignItems: "center", gap: 0.75 }}>
          <Image
            src="/images/map.png"
            width={18}
            height={18}
            alt="map"
          />
          <Typography
            color="custom.typography.blueSecondary"
            sx={{ fontSize: "inherit" }}
          >
            {t("CDDMI")} {t("govComplex")}
            {t("buildingB")} {t("floorNumber")} {t("CWRoad")} {t("Laksi")} {t("postalCodeBkk")}
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}
