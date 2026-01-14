"use client";
import ApiGroup from "@/ui/pages/landing-page/api-group";
import SearchComponent from "@/ui/components/page-layout/search-component";
import { ApiBoxSortInterface } from "@/ui/pages/request-data/api-box";
import React from "react";
import { useTranslations } from "next-intl";
import FrameLayout from "@/ui/components/page-layout/frame-layout";
import { Box, Typography } from "@mui/material";
import {
  scaleClamp,
} from "@/lib/utils/typography-utils";
import { useThemeSwitcher } from "@/ui/components/theme/theme-context";

const ProtectedPage: React.FC = () => {
  const { accessibilitySettings } = useThemeSwitcher();

  const t = useTranslations("About");
  return (
    <Box sx={{ gap: 2, display: "flex", flexDirection: "column", alignItems: "center", py: 1 }}>
      <Typography sx={{ fontSize: scaleClamp("clamp(12px, 2vw, 16px)", accessibilitySettings), textIndent: "2em" }}>{t("paragraph1")}</Typography>
      <Typography sx={{ fontSize: scaleClamp("clamp(12px, 2vw, 16px)", accessibilitySettings), textIndent: "2em" }}>{t("paragraph2")}</Typography>
    </Box>
  );
};
export default ProtectedPage;