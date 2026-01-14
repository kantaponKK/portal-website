import { Box, Typography } from "@mui/material";
import { useTranslations } from "next-intl";
import React from "react";
import {
  scaleClamp,
} from "@/lib/utils/typography-utils";
import { useThemeSwitcher } from "@/ui/components/theme/theme-context";

const TravelByBus: React.FC = () => {
  const t = useTranslations("Contact");
  const { currentTheme, accessibilitySettings } = useThemeSwitcher();
  return (
    <Box sx={{ gap: 2, display: "flex", flexDirection: "column", py: 2 }}>
      <Typography
        variant="body1_medium"
        sx={{ color: "#D87AFF", fontSize: scaleClamp("clamp(12px, 2vw, 16px)", accessibilitySettings) }}
      >
        {t("bus.bus")}
      </Typography>
      <Typography
        variant="body1_medium"
        sx={{
          fontSize: scaleClamp("clamp(12px, 2vw, 16px)", accessibilitySettings),
          whiteSpace: "pre-line",
        }}
      >
        {`${t("bus.bus1")}
        ${t("bus.bus2")}
        ${t("bus.bus3")}
        ${t("bus.bus4")}
        ${t("bus.bus5")}
        ${t("bus.bus6")}
        ${t("bus.bus7")}
        ${t("shuttle.shuttle1")}
        ${t("shuttle.shuttle2")}
        ${t("shuttle.shuttle3")}
        ${t("shuttle.shuttle4")}
        ${t("shuttle.shuttle5")}`}
        {/* {`● สาย 52 (บางชื่อ – ปากเกร็ด) => ลงป้าย โทรคมนาคมแห่งชาติ => เดินไปซอยแจ้งวัฒนะ 7
                ● สาย 150 (แฮปปี้แลนด์ บางกะปิ – ปากเกร็ด) => ลงป้าย โทรคมนาคมแห่งชาติ => เดินไปซอยแจ้งวัฒนะ 7
                ● สาย 66 (สายใต้ใหม่ (ตลิ่งชัน) – ศูนย์ราชการฯ) => ลงป้าย ศูนย์ราชการแจ้งวัฒนะ
                ● สาย 166 (อนุสาวรีย์ชัยสมรภูมิ – ศูนย์ราชการฯ) => ลงป้าย ศูนย์ราชการแจ้งวัฒนะ
                ● สาย 513 (สำโรง – ศูนย์ราชการฯ) => ลงป้าย ศูนย์ราชการแจ้งวัฒนะ
                ● สาย 2-36 (ไทรน้อย – ศูนย์ราชการฯ) => ลงป้าย ศูนย์ราชการแจ้งวัฒนะ
                ● สอบถามข้อมูลรถเพิ่มเติมที่ สายด่วน ขสมก. Call Center 1348

                ● การต่อรถจากปากซอยแจ้งวัฒนะ 7
                ● Free Shuttle Bus บริการฟรี
                ● มอเตอร์ไซค์รับจ้าง
                ลงที่หน้าอาคาร B ประตู 4 (ให้เดินเข้าประตู 4 จนถึงลานเอนกประสงค์ => เลี้ยวขวา ตรงไปที่ลิฟต์ กด ชั้น 5 => เลี้ยวขวา ถึงกรมการพัฒนาชุมชน
                `} */}
      </Typography>
    </Box>
  );
};

export default TravelByBus;
