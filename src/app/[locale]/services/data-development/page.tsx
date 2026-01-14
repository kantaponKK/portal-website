"use client";
import React from "react";
import { useTranslations } from "next-intl";
import FrameLayout from "@/ui/components/page-layout/frame-layout";
import SearchDropdown from "@/ui/pages/services/search-dropdown";
import IconSlider from "@/ui/pages/services/icon-slider";
import { Box } from "@mui/material";
import Dashboard from "@/ui/pages/services/dashboard";
import { dataDevelopmentOptions } from "@/lib/constants/options/data-development";
import { useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";

export interface OptionType {
  id: number;
  icon: string;
  label: string;
  labelT: string;
  url: string;
}

const ProtectedPage: React.FC = () => {
  const t = useTranslations("Service");

  const searchParams = useSearchParams();
  const router = useRouter();

  const dashboardParam = parseInt(searchParams.get("dashboard") || "", 10);

  // Find option by id from URL, fallback to first option
  const initialOption =
    dataDevelopmentOptions.find((opt) => opt.id === dashboardParam) ||
    dataDevelopmentOptions[0];

  const [selectedOption, setSelectedOption] = React.useState(initialOption);

  const handleSelect = (option: OptionType) => {
    setSelectedOption(option);
    // Use option.id directly in URL
    router.replace(`?dashboard=${option.id}`);
  };

  return (
    <FrameLayout title={t("dataDevelopment")}>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 2,
          flexWrap: { xs: "wrap", sm: "nowrap", md: "nowrap" },
        }}
      >
        <Box sx={{ width: { xs: "100%", sm: "50%", lg: "35%" } }}>
          <SearchDropdown
            options={dataDevelopmentOptions}
            value={selectedOption}
            onSelect={handleSelect}
          />
        </Box>
        <Box
          sx={{
            width: { xs: "100%", sm: "50%", lg: "65%" },
            display: { xs: "none", sm: "block" },
          }}
        >
          <IconSlider
            options={dataDevelopmentOptions}
            value={selectedOption}
            onSelect={handleSelect}
          />
        </Box>
      </Box>

      <Box mt={4}>
        <Dashboard url={selectedOption.url} />
      </Box>
    </FrameLayout>
  );
};

export default ProtectedPage;
