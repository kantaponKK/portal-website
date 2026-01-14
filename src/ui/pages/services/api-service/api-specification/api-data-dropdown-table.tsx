import React, { FC } from "react";
import {
  Typography,
  Box,
  Grid,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  SelectChangeEvent,
  useTheme,
} from "@mui/material";
import { useTranslations } from "next-intl";
import {
  scaleClamp,
} from "@/lib/utils/typography-utils";
import { useThemeSwitcher } from "@/ui/components/theme/theme-context";

interface Props {
  extractionFunction: (input: string) => void;
  selectOption: string[];
  selectedValue: string;
}

const ApiDataDropDownTable: FC<Props> = ({
  extractionFunction,
  selectOption,
  selectedValue,
}) => {
  const t = useTranslations();
  const { currentTheme, accessibilitySettings } = useThemeSwitcher();
  const handleSelectChange = (event: SelectChangeEvent<string>) => {
    extractionFunction(event.target.value);
  };
  const isNormal = currentTheme === 'normal';
  const theme = useTheme();

  return (
    <Grid
      container
      direction="column"
      sx={{
        width: "100%",
        flexGrow: 1,
        backgroundColor: isNormal ? "#030D22" : theme.palette.background.paper,
        px: 4,
        py: 4,
        borderRadius: "16px",
      }}
    >
      <Typography
        variant="body1_large"
        color={isNormal ? "#BF34FF" : theme.palette.text.primary}
        gutterBottom
        sx={{ fontSize: scaleClamp("clamp(14px, 2vw, 22px)", accessibilitySettings) }}
      >
        Table
      </Typography>
      <Box>
        <FormControl fullWidth variant="outlined" size="small">
          <Select
            labelId="api-table-select-label"
            id="api-table-select"
            value={selectedValue}
            onChange={handleSelectChange}
            sx={{
              backgroundColor: isNormal ? "#1C1347" : theme.palette.background.paper,
              color: theme.palette.custom.typography.primary,
              borderColor: theme.palette.custom.typography.primary,
              "& .MuiSvgIcon-root": { color: theme.palette.custom.typography.primary },
              fontSize: scaleClamp("clamp(14px, 2vw, 22px)", accessibilitySettings),
            }}
            MenuProps={{
              PaperProps: {
                sx: {
                  backgroundColor: isNormal ? "#1C1347" : theme.palette.background.paper, // background of expanded dropdown
                  color: "white", // text color in dropdown
                },
              },
            }}
          >
            {selectOption.map((option) => (
              <MenuItem
                key={option}
                value={option}
                sx={{
                  fontSize: scaleClamp("clamp(12px, 2vw, 18px)", accessibilitySettings),
                  backgroundColor: isNormal ? "#1C1347" : theme.palette.background.paper,
                  color: theme.palette.custom.typography.primary,
                  "&:hover": {
                    backgroundColor: isNormal ? "#7023A4" : theme.palette.background.paper,
                  },
                  "&.Mui-selected": {
                    backgroundColor: isNormal ? "#7023A4" : theme.palette.background.paper,
                  },
                  "&.Mui-selected:hover": {
                    backgroundColor: isNormal ? "#7023A4" : theme.palette.background.paper,
                  },
                }}
              >
                {option}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>
    </Grid>
  );
};

export default ApiDataDropDownTable;
