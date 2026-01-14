import { Box, Typography } from "@mui/material";
import { useTranslations } from "next-intl";
import React from "react";
import {
  scaleClamp,
} from "@/lib/utils/typography-utils";
import { useThemeSwitcher } from "@/ui/components/theme/theme-context";

const TravelByMrt: React.FC = () => {
  const t = useTranslations("Contact");
  const { accessibilitySettings } = useThemeSwitcher();
  
  return (
    <Box sx={{ gap: 2, display: "flex", flexDirection: "column", py: 2 }}>
      <Typography
        variant="body1_medium"
        sx={{ color: "#D87AFF", fontSize: scaleClamp("clamp(12px, 2vw, 16px)", accessibilitySettings) }}
      >
        {t("bts.btsTrain")}
      </Typography>
      <Typography
        variant="body1_medium"
        sx={{ fontSize: scaleClamp("clamp(12px, 2vw, 16px)", accessibilitySettings) }}
      >
        {t("bts.btsGL")}
      </Typography>
      <Typography
        variant="body1_medium"
        sx={{
          fontSize: scaleClamp("clamp(12px, 2vw, 16px)", accessibilitySettings),
          whiteSpace: "pre-line",
        }}
      >
        {`${t("bts.btsGL1")}
        ${t("bts.btsGL2")}
        ${t("bts.btsGL3")}
        ${t("shuttle.shuttle1")}
        ${t("shuttle.shuttle2")}
        ${t("shuttle.shuttle3")}
        ${t("shuttle.shuttle4")}
        ${t("shuttle.shuttle5")}
        `}

        {/* {`● ลงสถานีวัดพระครีมหาธาตุ (N 17) เพื่อเปลี่ยนไปขึ้นรถไฟฟ้าสายสีชมพู จากสถานีวัดพระครีมหาธาตุ (PK 16)
                ● สถานีศูนย์ราชการเฉลิมพระเกียรติ (PK 12)
                ● เดินต่อไปที่ซอยแจ้งวัฒนะ 7 หรือ นั่งรถมอเตอร์ไซค์รับจ้างไปลงที่ อาคาร B ประตู 4 ชั้น 2 (ให้เดินเข้าประตู 4 จนถึงลานเอนกประสงค์ => เลี้ยวขวา ตรงไปที่ลิฟต์ กด ชั้น 5 => เลี้ยวขวา ถึงกรมการพัฒนาชุมชน
                
                ● การต่อรถจากปากซอยแจ้งวัฒนะ 7
                ● Free Shuttle Bus บริการฟรี
                ● มอเตอร์ไซค์รับจ้าง
                ลงที่หน้าอาคาร B ประตู 4 (ให้เดินเข้าประตู 4 จนถึงลานเอนกประสงค์ => เลี้ยวขวา ตรงไปที่ลิฟต์ กด ชั้น 5 => เลี้ยวขวา ถึงกรมการพัฒนาชุมชน
                `} */}
      </Typography>

      <Typography
        variant="body1_medium"
        sx={{ fontSize: scaleClamp("clamp(12px, 2vw, 16px)", accessibilitySettings) }}
      >
        {t("bts.mrtPL")}
      </Typography>
      <Typography
        variant="body1_medium"
        sx={{
          fontSize: scaleClamp("clamp(12px, 2vw, 16px)", accessibilitySettings),
          whiteSpace: "pre-line",
        }}
      >
        {`${t("bts.mrtPL1")}
        ${t("bts.mrtPL2")}
        ${t("shuttle.shuttle1")}
        ${t("shuttle.shuttle2")}
        ${t("shuttle.shuttle3")}
        ${t("shuttle.shuttle4")}
        ${t("shuttle.shuttle5")}
        `}
        {/* {`● ลงสถานีศูนย์ราชการเฉลิมพระเกียรติ (PK 12)
                ● เดินต่อไปที่ซอยแจ้งวัฒนะ 7 หรือ นั่งรถมอเตอร์ไซค์รับจ้างไปลงที่ อาคาร B ประตู 4 ชั้น 2 (ให้เดินเข้าประตู 4 จนถึงลานเอนกประสงค์ => เลี้ยวขวา ตรงไปที่ลิฟต์ กด ชั้น 5 => เลี้ยวขวา ถึงกรมการพัฒนาชุมชน
                
                ● การต่อรถจากปากซอยแจ้งวัฒนะ 7
                ● Free Shuttle Bus บริการฟรี
                ● มอเตอร์ไซค์รับจ้าง
                ลงที่หน้าอาคาร B ประตู 4 (ให้เดินเข้าประตู 4 จนถึงลานเอนกประสงค์ => เลี้ยวขวา ตรงไปที่ลิฟต์ กด ชั้น 5 => เลี้ยวขวา ถึงกรมการพัฒนาชุมชน
                `} */}
      </Typography>
    </Box>
  );
};

export default TravelByMrt;
