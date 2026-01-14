import React, { FC, useState } from "react";
import {
  Typography,
  Box,
  FormControl,
  TextField,
  InputAdornment,
  Tooltip,
  IconButton,
  Grid2,
  useTheme,
} from "@mui/material";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import { useTranslations } from "next-intl";
import {
  scaleClamp,
} from "@/lib/utils/typography-utils";
import { useThemeSwitcher } from "@/ui/components/theme/theme-context";

interface DetailInterface {
  title: string;
  value: string;
  isUppercase?: boolean;
}

const ApiDetail: FC<DetailInterface> = ({
  title,
  value,
  isUppercase = false,
}) => {
  const [copied, setCopied] = useState(false);
  // Convert value to uppercase if isUppercase is true
  const displayValue = isUppercase ? value.toUpperCase() : value;
  const t = useTranslations("DataSpec");
  const { currentTheme, accessibilitySettings } = useThemeSwitcher();
  const isNormal = currentTheme === 'normal';
  const theme = useTheme();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy: ", err);
    }
  };

  return (
    <Grid2
      container
      direction="column"
      sx={{
        width: "100%",
        backgroundColor: isNormal ? "#030D22" : theme.palette.background.paper,
        px: 3,
        py: 3,
        borderRadius: "16px",
      }}
    >
      <Typography
        variant="body1_large"
        color={isNormal ? "#3586A3" : theme.palette.custom.typography.primary}
        gutterBottom
        sx={{ fontSize: scaleClamp("clamp(14px, 2vw, 20px)", accessibilitySettings) }}
      >
        {title}
      </Typography>
      <Box component="form">
        <FormControl fullWidth>
          <TextField
            hiddenLabel
            disabled
            value={displayValue}
            fullWidth
            sx={{
              backgroundColor: isNormal ? "#1C1347" : theme.palette.background.paper,
              borderRadius: "16px",
              input: {
                fontSize: scaleClamp("clamp(14px, 2vw, 22px)", accessibilitySettings),
              },
              "& .MuiInputBase-input.Mui-disabled": {
                WebkitTextFillColor: isNormal ? "#F7BF1C" : theme.palette.custom.typography.primary,
                color: isNormal? "#F7BF1C" : theme.palette.custom.typography.primary,
              },
            }}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end" sx={{ px: 1 }}>
                  <Tooltip title={copied ? "Copied!" : "Copy to clipboard"}>
                    <IconButton onClick={handleCopy} edge="end">
                      <ContentCopyIcon sx={{ color: isNormal ? "#BF34FF" : theme.palette.custom.typography.primary, mr: 0.5, fontSize: scaleClamp("clamp(14px, 1.5vw, 20px)", accessibilitySettings) }} />
                      <Typography sx={{ color: isNormal ? "#BF34FF" : theme.palette.custom.typography.primary, fontSize: scaleClamp("clamp(12px, 1.5vw, 18px)", accessibilitySettings), display: { xs: "none", sm: "block" },}}>
                        {t("copy")}
                      </Typography>
                    </IconButton>
                  </Tooltip>
                </InputAdornment>
              ),
            }}
          />
        </FormControl>
      </Box>
    </Grid2>
  );
};

export default ApiDetail;
