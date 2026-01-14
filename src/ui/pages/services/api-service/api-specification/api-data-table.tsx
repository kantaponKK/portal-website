"use client";

import React, { FC } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  Paper,
  Box,
  useTheme,
} from "@mui/material";
import { useTranslations } from "next-intl";
import { GridColDef, GridRowsProp } from "@mui/x-data-grid";
import {
  scaleClamp,
} from "@/lib/utils/typography-utils";
import { useThemeSwitcher } from "@/ui/components/theme/theme-context";

interface ApiDataSpecTableProps {
  title: string;
  dataTable: GridRowsProp;
  columns: GridColDef[];
}

const ApiDataTable: FC<ApiDataSpecTableProps> = ({ title, dataTable, columns }) => {
  const t = useTranslations("DataSpec");
  const { currentTheme, accessibilitySettings } = useThemeSwitcher();
  const isNormal = currentTheme === 'normal';
  const theme = useTheme();

  if (!dataTable) return null;

  return (
    <Box sx={{ width: "100%", backgroundColor: isNormal ? "#030D22" : theme.palette.background.paper, px: 4, py: 2, borderRadius: "16px" }}>
      <Typography variant="h2_large" color={isNormal ? "#3586A3" : "inherit"} sx={{ fontSize: scaleClamp("clamp(16px, 2vw, 22px)", accessibilitySettings) }}>
        {title}
      </Typography>
      <Paper variant="outlined" sx={{ width: "100%", overflow: "auto", my: 2 }}>
        <TableContainer>
          <Table stickyHeader>
            <TableHead>
              <TableRow>
                {columns.map((col, idx) => (
                  <TableCell
                    key={idx}
                    align="center"
                    sx={{
                      backgroundColor: isNormal ? "#141138" : theme.palette.background.paper,
                      border: 1,
                      borderColor: "#E8ECEE",
                    }}
                  >
                    <Typography variant="body1_medium">
                      {col.headerName}
                    </Typography>
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {dataTable.map((row, rowIndex) => (
                <TableRow key={rowIndex}>
                  {columns.map((col, colIndex) => (
                    <TableCell
                      key={colIndex}
                      sx={{
                        backgroundColor: isNormal ? "#030D22" : theme.palette.background.paper,
                        border: 1,
                        borderColor: "#E8ECEE",
                        py: 1,
                        px: 2,
                      }}
                    >
                      <Typography variant="h3_medium" color={isNormal ? "#E0E0E0" : "inherit"} sx={{ fontSize: scaleClamp("clamp(10px, 2vw, 16px)", accessibilitySettings) }}>
                        {String(row[col.field] ?? "")}
                      </Typography>
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Box>
  );
};

export default ApiDataTable;
