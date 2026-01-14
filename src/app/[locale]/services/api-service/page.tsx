"use client";
import ApiGroup from "@/ui/pages/landing-page/api-group";
import SearchComponent from "@/ui/components/page-layout/search-component";
import { ApiBoxSortInterface } from "@/ui/pages/request-data/api-box";
import React, { useState } from "react";
import { useTranslations } from "next-intl";
import FrameLayout from "@/ui/components/page-layout/frame-layout";
import { Box } from "@mui/material";

const ProtectedPage: React.FC = () => {
  const t = useTranslations("RequestData");
  const [query, setQuery] = useState("");

  function search(input: string) {
    setQuery(input.toLowerCase());
  }

  return (
    <FrameLayout title={t("apiList")}>
      <SearchComponent onClick={search} />
      <Box sx={{my: 1}}></Box>
      <ApiGroup searchQuery={query}/>
    </FrameLayout>
  );
};
export default ProtectedPage;
