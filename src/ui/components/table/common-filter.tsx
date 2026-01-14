import React, { useState } from "react";
import {
  Box,
  Popover,
  Button,
  TextField,
  FormControlLabel,
  Checkbox,
  FormGroup,
  Grid2,
  Typography,
  Divider,
  IconButton,
  Radio,
  FormControl,
  RadioGroup,
} from "@mui/material";
import { GridColDef } from "@mui/x-data-grid";
import Image from "next/image";
import dayjs from "dayjs"

interface Props {
  columns: GridColDef[];
  onSearched: (filters: Filters) => void;
}
interface Filters {
  [key: string]: any;
}

export default function CommonFilter(props: Props) {
  const { onSearched } = props;
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [filters, setFilters] = useState<Record<string, any>>({});
  const open = Boolean(anchorEl);
  const id = open ? "simple-popover" : undefined;
  const labelVariant = "body1_small";

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleFilterChange = (field: string, value: any) => {
    setFilters((prevFilters) => ({
      ...prevFilters,
      [field]: value,
    }));
  };

  const handleFilterAllSelectionChange = (
    columns: any,
    field: string,
    selectAll: boolean
  ) => {
    const options =
      columns.find((column: any) => column.field === field)?.valueOptions || [];
    handleFilterChange(field, selectAll ? options : []);
  };

  const handleSearch = () => {
    onSearched(filters);
    handleClose();
  };

  const renderFormField = (column: any) => {
    switch (column.type) {
      case "string":
        return (
          <TextField
            fullWidth
            margin="normal"
            size="small"
            value={filters[column.field] || ""}
            onChange={(e) => handleFilterChange(column.field, e.target.value)}
          />
        );
      case "number":
        return (
          <TextField
            fullWidth
            margin="normal"
            size="small"
            value={filters[column.field] || ""}
            onChange={(e) => handleFilterChange(column.field, e.target.value)}
          />
        );

      case "singleSelect":
        return (
          <FormGroup row>
            {/* <FormControlLabel
              key={"all-" + column.field}
              control={
                <Checkbox
                  checked={
                    filters[column.field]?.length ===
                    column.valueOptions?.length
                  }
                  indeterminate={
                    filters[column.field]?.length > 0 &&
                    filters[column.field]?.length < column.valueOptions?.length
                  }
                  onChange={(e) =>
                    handleFilterAllSelectionChange(
                      props.columns,
                      column.field,
                      e.target.checked
                    )
                  }
                />
              }
              label={"ทั้งหมด"}
            /> */}

            {column.valueOptions?.map((option: string) => (
              <FormControlLabel
                key={option}
                control={
                  <Checkbox
                    checked={filters[column.field]?.includes(option) || false}
                    onChange={(e) => {
                      const newValues = e.target.checked
                        ? [...(filters[column.field] || []), option]
                        : (filters[column.field] || []).filter(
                            (val: string) => val !== option
                          );
                      handleFilterChange(column.field, newValues);
                    }}
                  />
                }
                label={option}
              />
            ))}
          </FormGroup>
        );
      case "singleSelectRadio":
        return (
          <FormControl>
            <RadioGroup
              row
              aria-labelledby="demo-row-radio-buttons-group-label"
              name="row-radio-buttons-group"
            >
              <FormControlLabel value="all" control={<Radio />} label="All" />
              <FormControlLabel
                value="activeUser"
                control={<Radio />}
                label="Active User"
              />
              <FormControlLabel
                value="inactiveUser"
                control={<Radio />}
                label="Inactive User"
              />
              <FormControlLabel
                value="expiredUser"
                control={<Radio />}
                label="Expired User"
              />
            </RadioGroup>
          </FormControl>
        );
      default:
        return null;
    }
  };

  return (
    <div>
      <Box
        flex={1}
        sx={{
          hight: "49px",
          width: "33px",
          backgroundColor: "#203F9A",
          borderRadius: "8px",
        }}
      >
        <IconButton aria-label="filter" onClick={handleClick}>
          <Image src="/icons/filter.svg" width={22} height={22} alt="filter" />
        </IconButton>
      </Box>
      <Popover
        id={id}
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "left",
        }}
      >
        <div style={{ padding: "16px", maxWidth: "340px" }}>
          <form>
            <Grid2 container spacing={"4px"} alignItems="center">
              {props.columns
                .filter((column) => column.filterable)
                .map((column: GridColDef) => (
                  <React.Fragment key={column.field}>
                    <Grid2 direction={"column"} size={{ xs: 12, lg: 12 }}>
                      <Typography color="custom.typography.disabled">
                        {column.headerName}
                      </Typography>
                      {renderFormField(column)}
                      <Divider />
                    </Grid2>
                  </React.Fragment>
                ))}
            </Grid2>
            <Grid2
              container
              justifyContent="flex-end"
              spacing={2}
              style={{ marginTop: "16px" }}
            >
              <Grid2>
                <Button
                  variant="outlined"
                  color="info"
                  onClick={() => setFilters({})}
                >
                  Clear all
                </Button>
              </Grid2>
              <Grid2>
                <Button
                  variant="contained"
                  color="primary"
                  onClick={handleSearch}
                >
                  Search
                </Button>
              </Grid2>
            </Grid2>
          </form>
        </div>
      </Popover>
    </div>
  );
}

function checkUndefinedReturnDate(value: string | undefined) {
  if (typeof value === "undefined") {
    return "";
  } else {
    return dayjs(value);
  }
}
