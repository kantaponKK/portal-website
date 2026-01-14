import { Box, Typography } from "@mui/material";
import { useTranslations } from "next-intl";
import React from "react";
import {
  scaleClamp,
} from "@/lib/utils/typography-utils";
import { useThemeSwitcher } from "@/ui/components/theme/theme-context";

const TravelByCar: React.FC = () => {
  const { accessibilitySettings } = useThemeSwitcher(); // 'normal' | 'dark' | 'light'
  const t = useTranslations("Contact");
  return (
    <Box sx={{ gap: 2, display: "flex", flexDirection: "column", py: 2 }}>
      <Typography
        variant="body1_medium"
        sx={{ color: "#D87AFF", fontSize: scaleClamp("clamp(12px, 2vw, 16px)", accessibilitySettings) }}
      >
        {t("carMotorcycle.carMotorcycle")}
      </Typography>
      <Typography
        variant="body1_medium"
        sx={{
          fontSize: scaleClamp("clamp(12px, 2vw, 16px)", accessibilitySettings),
          whiteSpace: "pre-line",
        }}
      >
        {/* {`● ใช้ถนนแจ้งวัฒนะ ขับตรงไปที่ศูนย์ราชการแจ้งวัฒนะ อาคาร B
          ● จุดจอดรถ : บริเวณถนนโดยรอบอาคาร และอาคารจอดรถ ประตู 3
          ● แนะนำให้จอดที่อาคารจอดรถ ประตู 3 เพื่อลดปัญหาการจราจรติดขัด
          ● เดินเข้าประตู 3 => เลี้ยวซ้าย ตรงไปที่ลิฟต์ กด ชั้น 5 ถึงกรมการพัฒนาชุมชน
          `} */}
        {`${t("carMotorcycle.carMotorcycle1")}
        ${t("carMotorcycle.carMotorcycle2")}
        ${t("carMotorcycle.carMotorcycle3")}
        ${t("carMotorcycle.carMotorcycle4")}`}
      </Typography>
    </Box>
  );
};

export default TravelByCar;
