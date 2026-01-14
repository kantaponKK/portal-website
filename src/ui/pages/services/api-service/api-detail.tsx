"use client";

import { SimplifiedSourceItem } from "@/lib/utils/converter";
import ApiCard from "./api-card";
import { Box } from "@mui/material";
import { useThemeSwitcher } from "@/ui/components/theme/theme-context";

export default function ApiDetail({ data }: { data: SimplifiedSourceItem[] }) {
  const { currentTheme } = useThemeSwitcher();
  const isDarkMode = currentTheme === "dark";
  const isLightMode = currentTheme === "light";
  const isNormalMode = currentTheme === "normal";

  return (
    <Box sx={{ p: 4, backgroundColor: isLightMode ? "rgba(0, 0, 0, 0)" : "rgba(28, 19, 71, 0.5)", borderRadius: "24px", gap: 1, display: "flex", flexDirection: "column" }}>
    {data.map((item, index) => (
      <ApiCard key={'apicard'+index} item={item} />
    ))}
    </Box>
  );
}