"use client";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  Grid2,
  Paper,
} from "@mui/material";
import React, { FC } from "react";
import { useTranslations } from "next-intl";
import { GridColDef, GridRowsProp } from "@mui/x-data-grid";

export interface apiDataSpecTableInterface {
  title: string;
  dataTable: GridRowsProp;
  columns: GridColDef[];
}

export interface DynamicObject {
  [key: string]: string | number | boolean | undefined;
}
export interface Header {
  status: string | boolean | undefined;
  firstName: string | undefined;
  lastName: string | undefined;
  agency: string | undefined;
  agencyName: string | undefined;
  agencyType: string | undefined;
  ministry: string | undefined;
}

const ApiDocumentListTableHead: FC<apiDataSpecTableInterface> = (props) => {
  const { columns } = props;
  const t = useTranslations("DataSpec");
  return (
    <TableHead
      sx={{
        bgcolor: "primary.main",
      }}
    >
      <TableRow
        sx={{
          bgcolor: "primary.main",
        }}
      >
        {columns.map((title_index, index) => {
          return (
            <TableCell
              key={index}
              align="center"
              sx={{
                backgroundColor: "primary.main",
                color: "primary.main",
                borderRadius: "0px 0px 0px 0px",
                borderTop: 1,
                borderLeft: 1,
                borderRight: 1,
                borderBottom: 1,
                borderColor: `#E8ECEE`,
              }}
            >
              <Typography
                variant="body1_medium"
                display="block"
              >
                {`${title_index.headerName}`}
              </Typography>
            </TableCell>
          );
        })}
      </TableRow>
    </TableHead>
  );
};

interface TableCellTitleData {
  cellData: string;
  index: string;
}

const TableCellTypographyTitle: FC<TableCellTitleData> = (props) => {
  const { cellData, index } = props;

  return (
    <Grid2
      key={`${index}_${cellData}`}
      justifyContent={"start"}
      alignItems={"center"}
      container
      gap={2}
      pl={2}
    >
      <Typography variant="h3_medium" color="custom.typography.greyTable">
        {cellData}
      </Typography>
    </Grid2>
  );
};

const ApiDocumentlist: FC<apiDataSpecTableInterface> = (props) => {
  const { title, dataTable, columns } = props;
  const t = useTranslations("DataSpec");
  if (typeof dataTable === "undefined") {
    return <></>;
  } else {
    return (
      <Grid2
        container
        justifyContent={"left"}
        py={0}
        sx={{
          width: "100%",
        }}
      >
        <Paper variant="outlined" sx={{ width: "100%", overflow: "hidden" }}>
          <TableContainer>
            <Table stickyHeader aria-label="sticky table">
              <ApiDocumentListTableHead
                title={title}
                dataTable={dataTable}
                columns={columns}
              />
              <TableBody>
                {dataTable.map((row, index) => {
                  return (
                    <TableRow key={`${row}_${index}`}>
                      {columns.map((col, colIndex) => {
                        return (
                          <TableCell
                            key={`${index}_${colIndex}_cell`}
                            sx={{
                              py: 0,
                              borderTop: 1,
                              borderLeft: 1,
                              borderRight: 1,
                              borderBottom: 1,
                              borderColor: `#E8ECEE`,
                            }}
                          >
                            <TableCellTypographyTitle
                              {...{
                                cellData: `${
                                  row[Object.keys(row)[colIndex + 1]]
                                }`,
                                index: `${index}_${colIndex}_cell`,
                              }}
                            />
                          </TableCell>
                        );
                      })}
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      </Grid2>
    );
  }
};

export default ApiDocumentlist;
