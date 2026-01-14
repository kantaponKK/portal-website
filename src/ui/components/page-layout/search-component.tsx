"use client";
import { TextField, InputAdornment, Grid2, Box } from "@mui/material";
import React from "react";
import SearchIcon from "@mui/icons-material/Search";
import GradientButton from "../button/gradient-button";
import { useTranslations } from "next-intl";
import { alpha, useTheme } from "@mui/material/styles";   // handy for rgba helpers
import { useThemeSwitcher } from "../theme/theme-context";

export interface SearchComponentInterface {
  onClick: (query: string) => void;
}

const SearchComponent: React.FC<SearchComponentInterface> = (props) => {
  const t = useTranslations();
  const { onClick } = props;
  const [search, setSearch] = React.useState("");

  const onChangeHandle = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setSearch(value);
  };

  const { currentTheme } = useThemeSwitcher();
  const isDark = currentTheme === 'dark';
  const isLight = currentTheme === 'light';
  const isNormal = currentTheme === 'normal';
  const theme = useTheme();

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        width: "100%",
      }}
    >
      <TextField
        id="titleSearchValue-controlled"
        label=""
        placeholder={t('API.search')}
        value={search}
        onChange={onChangeHandle}
        fullWidth
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon sx={{ color: alpha(theme.palette.custom.icon.secondary, 0.6)}} />
              </InputAdornment>
            ),
            endAdornment: (
              <InputAdornment position="end" sx={{ pr: 0 }}>
                <GradientButton
                  label={t('API.search')}
                  onClick={() => {
                    onClick(search);
                  }}
                />
              </InputAdornment>
            ),
          },
        }}
        sx={{
          backgroundColor: isNormal ? "#2B215C" : "transparent",
          borderRadius: "16px",
          border: isNormal ? "1px solid transparent" : `1px solid ${theme.palette.custom.button.border}`,
          width: { xs: "100%", sm: "100%", md: "66%" },
          "& .MuiInputBase-input": {
            color: theme.palette.custom.typography.primary,
            "::placeholder": {
              color: alpha(theme.palette.custom.typography.primary, isNormal ? 0.6: 0.8), 
              opacity: 1,
            },
            // Autofill override
            "&:-webkit-autofill": {
              WebkitTextFillColor: "white",
              caretColor: "white",
              transition: "background-color 5000s ease-in-out 0s",
            },
          },
        }}
      />
    </Box>
  );
};

export default SearchComponent;
