"use client";
import React from "react";
import { useTranslations } from "next-intl";
import FrameLayout from "@/ui/components/page-layout/frame-layout";
import SearchDropdown from "@/ui/pages/services/search-dropdown";
import IconSlider from "@/ui/pages/services/icon-slider";
import { Box } from "@mui/material";
import Dashboard from "@/ui/pages/services/dashboard";
import { dataForecastingOptions } from "@/lib/constants/options/data-forecasting";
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

  const router = useRouter();
  const searchParams = useSearchParams();
  const dashboardParam = parseInt(searchParams.get("dashboard") || "", 10);
  // Find option by id from URL, fallback to first option
  const initialOption =
    dataForecastingOptions.find((opt) => opt.id === dashboardParam) ||
    dataForecastingOptions[0];

  const [selectedOption, setSelectedOption] = React.useState(initialOption);

  const handleSelect = (option: OptionType) => {
    setSelectedOption(option);
    router.replace(`?dashboard=${option.id}`);
  };

  return (
    <FrameLayout title={t("dataForecasting")}>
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
            options={dataForecastingOptions}
            value={selectedOption}
            onSelect={handleSelect}
          />
        </Box>
        <Box sx={{ width: { xs: "100%", sm: "50%", lg: "65%" }, display: { xs: "none", sm: "block" } }}>
          <IconSlider
            options={dataForecastingOptions}
            value={selectedOption}
            onSelect={handleSelect}
          />
        </Box>
      </Box>

      <Box mt={4}>
        <Dashboard url={selectedOption.url} size={"medium"} />
      </Box>
    </FrameLayout>
  );
};
export default ProtectedPage;
