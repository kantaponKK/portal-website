import * as React from "react";
import Tabs from "@mui/material/Tabs";
import Tab, { TabProps } from "@mui/material/Tab";
import Box from "@mui/material/Box";
import {
  Button,
  MenuItem,
  Select,
  SelectChangeEvent,
  SxProps,
  Theme,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { CustomTabPanel } from "./tab-panel";
import { CustomTab } from "./tab";
import CommunityEconomy from "@/ui/pages/cdd-big-data/tab-items/community-economy";
import CommunityCapital from "@/ui/pages/cdd-big-data/tab-items/community-capital";
import QualityOfLife from "@/ui/pages/cdd-big-data/tab-items/quality-of-life";
import CommunityStrength from "@/ui/pages/cdd-big-data/tab-items/community-strength";
import { useLocale, useTranslations } from "next-intl";

const tabData = [
  { label: "communityEconomy", id: 0, content: <CommunityEconomy /> },
  { label: "communityFunds", id: 1, content: <CommunityCapital /> },
  { label: "qualityOfLife", id: 2, content: <QualityOfLife /> },
  { label: "communityStrength", id: 3, content: <CommunityStrength /> },
]

function a11yProps(index: number) {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`,
  };
}

type PageMenuProps = {
  tabData: { label: string; id: number; content: React.ReactNode }[];
};

export default function PageMenu({ tabData }: PageMenuProps) {
  const [value, setValue] = React.useState(0);
  const theme = useTheme();
  const isMd = useMediaQuery(theme.breakpoints.up("md"));
  const t = useTranslations("RequestData");

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  const handleDropdownChange = (event: SelectChangeEvent<number>) => {
    setValue(event.target.value as number);
  };

  if (isMd) {
    return (
      <Box sx={{ width: "100%", p: 2 }}>
        <Box>
          <Tabs
            value={value}
            onChange={handleChange}
            sx={{
              background: "#F5F8FF", // สีพื้นหลังของ Tabs ทั้งหมด
              borderRadius: "24px", // ทำให้มีมุมโค้งมน
              padding: "8px",
              display: "inline-flex",
              "& .MuiTabs-indicator": {
                display: "none", // Remove the underline indicator
              },
            }}
          >
            {tabData.map((item) => (
              <CustomTab
                key={item.id}
                label={(item.label)}
                {...a11yProps(item.id)} // Pass the a11yProps for each item
              />
            ))}
          </Tabs>
        </Box>
        {tabData.map((item) => (
          <CustomTabPanel key={item.id} value={value} index={item.id}>
            {item.content}
          </CustomTabPanel>
        ))}
      </Box>
    );
  } else {
    return (
      <Box sx={{ width: "100%", p: 2 }}>
        <Select
          value={value}
          onChange={handleDropdownChange}
          displayEmpty
          sx={{
            width: "100%",
            maxWidth: "320px",
            borderRadius: "24px",
            backgroundColor: "#F5F8FF",
            padding: "8px",
          }}
        >
          {tabData.map((item) => (
            <MenuItem key={item.id} value={item.id}>
              {(item.label)}
            </MenuItem>
          ))}
        </Select>
        {tabData.map((item) => (
          <CustomTabPanel key={item.id} value={value} index={item.id}>
            {item.content}
          </CustomTabPanel>
        ))}
      </Box>
    );
  }
}
