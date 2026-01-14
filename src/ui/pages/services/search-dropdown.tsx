import React, { useEffect, useState } from "react";
import {
  TextField,
  Autocomplete,
  Box,
  Typography,
  Avatar,
  InputAdornment,
} from "@mui/material";
import { useTranslations } from "next-intl";
import {
  scaleClamp,
} from "@/lib/utils/typography-utils";
import { useThemeSwitcher } from "@/ui/components/theme/theme-context";

export interface OptionType {
  id: number;
  icon: string;
  label: string;
  labelT: string;
  url: string;
}

interface SearchDropdownProps {
  options: OptionType[];
  placeholder?: string;
  onSelect: (value: OptionType) => void;
  value: OptionType | null;
}
const SearchDropdown: React.FC<SearchDropdownProps> = ({
  options,
  placeholder = "Search...",
  onSelect,
  value,
}) => {
  const [inputValue, setInputValue] = useState("");
  const { accessibilitySettings } = useThemeSwitcher();

  const t = useTranslations();

  useEffect(() => {
    if (value) {
      setInputValue(t(`${value.labelT}`));
    }
  }, [value]);

  return (
    <Autocomplete
      disablePortal
      options={options}
      getOptionLabel={(option) => t(`${option.labelT}`)}
      value={value}
      inputValue={inputValue}
      onInputChange={(event, newInputValue) => {
        console.log(newInputValue);
        setInputValue(newInputValue);
      }}
      onChange={(event, newValue) => {
        console.log(newValue);
        if (newValue) {
          onSelect(newValue);
        }
        // else {
        //   onSelect(null); // optional: if user clears the field
        // }
      }}
      renderInput={(params) => (
        <TextField
          {...params}
          placeholder={placeholder}
          variant="outlined"
          fullWidth
          InputProps={{
            ...params.InputProps,
            startAdornment: value?.icon ? (
              <InputAdornment position="start">
                <Avatar
                  src={value.icon}
                  alt={value.label}
                  sx={{
                    width: "clamp(36px, 3vw, 56px)",
                    height: "clamp(36px, 3vw, 56px)",
                  }}
                />
              </InputAdornment>
            ) : null,
          }}
          sx={{
            input: { color: "white", fontSize: scaleClamp("clamp(16px, 2vw, 20px)", accessibilitySettings) },
            "& .MuiInputBase-input": {
              color: "white",
            },
            "& .MuiSvgIcon-root": {
              color: "white",
            },
            "& .MuiOutlinedInput-root": {
              minHeight: "clamp(56px, 4vw, 80px)", // min 56px, preferred 6vw, max 72px
              alignItems: "center",
              backgroundColor: "#2B215C",
              "& fieldset": { borderColor: "transparent" },
              "&:hover fieldset": { borderColor: "#B703FE" },
              "&.Mui-focused fieldset": { borderColor: "#B703FE" },
            },
          }}
        />
      )}
      renderOption={(props, option) => {
        const { key, ...rest } = props;
        return (
          <Box
            key={option.id}
            component="li"
            {...rest}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              color: "white",
              backgroundColor: "#2B215C",
              '&[aria-selected="true"]': {
                backgroundColor: "#3C2A75",
              },
            }}
          >
            <Avatar
              src={option.icon}
              alt={option.label}
              sx={{
                width: "clamp(24px, 3vw, 36px)",
                height: "clamp(24px, 3vw, 36px)",
              }}
            />
            <Typography
              sx={{ color: "white", fontSize: scaleClamp("clamp(14px, 2vw, 18px)", accessibilitySettings) }}
            >
              {t(option.labelT)}
            </Typography>
          </Box>
        );
      }}
      componentsProps={{
        paper: {
          sx: {
            backgroundColor: "#2B215C",
          },
        },
      }}
      sx={{ width: "100%" }}
    />
  );
};

export default SearchDropdown;
