"use client";

import React from "react";
import {
  Box,
} from "@mui/material";
import GradientIconButton from "@/ui/components/button/gradient-icon-button";
import LanguageMenuButton from "@/ui/components/button/language-menu-button";
import { useRouter } from "@/i18n/navigation";
import AccessibilityMenu from "./accessibility-menu";
import SearchIcon from "@/icons/header/search.svg";

const AdditionalMenu: React.FC = () => {
  const router = useRouter();

  return (
    <Box sx={{px: 2, gap: 1, display: "flex", flexWrap: "wrap", justifyContent: "center"}}>
      <AccessibilityMenu />
      <GradientIconButton onClick={() => router.push('/search')} icon={SearchIcon} />
      <LanguageMenuButton/>
    </Box>
  );
};

export default AdditionalMenu;
