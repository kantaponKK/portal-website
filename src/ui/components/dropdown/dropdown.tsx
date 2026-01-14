"use client";

import React from "react";
import {
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  SelectChangeEvent,
} from "@mui/material";

interface Props {
  options: { value: string; label: string }[];
  value: string;
  onChange: (value: string) => void;
}

export default function Dropdown({ options, value, onChange }: Props) {
  const handleChange = (event: SelectChangeEvent<string>) => {
    onChange(event.target.value as string);
  };

  return (
    <FormControl fullWidth variant="outlined">
      <Select
        value={value}
        onChange={handleChange}
        sx={{
          backgroundColor: "custom.backgroundColor.white",
          width: { ...{ sm: "100%", md: "100%" } },
        }}
      >
        {options.map((option) => (
          <MenuItem key={option.value} value={option.value}>
            {option.label}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
}
