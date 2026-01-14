"use client";
import { TextField, InputAdornment } from "@mui/material";
import React from "react";
import SearchIcon from "@mui/icons-material/Search";
import { useLocale } from "next-intl";

export interface onChangefunctionInterface {
  onChangefunction: (query: string) => void;
}

const SearchFilter: React.FC<onChangefunctionInterface> = (props) => {
  const { onChangefunction } = props;
  const [titleSearchValue, setTitleSearch] = React.useState("");
  const locale: "th" | "en" = useLocale() as "th" | "en";

  const onChangeHandle = (event: React.ChangeEvent<HTMLInputElement>) => {
    setTitleSearch(event.target.value);
    onChangefunction(`${event.target.value}`);
  };

  return (
    <TextField
      id="titleSearchValue-controlled"
      label={locale == "th" ? "ค้นหา" : "search"}
      value={titleSearchValue}
      onChange={onChangeHandle}
      slotProps={{
        input: {
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon />
            </InputAdornment>
          ),
        },
      }}
      sx={{
       backgroundColor: "custom.backgroundColor.white" ,
        borderRadius: "30px",
        width: { ...{ sm: "100%", md: "25%" } },
      }}
    />
  );
};
export default SearchFilter;
