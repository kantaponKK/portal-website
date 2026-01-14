import React, { FC } from "react";
import { Box, Tabs, Tab, Grid2 } from "@mui/material";
import {
  scaleClamp,
} from "@/lib/utils/typography-utils";
import { AccessibilitySettings } from "@/ui/components/theme/theme-context";

interface TabInterface {
  tabValue: string;
  extractionFunction: (event: React.SyntheticEvent, newValue: string) => void;
  accessibilitySettings: AccessibilitySettings
  theme: any;
  isNormal?: boolean;
}

const TableTabs: FC<TabInterface> = ({ tabValue, extractionFunction, accessibilitySettings, theme, isNormal }) => (
  <Grid2 container direction="column" sx={{ width: "100%", px: 2, py: 0, borderRadius: "16px" }}>
    <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
      <Tabs
        value={tabValue}
        onChange={extractionFunction}
        aria-label="basic tabs example"
        sx={{
          "& .MuiTab-root": { color: isNormal ? "white" : theme.palette.text.primary, fontWeight: 500, fontSize: scaleClamp("clamp(12px, 2vw, 22px)", accessibilitySettings) },
          "& .MuiTab-root.Mui-selected": {
            color: isNormal ? "#BF34FF" : theme.palette.text.primary, // selected text color
          },
          "& .MuiTabs-indicator": {
            backgroundColor: isNormal ? "#BF34FF" : theme.palette.text.primary, // indicator color
          },
        }}
      >
        <Tab label="GET ALL" value="getAll" />
        <Tab label="GET" value="get" />
      </Tabs>
    </Box>
  </Grid2>
);

export default TableTabs;
